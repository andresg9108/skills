<?php

declare(strict_types=1);

namespace App\Mail;

use App\Model\Product;
use PHPMailer\PHPMailer\PHPMailer;

final class ReservationNotice
{
    public function send(Product $product, int $quantity): void
    {
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = 'mail';
        $mail->Port = 1025;
        $mail->SMTPAutoTLS = false;
        $mail->Timeout = 5;
        $mail->CharSet = PHPMailer::CHARSET_UTF8;
        $mail->setFrom('inventory@example.test', 'Inventario');
        $mail->addAddress('demo@example.test');
        $mail->Subject = 'Reserva confirmada';
        $mail->isHTML();
        $render = require __DIR__ . '/templates/reservation.php';
        $mail->Body = $render($product->name, $quantity, $product->stock);
        $mail->AltBody = "Se reservaron {$quantity} unidades de {$product->name}. Stock restante: {$product->stock}.";
        $mail->send();
    }
}
