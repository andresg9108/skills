<?php

declare(strict_types=1);

namespace App\Business;

use App\Model\Product;
use App\Model\StockMovement;
use DomainException;
use InvalidArgumentException;
use OutOfBoundsException;

final class Inventory
{
    public function reserve(int $id, int $quantity): Product
    {
        if ($id < 1 || $quantity < 1) {
            throw new InvalidArgumentException('El producto y la cantidad deben ser positivos.');
        }

        return (new Product())->getConnection()->transaction(function () use ($id, $quantity): Product {
            $product = Product::query()->lockForUpdate()->find($id);
            if ($product === null) {
                throw new OutOfBoundsException('Producto no encontrado.');
            }
            if ($product->stock < $quantity) {
                throw new DomainException('Stock insuficiente.');
            }

            $product->stock -= $quantity;
            $product->save();

            $movement = new StockMovement();
            $movement->product_id = $product->id;
            $movement->quantity = $quantity;
            $movement->save();

            return $product;
        });
    }
}
