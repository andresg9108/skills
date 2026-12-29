<?php

declare(strict_types=1);

namespace App\Model;

use Illuminate\Database\Eloquent\Model;

final class StockMovement extends Model
{
    protected $table = 'stock_movements';
    public $timestamps = false;
}
