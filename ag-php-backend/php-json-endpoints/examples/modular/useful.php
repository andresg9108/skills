<?php

declare(strict_types=1);

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

final class ClientError extends RuntimeException
{
}

final class AuthenticationError extends RuntimeException
{
}

function signingKey(): string
{
    $key = getenv('DEMO_SIGNING_KEY');
    if ($key === false || strlen($key) < 32) {
        throw new RuntimeException('Configure a secret of at least 32 bytes.');
    }

    return $key;
}

function issueToken(string $verifiedAccountId): string
{
    $now = time();
    return JWT::encode([
        'iss' => 'inventory-demo', 'aud' => 'inventory-api', 'sub' => $verifiedAccountId,
        'iat' => $now, 'exp' => $now + 300,
    ], signingKey(), 'HS256');
}

function authenticatedSubject(string $header): string
{
    if (!preg_match('/^Bearer ([^\s]+)$/iD', $header, $matches)) {
        throw new AuthenticationError();
    }

    $key = new Key(signingKey(), 'HS256');
    try {
        $claims = JWT::decode($matches[1], $key);
    } catch (UnexpectedValueException) {
        throw new AuthenticationError();
    }

    if (($claims->iss ?? null) !== 'inventory-demo' || ($claims->aud ?? null) !== 'inventory-api'
        || !is_int($claims->exp ?? null) || !is_string($claims->sub ?? null) || $claims->sub === '') {
        throw new AuthenticationError();
    }

    return $claims->sub;
}

function positiveInteger(mixed $value): int
{
    if (!is_int($value) || $value < 1) {
        throw new ClientError('Expected a positive integer.');
    }

    return $value;
}

function jsonResponse(int $status, array $response = [], string $message = ''): void
{
    $body = json_encode([
        'status' => $status < 400 ? 1 : 0,
        'response' => (object) $response,
        'message' => ['client' => $message, 'developer' => ''],
    ], JSON_THROW_ON_ERROR);
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo $body;
}
