---
name: php-domain-and-persistence
description: Separates PHP domain rules from persistence and maps verified schemas to Eloquent models; use ONLY when implementing domain operations or model mappings.
---

# PHP Domain and Persistence

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Keep business invariants in functions or services with typed boundaries. Reuse verified helpers and contracts from the destination when available. Separate the public request shape from domain parameters and stored fields.
2. Standalone Eloquent only needs the installed `illuminate/database` package and a configured connection such as Capsule; a Laravel application is optional. Verify tables, keys, nullability, timestamps, casts, and relationships against the actual schema before writing models. Limit mass assignment to intended fields and avoid N+1 queries when reading relationships.
3. Put the transaction around the complete write use case. Let failures roll back the unit of work and verify concurrent requests cannot violate the invariant; a prior read by itself is not a concurrency guard.
4. In a new standalone modular application, use `php/model/` for Eloquent mappings and `php/business/` for use cases. Endpoints load dependencies explicitly or via the host's autoloader, authenticate the actor, pass validated input to business code, and serialize the result. The business layer enforces operation and record authorization even when called from multiple entry points. Use an optional shared `php/useful.php` for genuinely generic helpers, not domain policies.

## Example layout

For PHP 8.3+ with `illuminate/database`, configure the host's Capsule connection and load the model and business files from the endpoint bootstrap. For a table `stock_items` with `id`, `label`, and `available`, a minimal model can live in `php/model/StockItem.php`:

```php
namespace App\Model;

use Illuminate\Database\Eloquent\Model;

final class StockItem extends Model
{
    protected $table = 'stock_items';
    protected $fillable = ['label'];
    public $timestamps = false;
}
```

Place reservation and authorization in `php/business/Inventory.php`; pass the actor and item ID from the endpoint, never an account ID asserted by the request. The conditional update below illustrates the persistence boundary. Keep schema and relationship changes aligned with the installed database, rather than treating the model as the schema source.

## Example: atomic inventory reservation

Given PHP 8.3+, a configured Eloquent connection, and `stock_items` with integer primary key `id` and nonnegative integer `available`, reserve a positive validated quantity with one conditional write. This example needs no application helper or base model:

```php
use Illuminate\Database\Capsule\Manager as DB;

$changed = DB::table('stock_items')->where('id', $itemId)
    ->where('available', '>=', $quantity)->decrement('available', $quantity);
if ($changed !== 1) {
    throw new DomainException('Reservation could not be made.');
}
```

Verify one request reduces available stock and a competing request that would make it negative fails. If the use case also records a reservation row, execute both writes in the same connection transaction.

For a runnable equivalent using a disposable in-memory database, see [the PDO fixture](examples/reserve.php). Run `php examples/reserve.php` from the skill directory with PHP 8.3+ and `pdo_sqlite` enabled; it exercises the successful write and a rejected request without Composer or an external database.
