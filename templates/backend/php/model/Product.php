<?php

declare(strict_types=1);

namespace App\Model;

use Illuminate\Database\Eloquent\Model;

final class Product extends Model
{
    protected $table = 'products';
    protected $casts = ['id' => 'integer', 'stock' => 'integer'];
    public $timestamps = false;
}
