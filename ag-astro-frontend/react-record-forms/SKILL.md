---
name: react-record-forms
description: Separates create and edit controllers with a shared validated form; use ONLY when building or reviewing React record submission flows.
---

# React Record Forms

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Give create and edit distinct entry points when both exist. Create supplies defaults and a create mutation. Edit resolves the record, handles loading or missing records, supplies saved values, and runs the update mutation. The shared form owns fields, validation feedback, and a typed submission callback. Do not add a second controller to a single-flow feature.
2. Keep one semantic form and one primary submit path for clicks and keyboard submission. Use native constraints where appropriate; link custom field errors with `aria-describedby`. Validate complex fields and editable rows before mapping the payload. Keep server validation authoritative.
3. Capture the validated payload before disabling controls. Guard against reentry synchronously, lock controls and out-of-tree dialogs while pending, and announce progress outside the locked region. Re-enable the form on failure; keep values for retry and surface a useful error. Server-side idempotency is separate from the UI guard.
4. Reuse an equivalent form shell in the destination when available. Otherwise start with the [standalone Astro + React example](examples/record-editor/README.md). It provides both controllers, local fixtures, and setup. Replace the fixture transport with the destination's verified create and update contracts.
5. Do not enable submission before required defaults, lookups, or access checks succeed. Preserve input on failure and keep field-level errors near the relevant controls. After a successful mutation, navigate only to a verified route with the returned identifier, or reset the local editor if the flow stays on the page. Keep search and download filters when no record mutation occurred.

Verify prefill, invalid input, duplicate submit, pending controls, failure, retry, and success. Report which checks were performed.
