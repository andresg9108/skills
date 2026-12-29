# Backend rules

- Apache serves `api/` through `api/router.php` and denies direct HTTP access to `api/modules/`. Validate reservation JSON in `api/modules/inventory/reservations.php`. This local example has no authentication; add authorization before exposing it elsewhere.
- Keep Eloquent models under `php/model/`, aligned with the SQL, and business rules under `php/buss/`. Reserve stock and record the movement in the same transaction.
- Keep baseline table definitions and seeds in `sql/structure/database/` and `sql/structure/insert/`. Compose applies those files and `sql/update/update.sql` on an empty volume. For an existing database, use the explicit `./run.sh sql` command. This sample update is re-runnable; document the execution requirements of each future migration.
- Keep XLSX output under `excel/`. Use the same product model as the API and write user-editable text as text cells.
- Keep email in `email/` and HTML templates in `email/templates/`. Escape interpolated text and send only after the transaction commits, to the local Mailpit service. An SMTP failure does not undo the transaction.
- Never introduce credentials or routes from another project. Keep database and SMTP ports internal to Compose, and publish development HTTP ports on loopback only.
