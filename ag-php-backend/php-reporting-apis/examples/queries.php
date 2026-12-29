<?php

declare(strict_types=1);

$visible = [
    1 => ['id' => 1, 'label' => 'Pencil', 'quantity' => 7],
    2 => ['id' => 2, 'label' => 'Notebook', 'quantity' => 0],
];

$query = 'pen';
$search = array_values(array_map(
    static fn (array $row): array => ['id' => $row['id'], 'label' => $row['label']],
    array_slice(array_filter($visible, static fn (array $row): bool => stripos($row['label'], $query) !== false), 0, 10),
));
$detail = $visible[1] ?? null;
$page = 1; // Validate limits and page number before calling real query code.
$size = 1;
$report = ['page' => $page, 'totalPages' => (int) ceil(count($visible) / $size),
    'rows' => array_slice(array_values($visible), ($page - 1) * $size, $size)];
$indicator = ['unit' => 'items', 'series' => array_map(
    static fn (array $row): array => ['id' => (string) $row['id'], 'label' => $row['label'], 'value' => $row['quantity']],
    array_values($visible),
)];

echo json_encode(compact('search', 'detail', 'report', 'indicator'), JSON_THROW_ON_ERROR), PHP_EOL;
