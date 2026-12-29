<?php

declare(strict_types=1);

use App\Business\Inventory;
use App\Mail\ReservationNotice;
use PHPMailer\PHPMailer\Exception as MailException;

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($contentType !== 'application/json') {
    respond(415, ['error' => 'Usa Content-Type: application/json.']);
}
try {
    $input = json_decode(file_get_contents('php://input'), true, flags: JSON_THROW_ON_ERROR);
} catch (JsonException) {
    respond(400, ['error' => 'JSON inválido.']);
}
if (!is_array($input) || !is_int($input['product_id'] ?? null) || !is_int($input['quantity'] ?? null)) {
    respond(422, ['error' => 'product_id y quantity deben ser enteros positivos.']);
}

try {
    $product = (new Inventory())->reserve($input['product_id'], $input['quantity']);
} catch (InvalidArgumentException $error) {
    respond(422, ['error' => $error->getMessage()]);
} catch (OutOfBoundsException $error) {
    respond(404, ['error' => $error->getMessage()]);
} catch (DomainException $error) {
    respond(409, ['error' => $error->getMessage()]);
}

$emailSent = true;
try {
    (new ReservationNotice())->send($product, $input['quantity']);
} catch (MailException $error) {
    $emailSent = false;
    error_log($error->getMessage());
}
respond(200, ['data' => $product->toArray(), 'email_sent' => $emailSent]);
