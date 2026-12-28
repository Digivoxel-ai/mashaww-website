<?php
/**
 * POST /api/submit-enquiry.php
 * Strictly validates all fields server-side, guarantees idempotent storage in MySQL `enquiries`,
 * and dispatches owner notification without ever losing a stored enquiry if SMTP fails.
 */

declare(strict_types=1);

require_once __DIR__ . '/_bootstrap.php';

try {
    $config = masshaw_load_config();
} catch (Throwable) {
    http_response_code(503);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['ok' => false, 'error' => 'Enquiry service is not configured yet.', 'code' => 'SERVICE_UNAVAILABLE']);
    exit;
}

masshaw_init_http($config, ['POST']);
$body = masshaw_read_json(32768);

// Honeypot check.
if (masshaw_normalize_text($body['website'] ?? '', 200) !== '') {
    masshaw_json(400, ['ok' => false, 'error' => 'Unable to process submission.', 'code' => 'SPAM_REJECTED']);
}

$errors = [];

$nameCheck = masshaw_validate_name($body['name'] ?? '');
if (!$nameCheck['ok']) {
    $errors['name'] = $nameCheck['error'];
}

$emailCheck = masshaw_validate_email($body['email'] ?? '');
if (!$emailCheck['ok']) {
    $errors['email'] = $emailCheck['error'];
}

$phoneCheck = masshaw_validate_indian_phone($body['phone'] ?? '');
if (!$phoneCheck['ok']) {
    $errors['phone'] = $phoneCheck['error'];
}

$dateCheck = masshaw_validate_event_date($body['eventDate'] ?? '');
if (!$dateCheck['ok']) {
    $errors['eventDate'] = $dateCheck['error'];
}

$catCheck = masshaw_validate_categories($body['categories'] ?? null, $body['otherEventDescription'] ?? '');
if (!$catCheck['ok']) {
    $errors[!empty($catCheck['otherError']) ? 'otherEventDescription' : 'categories'] = $catCheck['error'];
}

$budgetCheck = masshaw_validate_budget($body['budget'] ?? '');
if (!$budgetCheck['ok']) {
    $errors['budget'] = $budgetCheck['error'];
}

$reqCheck = masshaw_validate_requirements($body['requirements'] ?? '');
if (!$reqCheck['ok']) {
    $errors['requirements'] = $reqCheck['error'];
}

if (!empty($errors)) {
    masshaw_json(422, [
        'ok' => false,
        'error' => reset($errors),
        'code' => 'VALIDATION_FAILED',
        'fields' => $errors,
    ]);
}

$name = $nameCheck['value'];
$email = $emailCheck['value'];
$phone = $phoneCheck['value'];
$eventDate = $dateCheck['value'];
$categories = $catCheck['categories'];
$otherDesc = $catCheck['other'];
$budget = $budgetCheck['value'];
$requirements = $reqCheck['value'];

$rawIdempotency = masshaw_normalize_text(
    (string) ($_SERVER['HTTP_X_IDEMPOTENCY_KEY'] ?? ($body['idempotencyKey'] ?? '')),
    128
);
if ($rawIdempotency === '' || strlen($rawIdempotency) < 12) {
    masshaw_json(422, [
        'ok' => false,
        'error' => 'Missing submission key. Please refresh and try again.',
        'code' => 'MISSING_IDEMPOTENCY_KEY',
    ]);
}
$idempotencyHash = masshaw_hmac($config, 'idem|' . $rawIdempotency);

try {
    $pdo = masshaw_db($config);
    $ipHash = masshaw_requester_hash($config);
    $emailHash = masshaw_hmac($config, 'email|' . $email);
    $rlCfg = $config['rate_limits'] ?? [];

    // Check idempotency BEFORE rate-limiting retries.
    $dupStmt = $pdo->prepare('SELECT `reference_id`, `notification_status`, `submitted_at` FROM `enquiries` WHERE `idempotency_key` = ? LIMIT 1');
    $dupStmt->execute([$idempotencyHash]);
    $existing = $dupStmt->fetch();
    if ($existing) {
        masshaw_json(200, [
            'ok' => true,
            'duplicate' => true,
            'referenceId' => $existing['reference_id'],
            'message' => 'Thank you! Your enquiry has been received. Our team will get in touch with you shortly.',
            'notificationStatus' => $existing['notification_status'],
            'submittedAt' => $existing['submitted_at'],
        ]);
    }

    $ipLimit = masshaw_rate_limit($pdo, $config, 'submit_ip', $ipHash, (int) ($rlCfg['submit_per_ip_hour'] ?? 15));
    if (!$ipLimit['allowed']) {
        header('Retry-After: ' . $ipLimit['retry_after']);
        masshaw_json(429, [
            'ok' => false,
            'error' => 'Too many enquiries submitted recently. Please try again later.',
            'code' => 'RATE_LIMITED',
            'retryAfter' => $ipLimit['retry_after'],
        ]);
    }

    $emailLimit = masshaw_rate_limit($pdo, $config, 'submit_email', $emailHash, (int) ($rlCfg['submit_per_email_hour'] ?? 5));
    if (!$emailLimit['allowed']) {
        header('Retry-After: ' . $emailLimit['retry_after']);
        masshaw_json(429, [
            'ok' => false,
            'error' => 'Too many enquiries submitted for this email recently. Please try again later.',
            'code' => 'EMAIL_RATE_LIMITED',
            'retryAfter' => $emailLimit['retry_after'],
        ]);
    }

    $nowStr = (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('Y-m-d H:i:s');

    // Generate unique reference ID with collision retry.
    $referenceId = '';
    for ($try = 0; $try < 5; $try++) {
        $candidate = masshaw_generate_reference_id();
        $chk = $pdo->prepare('SELECT 1 FROM `enquiries` WHERE `reference_id` = ? LIMIT 1');
        $chk->execute([$candidate]);
        if (!$chk->fetchColumn()) {
            $referenceId = $candidate;
            break;
        }
    }
    if ($referenceId === '') {
        throw new RuntimeException('REF_ID_EXHAUSTED');
    }

    $categoriesJson = json_encode($categories, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

    $ins = $pdo->prepare(
        'INSERT INTO `enquiries` (
            `reference_id`, `idempotency_key`, `full_name`, `email`,
            `phone`, `event_date`, `event_categories`, `other_event_description`,
            `estimated_budget`, `event_requirements`, `enquiry_status`, `notification_status`, `submitted_at`
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, \'new\', \'pending\', ?)'
    );
    $ins->execute([
        $referenceId,
        $idempotencyHash,
        $name,
        $email,
        $phone,
        $eventDate,
        $categoriesJson,
        $otherDesc,
        $budget,
        $requirements,
        $nowStr,
    ]);
    $enquiryId = (int) $pdo->lastInsertId();
    masshaw_log($config, 'info', 'ENQUIRY_STORED', ['enquiry_id' => $enquiryId]);

    // Notification dispatch runs strictly AFTER DB insert so storage never rolls back on SMTP failure.
    $enquiryRow = [
        'reference_id' => $referenceId,
        'full_name' => $name,
        'email' => $email,
        'phone' => $phone,
        'event_date' => $eventDate,
        'event_categories' => $categories,
        'other_event_description' => $otherDesc,
        'estimated_budget' => $budget,
        'event_requirements' => $requirements,
        'submitted_at' => $nowStr,
        'notification_attempts' => 0,
    ];
    try {
        $notifyRes = masshaw_dispatch_enquiry_notification($pdo, $config, $enquiryId, $enquiryRow);
        $notifyStatus = $notifyRes->status;
    } catch (Throwable) {
        $notifyStatus = 'failed';
        masshaw_log($config, 'error', 'NOTIFICATION_DISPATCH_EXCEPTION', ['enquiry_id' => $enquiryId]);
    }

    masshaw_json(201, [
        'ok' => true,
        'duplicate' => false,
        'referenceId' => $referenceId,
        'message' => 'Thank you! Your enquiry has been received. Our team will get in touch with you shortly.',
        'notificationStatus' => $notifyStatus,
        'submittedAt' => $nowStr,
    ]);
} catch (PDOException $e) {
    // Race condition duplicate idempotency_key insert -> return existing confirmed row.
    if ((string) $e->getCode() === '23000' && isset($pdo)) {
        try {
            $dupStmt = $pdo->prepare('SELECT `reference_id`, `notification_status`, `submitted_at` FROM `enquiries` WHERE `idempotency_key` = ? LIMIT 1');
            $dupStmt->execute([$idempotencyHash]);
            $existing = $dupStmt->fetch();
            if ($existing) {
                masshaw_json(200, [
                    'ok' => true,
                    'duplicate' => true,
                    'referenceId' => $existing['reference_id'],
                    'message' => 'Thank you! Your enquiry has been received. Our team will get in touch with you shortly.',
                    'notificationStatus' => $existing['notification_status'],
                    'submittedAt' => $existing['submitted_at'],
                ]);
            }
        } catch (Throwable) {
            // Fall through to 503.
        }
    }
    masshaw_log($config, 'error', 'DB_ERROR_SUBMIT');
    masshaw_json(503, [
        'ok' => false,
        'error' => 'Database is temporarily unavailable. Your details were kept — please retry submission.',
        'code' => 'DB_UNAVAILABLE',
    ]);
} catch (Throwable) {
    masshaw_log($config, 'error', 'SERVER_ERROR_SUBMIT');
    masshaw_json(500, [
        'ok' => false,
        'error' => 'We could not save your enquiry right now. Your details were kept — please retry submission.',
        'code' => 'INTERNAL_ERROR',
    ]);
}
