<?php
/**
 * Shared bootstrap for MASSHAW enquiry API endpoints.
 * Handles config loading (outside public_html), PDO connection, CORS, validation,
 * HMAC hashing, rate limiting, non-PII logging, and email template rendering.
 */

declare(strict_types=1);

if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) {
    http_response_code(403);
    exit;
}

require_once __DIR__ . '/_smtp.php';

const MASSHAW_ALLOWED_CATEGORIES = [
    'Event Management',
    'Live Production',
    'Concerts & Entertainment',
    'Corporate Events',
    'Weddings & Social Celebrations',
    'Advertising & Promotions',
    'Other',
];

const MASSHAW_ALLOWED_BUDGETS = [
    'Under ₹1 lakh',
    '₹1–5 lakhs',
    '₹5–10 lakhs',
    '₹10 lakhs+',
    'To be discussed',
];

function masshaw_load_config(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $candidates = [];
    $envPath = getenv('MASSHAW_CONFIG_PATH');
    if (is_string($envPath) && $envPath !== '') {
        $candidates[] = $envPath;
    }
    // GoDaddy cPanel recommended location: /home/<user>/masshaw-private/config.php
    $candidates[] = dirname(__DIR__, 2) . '/masshaw-private/config.php';
    // Local dev only (gitignored): <repo>/backend/config.local.php
    $candidates[] = dirname(__DIR__) . '/backend/config.local.php';

    foreach ($candidates as $path) {
        if (is_file($path) && is_readable($path)) {
            $loaded = require $path;
            if (is_array($loaded)) {
                $config = $loaded;
                return $config;
            }
        }
    }

    throw new RuntimeException('CONFIG_MISSING');
}

function masshaw_log(array $config, string $level, string $code, array $safeMeta = []): void
{
    $logDir = (string) ($config['log_dir'] ?? '');
    if ($logDir === '') {
        return;
    }
    if (!is_dir($logDir) && !@mkdir($logDir, 0700, true)) {
        return;
    }
    // Strict allow-list: callers must never pass names, emails, phones, messages, tokens, or passwords.
    $entry = json_encode([
        'ts' => gmdate('c'),
        'level' => $level,
        'code' => $code,
        'endpoint' => basename((string) ($_SERVER['SCRIPT_NAME'] ?? 'cli')),
        'meta' => $safeMeta,
    ], JSON_UNESCAPED_SLASHES);
    if ($entry !== false) {
        @file_put_contents(rtrim($logDir, '/\\') . DIRECTORY_SEPARATOR . 'app.log', $entry . "\n", FILE_APPEND | LOCK_EX);
    }
}

function masshaw_init_http(array $config, array $allowedMethods = ['POST']): void
{
    header('Content-Type: application/json; charset=UTF-8');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: no-referrer');
    header('Cache-Control: no-store, no-cache, must-revalidate');

    $origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
    $allowed = $config['allowed_origins'] ?? [];
    if ($origin !== '' && is_array($allowed) && in_array($origin, $allowed, true)) {
        header("Access-Control-Allow-Origin: {$origin}");
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: ' . implode(', ', array_merge($allowedMethods, ['OPTIONS'])));
        header('Access-Control-Allow-Headers: Content-Type, X-Idempotency-Key');
        header('Access-Control-Max-Age: 600');
    }

    $method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
    if ($method === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
    if (!in_array($method, $allowedMethods, true)) {
        masshaw_json(405, ['ok' => false, 'error' => 'Method not allowed.', 'code' => 'METHOD_NOT_ALLOWED']);
    }
}

function masshaw_json(int $statusCode, array $payload): never
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function masshaw_read_json(int $maxBytes = 32768): array
{
    $raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
    if ($raw === false || trim($raw) === '') {
        masshaw_json(400, ['ok' => false, 'error' => 'Empty request body.', 'code' => 'EMPTY_BODY']);
    }
    if (strlen($raw) > $maxBytes) {
        masshaw_json(413, ['ok' => false, 'error' => 'Request payload is too large.', 'code' => 'PAYLOAD_TOO_LARGE']);
    }
    try {
        $data = json_decode($raw, true, 16, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
        masshaw_json(400, ['ok' => false, 'error' => 'Invalid JSON request.', 'code' => 'INVALID_JSON']);
    }
    if (!is_array($data)) {
        masshaw_json(400, ['ok' => false, 'error' => 'Invalid JSON object.', 'code' => 'INVALID_JSON']);
    }
    return $data;
}

function masshaw_db(array $config): PDO
{
    $db = $config['db'] ?? [];
    $host = (string) ($db['host'] ?? 'localhost');
    $port = (int) ($db['port'] ?? 3306);
    $name = (string) ($db['name'] ?? '');
    $user = (string) ($db['user'] ?? '');
    $pass = (string) ($db['pass'] ?? '');
    $charset = (string) ($db['charset'] ?? 'utf8mb4');
    $timeout = max(2, min(15, (int) ($db['connect_timeout'] ?? 5)));

    $dsn = "mysql:host={$host};port={$port};dbname={$name};charset={$charset}";
    return new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_TIMEOUT => $timeout,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET time_zone = '+00:00'",
    ]);
}

function masshaw_secret(array $config): string
{
    $secret = (string) ($config['app_secret'] ?? '');
    if (strlen($secret) < 16 || str_starts_with($secret, 'CHANGE_ME')) {
        throw new RuntimeException('APP_SECRET_NOT_CONFIGURED');
    }
    return $secret;
}

function masshaw_hmac(array $config, string $value): string
{
    return hash_hmac('sha256', $value, masshaw_secret($config));
}

function masshaw_client_ip(array $config): string
{
    if (!empty($config['trust_proxy_headers'])) {
        $xff = (string) ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? '');
        if ($xff !== '') {
            $first = trim(explode(',', $xff)[0]);
            if (filter_var($first, FILTER_VALIDATE_IP)) {
                return $first;
            }
        }
    }
    $remote = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
    return filter_var($remote, FILTER_VALIDATE_IP) ? $remote : '0.0.0.0';
}

function masshaw_requester_hash(array $config): string
{
    return masshaw_hmac($config, 'ip|' . masshaw_client_ip($config));
}

function masshaw_rate_limit(PDO $pdo, array $config, string $scope, string $identifier, int $maxHits, int $windowSeconds = 3600): array
{
    $bucketKey = masshaw_hmac($config, "rl|{$scope}|{$identifier}");
    $now = new DateTimeImmutable('now', new DateTimeZone('UTC'));
    $nowStr = $now->format('Y-m-d H:i:s');
    $resetStr = $now->modify("+{$windowSeconds} seconds")->format('Y-m-d H:i:s');

    // Probabilistic lightweight cleanup of expired buckets (~2% of calls).
    if (random_int(1, 50) === 1) {
        $pdo->prepare('DELETE FROM `rate_limits` WHERE `window_reset_at` < ?')->execute([$nowStr]);
    }

    $pdo->prepare(
        'INSERT INTO `rate_limits` (`bucket_key`, `scope`, `hits`, `window_reset_at`)
         VALUES (?, ?, 1, ?)
         ON DUPLICATE KEY UPDATE
           `hits` = IF(`window_reset_at` <= ?, 1, `hits` + 1),
           `window_reset_at` = IF(`window_reset_at` <= ?, ?, `window_reset_at`)'
    )->execute([$bucketKey, $scope, $resetStr, $nowStr, $nowStr, $resetStr]);

    $stmt = $pdo->prepare('SELECT `hits`, `window_reset_at` FROM `rate_limits` WHERE `bucket_key` = ?');
    $stmt->execute([$bucketKey]);
    $row = $stmt->fetch();
    $hits = (int) ($row['hits'] ?? 1);
    $resetAt = isset($row['window_reset_at'])
        ? new DateTimeImmutable((string) $row['window_reset_at'], new DateTimeZone('UTC'))
        : $now->modify("+{$windowSeconds} seconds");

    return [
        'allowed' => $hits <= $maxHits,
        'hits' => $hits,
        'retry_after' => max(1, $resetAt->getTimestamp() - $now->getTimestamp()),
    ];
}

function masshaw_normalize_text(mixed $value, int $maxBytes = 8000): string
{
    if (!is_string($value)) {
        return '';
    }
    $clean = str_replace("\0", '', $value);
    if (strlen($clean) > $maxBytes) {
        $clean = mb_strcut($clean, 0, $maxBytes, 'UTF-8');
    }
    return trim($clean);
}

/**
 * Strict email validation matching frontend rules:
 * Rejects malformed addresses like "abc", "abc@gmail", "abc@.com", "..", numeric-only TLDs.
 */
function masshaw_validate_email(mixed $raw): array
{
    $email = strtolower(masshaw_normalize_text($raw, 300));
    if ($email === '') {
        return ['ok' => false, 'error' => 'Please enter your email address.'];
    }
    if (strlen($email) > 254 || preg_match('/\s/', $email) === 1) {
        return ['ok' => false, 'error' => 'Please enter a valid email address.'];
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return ['ok' => false, 'error' => 'Please enter a valid email address (for example, name@domain.com).'];
    }
    [$local, $domain] = explode('@', $email, 2);
    if (
        $local === '' || strlen($local) > 64 ||
        str_starts_with($local, '.') || str_ends_with($local, '.') ||
        str_contains($local, '..') ||
        $domain === '' || !str_contains($domain, '.') ||
        str_starts_with($domain, '.') || str_ends_with($domain, '.') ||
        str_contains($domain, '..')
    ) {
        return ['ok' => false, 'error' => 'Please enter a valid email address (for example, name@domain.com).'];
    }
    $labels = explode('.', $domain);
    $tld = end($labels);
    if (!is_string($tld) || preg_match('/^[a-z]{2,24}$/', $tld) !== 1) {
        return ['ok' => false, 'error' => 'Please enter a valid email domain (for example, .com, .in or .org).'];
    }
    foreach ($labels as $label) {
        if ($label === '' || strlen($label) > 63 || preg_match('/^[a-z0-9](?:[a-z0-9\-]*[a-z0-9])?$/', $label) !== 1) {
            return ['ok' => false, 'error' => 'Please enter a valid email domain.'];
        }
    }
    return ['ok' => true, 'value' => $email];
}

function masshaw_validate_name(mixed $raw): array
{
    $name = preg_replace('/\s+/u', ' ', masshaw_normalize_text($raw, 500)) ?? '';
    if ($name === '') {
        return ['ok' => false, 'error' => 'Please enter your full name.'];
    }
    $len = mb_strlen($name, 'UTF-8');
    if ($len < 2 || $len > 120) {
        return ['ok' => false, 'error' => 'Full name must be between 2 and 120 characters.'];
    }
    if (preg_match('/^[\p{L}\p{M}][\p{L}\p{M}\s.\'\-]*$/u', $name) !== 1) {
        return ['ok' => false, 'error' => 'Please enter a valid name using letters, spaces, initials, hyphens or apostrophes.'];
    }
    return ['ok' => true, 'value' => $name];
}

/**
 * Indian mobile validation and normalization to +91XXXXXXXXXX.
 * Accepts exactly 10 national digits starting with 6, 7, 8, or 9, optionally prefixed with +91 / 91.
 */
function masshaw_validate_indian_phone(mixed $raw): array
{
    $input = masshaw_normalize_text($raw, 64);
    if ($input === '') {
        return ['ok' => false, 'error' => 'Please enter your 10-digit Indian mobile number.'];
    }
    // Reject letters or unexpected punctuation immediately.
    if (preg_match('/^[+\d\s\-()]+$/', $input) !== 1) {
        return ['ok' => false, 'error' => 'Enter digits only — letters and special symbols are not allowed.'];
    }
    $digits = preg_replace('/\D+/', '', $input) ?? '';
    if (str_starts_with($input, '+91') || (strlen($digits) === 12 && str_starts_with($digits, '91'))) {
        if (!str_starts_with($digits, '91') || strlen($digits) !== 12) {
            return ['ok' => false, 'error' => 'Enter exactly 10 digits after +91.'];
        }
        $national = substr($digits, 2);
    } elseif (strlen($digits) === 11 && str_starts_with($digits, '0')) {
        $national = substr($digits, 1);
    } else {
        $national = $digits;
    }

    if (strlen($national) !== 10) {
        return ['ok' => false, 'error' => 'Please enter a valid 10-digit Indian mobile number.'];
    }
    if (preg_match('/^[6-9]\d{9}$/', $national) !== 1) {
        return ['ok' => false, 'error' => 'Indian mobile numbers must start with 6, 7, 8 or 9.'];
    }
    return ['ok' => true, 'value' => '+91' . $national, 'national' => $national];
}

function masshaw_validate_event_date(mixed $raw): array
{
    $val = masshaw_normalize_text($raw, 32);
    if ($val === '') {
        return ['ok' => true, 'value' => null];
    }
    if (preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $val, $m) !== 1) {
        return ['ok' => false, 'error' => 'Please select a valid expected event date.'];
    }
    [$y, $mo, $d] = [(int) $m[1], (int) $m[2], (int) $m[3]];
    if (!checkdate($mo, $d, $y)) {
        return ['ok' => false, 'error' => 'Please select a valid calendar date.'];
    }
    $today = new DateTimeImmutable('today', new DateTimeZone('Asia/Kolkata'));
    $selected = DateTimeImmutable::createFromFormat('!Y-m-d', $val, new DateTimeZone('Asia/Kolkata'));
    $maxDate = $today->modify('+10 years');
    if (!$selected || $selected < $today) {
        return ['ok' => false, 'error' => 'Event date cannot be in the past.'];
    }
    if ($selected > $maxDate) {
        return ['ok' => false, 'error' => 'Please choose a date within the next 10 years.'];
    }
    return ['ok' => true, 'value' => $val];
}

function masshaw_validate_categories(mixed $rawCategories, mixed $rawOther): array
{
    if (!is_array($rawCategories)) {
        return ['ok' => false, 'error' => 'Please select at least one event category.'];
    }
    $unique = [];
    foreach ($rawCategories as $item) {
        if (!is_string($item)) {
            return ['ok' => false, 'error' => 'Invalid event category selection.'];
        }
        $label = trim($item);
        if (!in_array($label, MASSHAW_ALLOWED_CATEGORIES, true)) {
            return ['ok' => false, 'error' => 'Unrecognized event category selected.'];
        }
        if (!in_array($label, $unique, true)) {
            $unique[] = $label;
        }
    }
    if (count($unique) === 0) {
        return ['ok' => false, 'error' => 'Please select at least one event category.'];
    }
    $hasOther = in_array('Other', $unique, true);
    if ($hasOther && count($unique) > 1) {
        return ['ok' => false, 'error' => '"Other" cannot be combined with other event categories.'];
    }
    $otherDesc = null;
    if ($hasOther) {
        $otherDesc = preg_replace('/\s+/u', ' ', masshaw_normalize_text($rawOther, 600)) ?? '';
        if ($otherDesc === '') {
            return ['ok' => false, 'error' => 'Please specify your event type.', 'otherError' => true];
        }
        $len = mb_strlen($otherDesc, 'UTF-8');
        if ($len < 3 || $len > 250) {
            return ['ok' => false, 'error' => 'Event type description must be between 3 and 250 characters.', 'otherError' => true];
        }
    }
    return ['ok' => true, 'categories' => $unique, 'other' => $otherDesc];
}

function masshaw_validate_budget(mixed $raw): array
{
    $val = masshaw_normalize_text($raw, 80);
    if ($val === '') {
        return ['ok' => true, 'value' => null];
    }
    if (!in_array($val, MASSHAW_ALLOWED_BUDGETS, true)) {
        return ['ok' => false, 'error' => 'Please choose a valid estimated budget option.'];
    }
    return ['ok' => true, 'value' => $val];
}

function masshaw_validate_requirements(mixed $raw): array
{
    $val = masshaw_normalize_text($raw, 12000);
    if (mb_strlen($val, 'UTF-8') > 3000) {
        return ['ok' => false, 'error' => 'Event requirements must be 3,000 characters or fewer.'];
    }
    return ['ok' => true, 'value' => $val];
}

function masshaw_generate_reference_id(): string
{
    $alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    $len = strlen($alphabet);
    $suffix = '';
    for ($i = 0; $i < 6; $i++) {
        $suffix .= $alphabet[random_int(0, $len - 1)];
    }
    return 'MSW-' . gmdate('Ymd') . '-' . $suffix;
}

function masshaw_e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** @return array{subject:string,text:string,html:string} */
function masshaw_render_enquiry_notification(array $enquiry): array
{
    $ref = (string) $enquiry['reference_id'];
    $categories = is_array($enquiry['event_categories'])
        ? $enquiry['event_categories']
        : (json_decode((string) $enquiry['event_categories'], true) ?: []);
    $catText = implode(', ', $categories);
    if (!empty($enquiry['other_event_description'])) {
        $catText .= ' (' . $enquiry['other_event_description'] . ')';
    }
    $dateText = $enquiry['event_date'] ?: 'Not specified';
    $budgetText = $enquiry['estimated_budget'] ?: 'Not specified';
    $reqText = ($enquiry['event_requirements'] ?? '') !== '' ? (string) $enquiry['event_requirements'] : 'Not provided';

    $subject = "New event enquiry [{$ref}] — {$enquiry['full_name']}";
    $text = "New enquiry received on the MASSHAW website\n"
        . "Reference ID: {$ref}\n"
        . "Submitted (UTC): {$enquiry['submitted_at']}\n\n"
        . "Full name: {$enquiry['full_name']}\n"
        . "Email: {$enquiry['email']}\n"
        . "Mobile: {$enquiry['phone']}\n"
        . "Expected event date: {$dateText}\n"
        . "Categories: {$catText}\n"
        . "Estimated budget: {$budgetText}\n\n"
        . "Event requirements:\n{$reqText}\n";

    $row = static function (string $label, string $val): string {
        return '<tr>'
            . '<td style="padding:8px 12px 8px 0;color:#666;font-size:13px;vertical-align:top;white-space:nowrap;"><strong>' . masshaw_e($label) . '</strong></td>'
            . '<td style="padding:8px 0;color:#111;font-size:14px;vertical-align:top;">' . nl2br(masshaw_e($val)) . '</td>'
            . '</tr>';
    };

    $html = '<div style="font-family:Arial,sans-serif;max-width:600px;color:#111;padding:20px;">'
        . '<p style="margin:0 0 6px;font-size:12px;letter-spacing:0.08em;color:#4E6B1E;text-transform:uppercase;">MASSHAW Website Enquiry</p>'
        . '<h1 style="margin:0 0 16px;font-size:20px;">Reference: ' . masshaw_e($ref) . '</h1>'
        . '<table style="width:100%;border-collapse:collapse;border-top:1px solid #E5E7E3;">'
        . $row('Full name', (string) $enquiry['full_name'])
        . $row('Email', (string) $enquiry['email'])
        . $row('Mobile number', (string) $enquiry['phone'])
        . $row('Expected date', (string) $dateText)
        . $row('Event categories', (string) $catText)
        . $row('Estimated budget', (string) $budgetText)
        . $row('Requirements', (string) $reqText)
        . $row('Submitted (UTC)', (string) $enquiry['submitted_at'])
        . '</table></div>';

    return ['subject' => $subject, 'text' => $text, 'html' => $html];
}

function masshaw_dispatch_enquiry_notification(PDO $pdo, array $config, int $enquiryId, array $enquiry): MasshawSmtpResult
{
    $mail = $config['mail'] ?? [];
    $toEmail = (string) ($mail['notification_to'] ?? '');
    $toName = (string) ($mail['notification_to_name'] ?? 'MASSHAW Team');
    $env = (string) ($config['app_env'] ?? 'production');
    $transport = (string) ($mail['transport'] ?? 'smtp');
    $allowNonProd = (bool) ($mail['allow_live_in_non_prod'] ?? false);

    $attempt = ((int) ($enquiry['notification_attempts'] ?? 0)) + 1;
    $rendered = masshaw_render_enquiry_notification($enquiry);

    if ($env !== 'production' && !$allowNonProd && $transport === 'smtp') {
        $result = new MasshawSmtpResult(true, 'skipped', 'NON_PROD_SUPPRESSED');
    } elseif ($toEmail === '' || str_starts_with($toEmail, 'CHANGE_ME')) {
        $result = new MasshawSmtpResult(false, 'failed', 'RECIPIENT_NOT_CONFIGURED');
    } else {
        $result = masshaw_send_email(
            $config,
            'enquiry_notification',
            $toEmail,
            $toName,
            $rendered['subject'],
            $rendered['text'],
            $rendered['html'],
            (string) $enquiry['email'],
            (string) $enquiry['full_name'],
        );
    }

    $sentAt = $result->status === 'sent' ? gmdate('Y-m-d H:i:s') : null;
    $pdo->prepare(
        'UPDATE `enquiries`
         SET `notification_status` = ?,
             `notification_attempts` = ?,
             `notification_last_error` = ?,
             `notification_sent_at` = COALESCE(?, `notification_sent_at`)
         WHERE `id` = ?'
    )->execute([$result->status, $attempt, $result->errorCode, $sentAt, $enquiryId]);

    $pdo->prepare(
        'INSERT INTO `notification_logs` (`enquiry_id`, `channel`, `status`, `attempt_number`, `error_code`)
         VALUES (?, \'email\', ?, ?, ?)'
    )->execute([$enquiryId, $result->status, $attempt, $result->errorCode]);

    if ($result->status === 'failed') {
        masshaw_log($config, 'error', 'NOTIFICATION_FAILED', [
            'enquiry_id' => $enquiryId,
            'attempt' => $attempt,
            'error_code' => $result->errorCode,
        ]);
    }

    return $result;
}
