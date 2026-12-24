<?php
declare(strict_types=1);

$uri = urldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');
$docRoot = $_SERVER['DOCUMENT_ROOT'] ?? __DIR__ . '/dist';

// Block direct HTTP access to api/storage
if (str_starts_with($uri, '/api/storage')) {
    http_response_code(403);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Forbidden']);
    exit;
}

// Execute PHP API endpoints
if (str_starts_with($uri, '/api/') && str_ends_with($uri, '.php')) {
    $apiFile = $docRoot . $uri;
    if (is_file($apiFile)) {
        require $apiFile;
        exit;
    }
    http_response_code(404);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Endpoint not found']);
    exit;
}

// Serve static assets directly if they exist
$filePath = $docRoot . $uri;
if ($uri !== '/' && is_file($filePath)) {
    return false;
}

// Fallback to SPA index.html
$indexFile = $docRoot . '/index.html';
if (is_file($indexFile)) {
    header('Content-Type: text/html; charset=utf-8');
    readfile($indexFile);
    exit;
}

http_response_code(404);
echo 'index.html not found';
