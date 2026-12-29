<?php

declare(strict_types=1);

return static function (string $name, int $quantity, int $stock): string {
    $product = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    return <<<HTML
        <h1>Reserva confirmada</h1>
        <p>Se reservaron {$quantity} unidades de <strong>{$product}</strong>.</p>
        <p>Stock restante: {$stock}.</p>
        HTML;
};
