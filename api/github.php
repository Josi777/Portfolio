<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$user = trim((string)($_GET['user'] ?? 'Josi777'));
if (!preg_match('/^[a-zA-Z0-9-]+$/', $user)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid GitHub username.']);
    exit;
}

$storageDir = __DIR__ . '/storage';
if (!is_dir($storageDir)) {
    mkdir($storageDir, 0755, true);
}

$cacheFile = $storageDir . '/github_cache_' . strtolower($user) . '.json';
$cacheTtl = 600; // 10 minutes

if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < $cacheTtl) {
    readfile($cacheFile);
    exit;
}

$url = "https://api.github.com/users/{$user}/repos?sort=updated&per_page=6";
$context = stream_context_create([
    'http' => [
        'method' => 'GET',
        'header' => [
            'User-Agent: Portfolio-PHP-Proxy/1.0',
            'Accept: application/vnd.github+json',
        ],
        'timeout' => 5,
    ],
]);

$response = @file_get_contents($url, false, $context);
if ($response === false) {
    if (is_file($cacheFile)) {
        readfile($cacheFile);
        exit;
    }
    http_response_code(502);
    echo json_encode(['error' => 'Unable to reach GitHub API.']);
    exit;
}

$decoded = json_decode($response, true);
if (!is_array($decoded)) {
    http_response_code(502);
    echo json_encode(['error' => 'Unexpected response from GitHub API.']);
    exit;
}

$payload = json_encode(['repos' => $decoded]);
file_put_contents($cacheFile, $payload, LOCK_EX);

echo $payload;
