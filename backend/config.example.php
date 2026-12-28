<?php
/**
 * MASSHAW Enquiry Backend — Configuration Template
 *
 * GoDaddy cPanel Deployment:
 *   Copy this file to:  /home/<cpanel_user>/masshaw-private/config.php
 *   Set file permissions to 0600 or 0640.
 *   NEVER upload real credentials inside public_html/.
 *   NEVER commit config.php / config.local.php to Git.
 *
 * Lookup order in api/_bootstrap.php:
 *   1. getenv('MASSHAW_CONFIG_PATH')
 *   2. dirname(__DIR__, 2) . '/masshaw-private/config.php'   (GoDaddy outside public_html)
 *   3. dirname(__DIR__) . '/backend/config.local.php'          (local dev only; gitignored)
 */

declare(strict_types=1);

return [
    // 'production' | 'staging' | 'local'
    // Real customer/owner notification emails are ONLY sent when app_env === 'production'
    // (or when mail.allow_live_in_non_prod is explicitly set to true — keep false!).
    'app_env' => 'production',

    // Secret used for HMAC-SHA256 hashing of idempotency keys and rate-limit buckets.
    // Generate with: php -r "echo bin2hex(random_bytes(32)), PHP_EOL;"
    'app_secret' => 'CHANGE_ME_TO_64_HEX_CHARS_FROM_RANDOM_BYTES',

    // Allowed browser Origins for CORS (exact scheme + host, no trailing slash).
    // Leave empty for strict same-origin only.
    'allowed_origins' => [
        'https://masshaw.com',
        'https://www.masshaw.com',
    ],

    // Trust X-Forwarded-For only if behind a trusted reverse proxy / Cloudflare.
    'trust_proxy_headers' => false,

    // Token required in X-Admin-Token header when calling /api/retry-notifications.php over HTTP.
    // Generate with: php -r "echo bin2hex(random_bytes(24)), PHP_EOL;"
    // Leave empty to restrict retry-notifications.php to CLI/cron execution only.
    'admin_retry_token' => '',

    // Directory for non-PII application error logs (MUST be outside public_html).
    'log_dir' => dirname(__DIR__) . '/masshaw-private/logs',

    'db' => [
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'masshaw_db', // On GoDaddy cPanel, usually '<cpanel_user>_masshaw_db'
        'user' => 'CHANGE_ME_DB_USER',
        'pass' => 'CHANGE_ME_DB_PASSWORD',
        'charset' => 'utf8mb4',
        'connect_timeout' => 5,
    ],

    'rate_limits' => [
        'submit_per_email_hour' => 5,
        'submit_per_ip_hour' => 15,
    ],

    'mail' => [
        // 'smtp' (recommended for GoDaddy cPanel) | 'file' (local/test sink only) | 'disabled'
        'transport' => 'smtp',
        'allow_live_in_non_prod' => false,
        // Used only when transport === 'file' (local/staging verification; keep outside public_html).
        'file_sink_dir' => '',

        'smtp' => [
            // GoDaddy Workspace / Microsoft 365 / cPanel SMTP — confirm with client before launch.
            'host' => 'smtp.example.com',
            'port' => 587,               // 587 with 'tls' (STARTTLS) or 465 with 'ssl' (SMTPS)
            'encryption' => 'tls',       // 'tls' | 'ssl' | 'none'
            'username' => 'CHANGE_ME_SMTP_USER',
            'password' => 'CHANGE_ME_SMTP_PASSWORD',
            'timeout' => 12,
            'verify_peer' => true,
        ],

        // Configure approved sender and MASSHAW recipient addresses before production launch.
        'from_email' => 'CHANGE_ME_FROM_EMAIL',
        'from_name' => 'MASSHAW Events & Advertising',
        'notification_to' => 'CHANGE_ME_MASSHAW_ENQUIRY_EMAIL',
        'notification_to_name' => 'MASSHAW Team',
    ],
];
