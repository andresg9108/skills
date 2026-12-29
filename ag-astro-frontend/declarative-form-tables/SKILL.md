---
name: declarative-form-tables
description: Models editable and read-only grids with shared field definitions and row validation; use ONLY for declarative tables embedded in form or detail flows.
---

# Declarative Form Tables

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Keep the table model separate from editable and read-only renderers. Use stable row IDs, explicit column keys, and typed cell kinds. Keep persisted values separate from formatting and derived cells. Preserve missing values and zero as distinct cases.
2. Derive editable and display projections from the same definitions. Keep row and cross-row validation in pure functions. Validate dimensions and references before rendering when the cell schema declares a grid or calculations. Map values to the verified payload independently from layout order.
3. Use semantic table headings and accessible labels for interactive cells. Recompute displayed calculations when dependencies change; prevent row actions from running during form submission.
4. Validate all independently edited rows at the same submission boundary as the form. Return issues keyed by row ID and column so that sorting does not move errors to another row. Block serialization and saving until validation passes. Use a pure validator like [the runnable row example](examples/validate-rows.mjs); run it with `node examples/validate-rows.mjs` from the skill directory (Node 22+, no packages).

## Example

This TypeScript model uses no packages. An edit renderer binds `input` cells by key; a detail renderer calls `read` for every column. Test a row with `quantity: 0` and another with `quantity: null`.

```ts
type Row = { id: string; quantity: number | null; unitPrice: number };
type Column =
  | { kind: 'input'; key: 'quantity' | 'unitPrice'; label: string }
  | { kind: 'computed'; key: 'total'; label: string; read: (row: Row) => number | null };

const columns: Column[] = [
  { kind: 'input', key: 'quantity', label: 'Quantity' },
  { kind: 'input', key: 'unitPrice', label: 'Unit price' },
  { kind: 'computed', key: 'total', label: 'Total', read: row =>
    row.quantity === null ? null : row.quantity * row.unitPrice },
];

function read(row: Row, column: Column) {
  return column.kind === 'computed' ? column.read(row) : row[column.key];
}
```

Verify edit and detail agree on row identity, ordering, labels, empty values, zero, and computed results. Check row validation and final payload independently.
