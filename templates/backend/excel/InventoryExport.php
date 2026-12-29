<?php

declare(strict_types=1);

namespace App\Reporting;

use App\Model\Product;
use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

final class InventoryExport
{
    public function send(): void
    {
        $book = new Spreadsheet();
        $sheet = $book->getActiveSheet();
        $sheet->setTitle('Inventario');
        $sheet->fromArray(['ID', 'Producto', 'Stock'], null, 'A1');
        $row = 2;

        foreach (Product::query()->orderBy('id')->cursor() as $product) {
            $sheet->setCellValue("A{$row}", $product->id);
            $sheet->setCellValueExplicit("B{$row}", $product->name, DataType::TYPE_STRING);
            $sheet->setCellValue("C{$row}", $product->stock);
            ++$row;
        }

        header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        header('Content-Disposition: attachment; filename="inventory.xlsx"');
        (new Xlsx($book))->save('php://output');
    }
}
