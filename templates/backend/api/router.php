<?php

declare(strict_types=1);

use App\Model\Product;
use App\Reporting\InventoryExport;

function respond(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

try {
    $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $method = match ($path) {
        '/health', '/api/products', '/api/inventory.xlsx' => 'GET',
        '/api/reservations' => 'POST',
        default => null,
    };

    if ($method === null) {
        respond(404, ['error' => 'Ruta no encontrada.']);
    }
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        header('Allow: ' . $method);
        respond(405, ['error' => 'Método no permitido.']);
    }

    require dirname(__DIR__) . '/php/bootstrap.php';

    if ($path === '/health') {
        Product::query()->exists();
        respond(200, ['status' => 'ok']);
    }
    if ($path === '/api/products') {
        respond(200, ['data' => Product::query()->orderBy('id')->get()->toArray()]);
    }
    if ($path === '/api/inventory.xlsx') {
        (new InventoryExport())->send();
        exit;
    }

    require __DIR__ . '/modules/inventory/reservations.php';
} catch (Throwable $error) {
    error_log((string) $error);
    respond(500, ['error' => 'Error interno.']);
}
