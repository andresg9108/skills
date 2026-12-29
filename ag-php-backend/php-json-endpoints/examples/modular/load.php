<?php

declare(strict_types=1);

require __DIR__ . '/require.php';

$status = 200;
$data = [];
$message = '';
try {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        $status = 405;
        $message = 'Use POST.';
    } else {
        $subject = authenticatedSubject($_SERVER['HTTP_AUTHORIZATION'] ?? '');
        $accounts = ['reader-1' => true]; // Replace with a live active-account lookup.
        if (!($accounts[$subject] ?? false)) {
            throw new AuthenticationError();
        }
        $request = json_decode((string) file_get_contents('php://input'), true, 32, JSON_THROW_ON_ERROR);
        $quantity = positiveInteger(is_array($request) ? ($request['quantity'] ?? null) : null);
        if ($quantity > 5) {
            throw new ClientError('Not enough items in stock.');
        }
        $data = ['remaining' => 5 - $quantity];
    }
} catch (AuthenticationError) {
    header('WWW-Authenticate: Bearer');
    $status = 401;
    $message = 'Authentication required.';
} catch (JsonException) {
    $status = 400;
    $message = 'Malformed JSON.';
} catch (ClientError $error) {
    $status = 422;
    $message = $error->getMessage();
} catch (Throwable $error) {
    error_log('Inventory preview failed: ' . $error::class);
    $status = 500;
    $message = 'Unexpected error.';
}

jsonResponse($status, $data, $message);
