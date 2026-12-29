<?php

declare(strict_types=1);

use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

require __DIR__ . '/vendor/autoload.php';

$book = new Spreadsheet();
$sheet = $book->getActiveSheet();
$sheet->fromArray([['Item', 'Quantity']], null, 'A1');
$sheet->setCellValueExplicit('A2', '=Sample item', DataType::TYPE_STRING);
$sheet->setCellValue('B2', 7);
(new Xlsx($book))->save('php://output');
