<?php
/**
 * Minimal RFC-5321 SMTP client (zero external dependencies) for GoDaddy cPanel.
 * Supports STARTTLS (port 587), implicit SSL/TLS (port 465), AUTH LOGIN / AUTH PLAIN,
 * strict CRLF header sanitation, and safe non-PII error codes.
 */

declare(strict_types=1);

if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) {
    http_response_code(403);
    exit;
}

final class MasshawSmtpResult
{
    public function __construct(
        public readonly bool $ok,
        public readonly string $status,    // 'sent' | 'failed' | 'skipped'
        public readonly ?string $errorCode = null,
    ) {}
}

function masshaw_sanitize_header(string $value): string
{
    return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
}

function masshaw_smtp_encode_header(string $value): string
{
    $clean = masshaw_sanitize_header($value);
    if ($clean === '' || preg_match('/^[\x20-\x7E]*$/', $clean) === 1) {
        return $clean;
    }
    return '=?UTF-8?B?' . base64_encode($clean) . '?=';
}

function masshaw_format_address(string $email, string $name = ''): string
{
    $cleanEmail = masshaw_sanitize_header($email);
    $cleanName = masshaw_sanitize_header($name);
    if ($cleanName === '') {
        return "<{$cleanEmail}>";
    }
    $safeName = str_replace(['"', '\\'], '', $cleanName);
    if (preg_match('/^[\x20-\x7E]*$/', $safeName) === 1) {
        return "\"{$safeName}\" <{$cleanEmail}>";
    }
    return masshaw_smtp_encode_header($safeName) . " <{$cleanEmail}>";
}

function masshaw_build_mime_message(
    string $fromEmail,
    string $fromName,
    string $toEmail,
    string $toName,
    string $subject,
    string $textBody,
    string $htmlBody,
    ?string $replyToEmail = null,
    ?string $replyToName = null,
): string {
    $boundary = 'msw_' . bin2hex(random_bytes(12));
    $domain = substr(strrchr($fromEmail, '@') ?: '@masshaw.local', 1);
    $messageId = '<' . bin2hex(random_bytes(16)) . '@' . masshaw_sanitize_header($domain) . '>';

    $headers = [
        'Date: ' . gmdate('D, d M Y H:i:s +0000'),
        'Message-ID: ' . $messageId,
        'From: ' . masshaw_format_address($fromEmail, $fromName),
        'To: ' . masshaw_format_address($toEmail, $toName),
        'Subject: ' . masshaw_smtp_encode_header($subject),
        'MIME-Version: 1.0',
        'X-Auto-Response-Suppress: OOF, AutoReply',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    ];

    if ($replyToEmail !== null && $replyToEmail !== '') {
        $headers[] = 'Reply-To: ' . masshaw_format_address($replyToEmail, $replyToName ?? '');
    }

    $textEncoded = chunk_split(base64_encode($textBody), 76, "\r\n");
    $htmlEncoded = chunk_split(base64_encode($htmlBody), 76, "\r\n");

    $body = "--{$boundary}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . $textEncoded . "\r\n"
        . "--{$boundary}\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . $htmlEncoded . "\r\n"
        . "--{$boundary}--\r\n";

    return implode("\r\n", $headers) . "\r\n\r\n" . $body;
}

/** @return array{0:int,1:string} */
function masshaw_smtp_read($socket): array
{
    $response = '';
    $code = 0;
    while (!feof($socket)) {
        $line = fgets($socket, 2048);
        if ($line === false) {
            break;
        }
        $response .= $line;
        if (preg_match('/^(\d{3})([ -])/', $line, $m) === 1) {
            $code = (int) $m[1];
            if ($m[2] === ' ') {
                break;
            }
        }
    }
    return [$code, $response];
}

/** @return array{0:int,1:string} */
function masshaw_smtp_command($socket, string $command, array $expectedCodes): array
{
    if (fwrite($socket, $command . "\r\n") === false) {
        return [0, 'write_failed'];
    }
    [$code, $resp] = masshaw_smtp_read($socket);
    if (!in_array($code, $expectedCodes, true)) {
        return [$code, $resp];
    }
    return [$code, $resp];
}

function masshaw_send_email(
    array $config,
    string $purpose,    // 'otp' | 'enquiry_notification'
    string $toEmail,
    string $toName,
    string $subject,
    string $textBody,
    string $htmlBody,
    ?string $replyToEmail = null,
    ?string $replyToName = null,
): MasshawSmtpResult {
    $mail = $config['mail'] ?? [];
    $env = (string) ($config['app_env'] ?? 'production');
    $transport = (string) ($mail['transport'] ?? 'smtp');
    $allowNonProdLive = (bool) ($mail['allow_live_in_non_prod'] ?? false);

    $cleanTo = masshaw_sanitize_header($toEmail);
    if (!filter_var($cleanTo, FILTER_VALIDATE_EMAIL)) {
        return new MasshawSmtpResult(false, 'failed', 'INVALID_RECIPIENT');
    }

    // Safety guard: never send real owner notifications in local/staging unless explicitly allowed.
    if ($purpose === 'enquiry_notification' && $env !== 'production' && !$allowNonProdLive && $transport === 'smtp') {
        return new MasshawSmtpResult(true, 'skipped', 'NON_PROD_SUPPRESSED');
    }

    if ($transport === 'disabled') {
        return new MasshawSmtpResult(false, 'failed', 'MAIL_TRANSPORT_DISABLED');
    }

    $fromEmail = masshaw_sanitize_header((string) ($mail['from_email'] ?? ''));
    $fromName = (string) ($mail['from_name'] ?? 'MASSHAW Events & Advertising');
    if ($fromEmail === '' || str_starts_with($fromEmail, 'CHANGE_ME') || !filter_var($fromEmail, FILTER_VALIDATE_EMAIL)) {
        if ($transport === 'file') {
            $fromEmail = 'no-reply@masshaw.local';
        } else {
            return new MasshawSmtpResult(false, 'failed', 'MAIL_FROM_NOT_CONFIGURED');
        }
    }

    $mime = masshaw_build_mime_message(
        $fromEmail,
        $fromName,
        $cleanTo,
        $toName,
        $subject,
        $textBody,
        $htmlBody,
        $replyToEmail,
        $replyToName,
    );

    if ($transport === 'file') {
        $sinkDir = (string) ($mail['file_sink_dir'] ?? '');
        if ($sinkDir === '') {
            return new MasshawSmtpResult(false, 'failed', 'FILE_SINK_NOT_CONFIGURED');
        }
        if (!is_dir($sinkDir) && !@mkdir($sinkDir, 0700, true)) {
            return new MasshawSmtpResult(false, 'failed', 'FILE_SINK_CREATE_FAILED');
        }
        // Only for isolated local/staging automated tests; never enable in production.
        $file = rtrim($sinkDir, '/\\') . DIRECTORY_SEPARATOR
            . gmdate('Ymd_His') . '_' . $purpose . '_' . bin2hex(random_bytes(4)) . '.json';
        $payload = json_encode([
            'purpose' => $purpose,
            'to' => $cleanTo,
            'from' => $fromEmail,
            'subject' => $subject,
            'text' => $textBody,
            'sent_at' => gmdate('c'),
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        if (@file_put_contents($file, (string) $payload, LOCK_EX) === false) {
            return new MasshawSmtpResult(false, 'failed', 'FILE_SINK_WRITE_FAILED');
        }
        return new MasshawSmtpResult(true, 'sent', null);
    }

    $smtp = $mail['smtp'] ?? [];
    $host = masshaw_sanitize_header((string) ($smtp['host'] ?? ''));
    $port = (int) ($smtp['port'] ?? 587);
    $encryption = strtolower((string) ($smtp['encryption'] ?? 'tls'));
    $username = (string) ($smtp['username'] ?? '');
    $password = (string) ($smtp['password'] ?? '');
    $timeout = max(3, min(30, (int) ($smtp['timeout'] ?? 12)));
    $verifyPeer = (bool) ($smtp['verify_peer'] ?? true);

    if ($host === '' || str_starts_with($host, 'smtp.example') || str_starts_with($username, 'CHANGE_ME')) {
        return new MasshawSmtpResult(false, 'failed', 'SMTP_NOT_CONFIGURED');
    }

    $target = ($encryption === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => $verifyPeer,
            'verify_peer_name' => $verifyPeer,
            'allow_self_signed' => !$verifyPeer,
            'SNI_enabled' => true,
            'peer_name' => $host,
        ],
    ]);

    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client($target, $errno, $errstr, $timeout, STREAM_CLIENT_CONNECT, $context);
    if (!is_resource($socket)) {
        return new MasshawSmtpResult(false, 'failed', 'SMTP_CONNECT_FAILED');
    }
    stream_set_timeout($socket, $timeout);

    $close = static function () use ($socket): void {
        if (is_resource($socket)) {
            @fwrite($socket, "QUIT\r\n");
            @fclose($socket);
        }
    };

    try {
        [$code] = masshaw_smtp_read($socket);
        if ($code !== 220) {
            $close();
            return new MasshawSmtpResult(false, 'failed', 'SMTP_GREETING_FAILED');
        }

        $ehloHost = preg_replace('/[^a-zA-Z0-9.\-]/', '', $_SERVER['SERVER_NAME'] ?? 'masshaw.com') ?: 'masshaw.com';
        [$code] = masshaw_smtp_command($socket, "EHLO {$ehloHost}", [250]);
        if ($code !== 250) {
            $close();
            return new MasshawSmtpResult(false, 'failed', 'SMTP_EHLO_FAILED');
        }

        if ($encryption === 'tls') {
            [$code] = masshaw_smtp_command($socket, 'STARTTLS', [220]);
            if ($code !== 220) {
                $close();
                return new MasshawSmtpResult(false, 'failed', 'SMTP_STARTTLS_FAILED');
            }
            $crypto = @stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT);
            if ($crypto !== true) {
                $close();
                return new MasshawSmtpResult(false, 'failed', 'SMTP_TLS_HANDSHAKE_FAILED');
            }
            [$code] = masshaw_smtp_command($socket, "EHLO {$ehloHost}", [250]);
            if ($code !== 250) {
                $close();
                return new MasshawSmtpResult(false, 'failed', 'SMTP_EHLO_POST_TLS_FAILED');
            }
        }

        if ($username !== '' || $password !== '') {
            [$code] = masshaw_smtp_command($socket, 'AUTH LOGIN', [334]);
            if ($code !== 334) {
                $close();
                return new MasshawSmtpResult(false, 'failed', 'SMTP_AUTH_START_FAILED');
            }
            [$code] = masshaw_smtp_command($socket, base64_encode($username), [334]);
            if ($code !== 334) {
                $close();
                return new MasshawSmtpResult(false, 'failed', 'SMTP_AUTH_USER_FAILED');
            }
            [$code] = masshaw_smtp_command($socket, base64_encode($password), [235]);
            if ($code !== 235) {
                $close();
                return new MasshawSmtpResult(false, 'failed', 'SMTP_AUTH_FAILED');
            }
        }

        [$code] = masshaw_smtp_command($socket, "MAIL FROM:<{$fromEmail}>", [250]);
        if ($code !== 250) {
            $close();
            return new MasshawSmtpResult(false, 'failed', 'SMTP_MAIL_FROM_FAILED');
        }

        [$code] = masshaw_smtp_command($socket, "RCPT TO:<{$cleanTo}>", [250, 251]);
        if ($code !== 250 && $code !== 251) {
            $close();
            return new MasshawSmtpResult(false, 'failed', 'SMTP_RCPT_TO_FAILED');
        }

        [$code] = masshaw_smtp_command($socket, 'DATA', [354]);
        if ($code !== 354) {
            $close();
            return new MasshawSmtpResult(false, 'failed', 'SMTP_DATA_FAILED');
        }

        // RFC-5321 dot-stuffing.
        $safeMime = str_replace("\r\n.", "\r\n..", $mime);
        if (str_starts_with($safeMime, '.')) {
            $safeMime = '.' . $safeMime;
        }
        fwrite($socket, $safeMime . "\r\n.\r\n");
        [$code] = masshaw_smtp_read($socket);
        $close();

        if ($code !== 250) {
            return new MasshawSmtpResult(false, 'failed', 'SMTP_SEND_REJECTED');
        }

        return new MasshawSmtpResult(true, 'sent', null);
    } catch (Throwable) {
        $close();
        return new MasshawSmtpResult(false, 'failed', 'SMTP_EXCEPTION');
    }
}
