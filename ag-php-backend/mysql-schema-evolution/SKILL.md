---
name: mysql-schema-evolution
description: Plans compatible MySQL schema and seed changes; use ONLY when authoring or reviewing migration and schema updates.
---

# MySQL Schema Evolution

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Identify the installed MySQL version, canonical schema, migration history, seed ownership, and actual callers. Preserve migration history and follow the destination's tooling for representing both fresh and upgraded installations.
2. Prefer compatible additive changes before making a column required, changing an existing contract, or removing data. Plan indexes, locks and implicit commits for DDL; do not assume wrapping MySQL DDL in a transaction makes it reversible.
3. Apply and inspect the migration on a disposable database with realistic existing rows. Check the new schema, representative application queries, and recovery approach before any deployment.
4. For a new modular project, use `src/sql/structure/database.sql` and `insert.sql` for fresh schema and seeds, their `database/` and `insert/` subdirectories for grouped extracts, and `src/sql/update/update.sql` for an append-only upgrade history. Decide the source of truth before editing. Keep fresh and upgraded schemas equivalent; run each migration only at the intended upgrade step.
5. See the [SQL layout and assembly example](examples/README.md) for `processpy`, `npm-run-all`, Python, and `run.sh sql`. Version 1.2.1 of `processpy -sql` assembles a monolith from split files. Point the output to a scratch directory and verify the generated contents; an exit code alone does not establish success.

## Example

For MySQL 8.0 in a disposable schema, create a fixture and then run the additive migration as a separate step:

```sql
CREATE TABLE shipments (id BIGINT PRIMARY KEY);
INSERT INTO shipments (id) VALUES (1);
ALTER TABLE shipments ADD COLUMN received_at DATETIME NULL;
SELECT id, received_at FROM shipments WHERE id = 1;
```

Expect the existing row with `received_at` equal to `NULL`. A later tightening, if needed, requires a verified backfill and compatibility checks for all writers before imposing the constraint.
