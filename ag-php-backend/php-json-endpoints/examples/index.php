<?php

declare(strict_types=1);

function respond(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_THROW_ON_ERROR);
    exit;
}

function remainingStock(int $stock, int $quantity): int
{
    if ($quantity > $stock) {
        throw new DomainException('Insufficient stock.');
    }

    return $stock - $quantity;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Use POST.']);
}

try {
    $input = json_decode((string) file_get_contents('php://input'), false, 32, JSON_THROW_ON_ERROR);
} catch (JsonException) {
    respond(400, ['error' => 'Malformed JSON.']);
}

$quantity = is_object($input) ? ($input->quantity ?? null) : null;
if (!is_int($quantity) || $quantity < 1) {
    respond(422, ['error' => 'Quantity must be a positive integer.']);
}

try {
    respond(200, ['remaining' => remainingStock(5, $quantity)]);
} catch (DomainException $error) {
    respond(409, ['error' => $error->getMessage()]);
}
