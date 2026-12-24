<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed. Use POST.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload.']);
    exit;
}

// Honeypot check: bots often fill hidden fields
if (!empty($data['website'])) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => '[200 OK] Inquiry received.']);
    exit;
}

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$service = trim((string)($data['service'] ?? 'General'));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || mb_strlen($name) < 2 || mb_strlen($name) > 120) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please provide a valid name (2-120 chars).']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please provide a valid email address.']);
    exit;
}

if ($message === '' || mb_strlen($message) < 10 || mb_strlen($message) > 3000) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Message must be between 10 and 3000 characters.']);
    exit;
}

$storageDir = __DIR__ . '/storage';
if (!is_dir($storageDir)) {
    mkdir($storageDir, 0755, true);
}

$entry = [
    'timestamp' => gmdate('c'),
    'name' => htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'),
    'email' => $email,
    'service' => htmlspecialchars($service, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'),
    'message' => htmlspecialchars($message, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'),
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
];

$logFile = $storageDir . '/inquiries.jsonl';
$written = file_put_contents($logFile, json_encode($entry) . PHP_EOL, FILE_APPEND | LOCK_EX);

if ($written === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Failed to store inquiry.']);
    exit;
}

echo json_encode([
    'ok' => true,
    'message' => '[200 OK] Inquiry logged securely. Yosef will respond within 24 hours.',
]);
