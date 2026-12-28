<?php
/**
 * Notification retry runner for failed/pending enquiry emails.
 * Safe for GoDaddy cPanel Cron Job (CLI) or authenticated POST with X-Admin-Token.
 *
 * Cron example (every 15 minutes):
 *   /usr/local/bin/php /home/<cpanel_user>/public_html/api/retry-notifications.php
 */

declare(strict_types=1);

require_once __DIR__ . '/_bootstrap.php';

try {
    $config = masshaw_load_config();
} catch (Throwable) {
    if (PHP_SAPI === 'cli') {
        fwrite(STDERR, "Configuration missing.\n");
        exit(1);
    }
    http_response_code(503);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['ok' => false, 'code' => 'SERVICE_UNAVAILABLE']);
    exit;
}

if (PHP_SAPI !== 'cli') {
    masshaw_init_http($config, ['POST']);
    $expected = (string) ($config['admin_retry_token'] ?? '');
    $provided = (string) ($_SERVER['HTTP_X_ADMIN_TOKEN'] ?? '');
    if ($expected === '' || strlen($expected) < 16 || !hash_equals($expected, $provided)) {
        masshaw_json(403, ['ok' => false, 'error' => 'Forbidden.', 'code' => 'FORBIDDEN']);
    }
}

$maxAttempts = 5;
$batchSize = 20;

try {
    $pdo = masshaw_db($config);
    $stmt = $pdo->prepare(
        'SELECT * FROM `enquiries`
         WHERE `notification_status` IN (\'failed\', \'pending\')
           AND `notification_attempts` < ?
         ORDER BY `id` ASC
         LIMIT ?'
    );
    $stmt->bindValue(1, $maxAttempts, PDO::PARAM_INT);
    $stmt->bindValue(2, $batchSize, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll();

    $summary = ['checked' => count($rows), 'sent' => 0, 'failed' => 0, 'skipped' => 0];
    foreach ($rows as $row) {
        $res = masshaw_dispatch_enquiry_notification($pdo, $config, (int) $row['id'], $row);
        $summary[$res->status] = ($summary[$res->status] ?? 0) + 1;
    }

    if (PHP_SAPI === 'cli') {
        echo json_encode(['ok' => true] + $summary) . "\n";
        exit(0);
    }
    masshaw_json(200, ['ok' => true] + $summary);
} catch (Throwable) {
    masshaw_log($config, 'error', 'RETRY_RUN_FAILED');
    if (PHP_SAPI === 'cli') {
        fwrite(STDERR, "Retry run failed.\n");
        exit(1);
    }
    masshaw_json(503, ['ok' => false, 'error' => 'Retry run failed.', 'code' => 'RETRY_FAILED']);
}
