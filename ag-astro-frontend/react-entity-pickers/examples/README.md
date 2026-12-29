# Inventory picker

Copy both example source files into a React 19 project, or an Astro project with `@astrojs/react`. Mount the default export as `<InventoryDemo client:load />` from Astro. It uses only React and fictional in-memory inventory.

Open the picker, type a query, select a result, and check its shelf below the trigger. Escape or Close should dismiss the dialog and return focus to the trigger. Use the table picker to add a row; repeat the same selection and verify the table does not duplicate it. Replace the mock detail lookup with a validated request and keep its stale-response guard.
