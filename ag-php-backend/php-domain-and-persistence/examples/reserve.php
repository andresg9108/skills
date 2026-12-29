<?php

declare(strict_types=1);

function reserve(PDO $db, int $id, int $quantity): bool
{
    if ($quantity < 1) {
        throw new InvalidArgumentException('Quantity must be positive.');
    }

    $statement = $db->prepare(
        'UPDATE stock_items SET available = available - ? WHERE id = ? AND available >= ?'
    );
    $statement->execute([$quantity, $id, $quantity]);

    return $statement->rowCount() === 1;
}

$db = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$db->exec('CREATE TABLE stock_items (id INTEGER PRIMARY KEY, available INTEGER NOT NULL)');
$db->exec('INSERT INTO stock_items VALUES (1, 5)');

if (!reserve($db, 1, 3) || reserve($db, 1, 3) || (int) $db->query('SELECT available FROM stock_items')->fetchColumn() !== 2) {
    throw new RuntimeException('Unexpected reservation behavior.');
}

echo "Reservation example passed.\n";
