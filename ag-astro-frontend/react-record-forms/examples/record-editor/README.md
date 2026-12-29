# Record editor example

Copy this directory into a clean workspace and rename `package.json.example` to `package.json`. With Node 22.23.4 or newer and npm, run `npm install`, then `npm run dev`. The example uses Astro, its official React integration, and React. It has no backend, environment variables, or app-specific aliases. Run `npm run build` to verify the static routes and island bundles.

1. Open `/create/` and try submitting an empty name; native validation should keep focus on the field. A name containing only spaces should show a linked field error.
2. Enter a name and submit. The controls should lock for the simulated request, including when Enter or the submit button is used repeatedly. A status message should announce progress and then success.

   Try a fractional quantity in the stock table first; it should show an inline error and prevent saving. Zero is valid.
3. Open `/edit/` to see the saved fixture's title prefilled. Submit `offline` to trigger a recoverable error, then change the title and retry.

The transport simulates a request; it does not persist changes. The edit route passes a known fixture to the island so the example can run as a static site. In a real app, load the record by ID, enforce access on the server, and replace the fixture transport with validated create and update operations. If the app must work without JavaScript, provide a real POST action rather than the fixture's hydration-gated controls.
