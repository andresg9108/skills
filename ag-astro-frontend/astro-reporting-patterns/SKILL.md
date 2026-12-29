---
name: astro-reporting-patterns
description: Structures Astro reports, indicator charts, and spreadsheet downloads; use ONLY when implementing report navigation, chart data, or export flows.
---

# Astro Reporting Patterns

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Give a report hub links to actual report routes. Keep chart, filter, and export behavior on the relevant report route. Mount interactive filters or charts as islands; static summaries can render without hydration. Preserve direct links, a way back to the hub, access controls, and distinct empty, loading, and error states.
2. Map verified API responses into typed series with stable IDs, labels, and finite values. Keep units explicit; require positive values for pie slices and allow signed values for charts designed for them. If using D3, compute scales and geometry with D3 and let React own the DOM. Offer a textual summary or data table alongside the visualization.
3. Use the confirmed export mechanism: a server navigation link for a downloadable resource or a validated binary response for a programmatic download. Distinguish an error payload from a workbook, keep credentials out of query strings, define a safe filename, and revoke object URLs when no longer needed. Do not assume a JSON request helper can return a workbook.

See the [inventory report fixture](examples/README.md) for filters, a D3-scaled chart with textual data, and an XLSX generated from the same filtered rows.

## Example: chart data boundary

This TypeScript example normalizes fictional chart rows without any chart library or service:

```ts
const rows = [
  { id: 'jan', label: 'January', hours: 5 },
  { id: 'feb', label: 'February', hours: -2 },
];
const bars = rows.flatMap(({ id, label, hours }) =>
  Number.isFinite(hours) ? [{ id, label, value: hours }] : [],
);
```

Before adapting it, validate an untrusted response as `unknown`. Verify deep links, negative and zero bars, empty data, and export content and errors independently.
