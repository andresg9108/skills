---
name: php-reporting-apis
description: Designs PHP read APIs for search results, reports, and indicators; use ONLY when defining those query and response contracts.
---

# PHP Reporting APIs

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Use read-only endpoints for search, reports, and indicator data. Keep choices or filter metadata distinct from actual results when callers need independent requests. Apply authorization and record-level visibility to every route.
2. Bound page size and date range. Bind query values and allowlist any requested sort columns. Use stable ordering with a unique tie-breaker. Define empty results explicitly and distinguish them from invalid filters or missing resources.
3. Map records to the published shape. Use stable IDs, labels, known units, and numeric values for chart series; document whether signed or zero values are valid. Keep the chart response distinct from download bytes and their content type.
4. For selectors, let search return lightweight options with stable IDs; detail returns one authorized record. Apply the same visibility policy to both so direct requests cannot bypass search filters. For reports, keep view setup (filter defaults and labels) separate from report rows; paginate only when declared. For indicators, keep view setup separate from typed series. Catalog visibility and direct endpoint authorization are independent.
5. For spreadsheet exports, authorize and validate filters before reading rows or setting binary headers. Keep JSON metadata separate from XLSX bytes. With PhpSpreadsheet, write untrusted labels explicitly as strings and use numeric cell types for trusted counts. See [query and export examples](examples/README.md).

## Example: daily totals

This PHP 8.3 example maps a fictional result to a documented series without packages or a database. The count is already aggregated per UTC day; missing days are absent, while zero is a real value.

```php
$totals = ['2026-03-01' => 7, '2026-03-02' => 0];
$series = [];
foreach ($totals as $day => $count) {
    $series[] = ['id' => $day, 'label' => $day, 'value' => $count];
}
$response = ['unit' => 'orders', 'series' => $series];
```

Confirm the empty response contains an empty array, not an error; check zero, boundary dates, stable sorting, and unauthorized callers.
