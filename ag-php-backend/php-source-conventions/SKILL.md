---
name: php-source-conventions
description: Applies PHP-FIG conventions, typed boundaries, and focused PHP checks; use ONLY when writing or reviewing PHP source.
---

# PHP Source Conventions

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Target the destination's declared PHP version and configured formatter. Use [PSR-1](https://www.php-fig.org/psr/psr-1/) and [PSR-12](https://www.php-fig.org/psr/psr-12/) as defaults for new source. Match [PSR-4](https://www.php-fig.org/psr/psr-4/) mappings only where configured; do not introduce a logger, container, or autoload migration merely to apply a PSR.
2. Keep declarations separate from execution. Type public parameters and return values where the callers' contract allows it. Validate untrusted inputs before normalization, bind dynamic SQL values, and keep secrets out of responses and logs. Use [official PHP documentation](https://www.php.net/manual/en/) for language behavior and version details.
3. Run `php -l` for changed files and any configured formatter, analysis, or test checks relevant to the task. Syntax checks do not verify behavior, authorization, or database contracts.

## Example

PHP 8.3+, no packages: this declaration validates an already-decoded count without coercing a string or rejecting zero.

```php
function nonNegativeCount(mixed $value): int
{
    if (!is_int($value) || $value < 0) {
        throw new InvalidArgumentException('Expected a nonnegative integer.');
    }

    return $value;
}
```

Verify `0` is accepted and `'0'`, `-1`, and `null` are rejected.
