# Standalone SQL layout

Copy this directory to a scratch workspace. With Node 22+, npm, Bash and Python 3 available as `python3`, copy `package.json.example` to `package.json`, run `npm install`, then `bash run.sh sql`. The wrapper assembles grouped source files into `out/database.sql` and `out/insert.sql`; inspect both. It replaces only those scratch outputs and does not execute SQL. Use `./run.sh sql` if the wrapper is executable.

For a fresh disposable MySQL 8 database, apply `out/database.sql` then `out/insert.sql`. For an upgrade test in a different disposable database, apply `fixtures/before.sql` then `src/sql/update/update.sql` once. Both should return the same row (`1`, `Pencil`, `NULL`) for `SELECT id, label, received_at FROM stock_items;`.
