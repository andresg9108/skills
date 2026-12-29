---
name: react-entity-pickers
description: Designs searchable React record pickers with separate search and selected-detail views; use ONLY for record and table-row selection flows.
---

# React Entity Pickers

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Separate the coordinating picker, the search dialog, and the presentational selected detail. The coordinator owns the selected ID, prefill, and form or table updates. The dialog owns the query and result states; selected detail receives typed data and never writes form values.
2. Use labeled search, keyboard-accessible dialog controls, a semantic result list, and `type="button"` for chooser actions inside forms. Return focus to the trigger when the dialog closes. Place readable detail below the trigger and omit the trigger in read-only mode.
3. Treat result summaries and selected detail as separate contracts. Load detail by ID when necessary, commit only after it succeeds, preserve the previous selection on failure, and abort or ignore stale responses. Distinguish loading, empty, and error states. For row insertion, use the same typed append callback for empty and selected rows; keep duplicate and default-value policies in the caller.
4. Keep result actions individually named, display an explicit loading or empty state, and preserve the search text when a detail lookup fails. For a table picker, the destination row is the result display; avoid a second independent selection state. Reject or merge duplicate rows only according to the destination's declared policy.

See the [React picker fixture](examples/README.md) for a modal with search and detail and a variant that commits rows to a table.

## Example: selection boundary

This TypeScript example demonstrates the commit rule without a backend or UI package. A picker calls `choose` from its dialog and passes `selected` to its detail view.

```ts
type Item = { id: string; label: string; location: string };
const items: Item[] = [{ id: 'p1', label: 'Pencil', location: 'Shelf A' }];
let selected: Item | undefined;
let choice = 0;

async function lookup(id: string): Promise<Item> {
  const item = items.find(entry => entry.id === id);
  if (!item) throw new Error('Item not found');
  return item;
}

async function choose(id: string) {
  const current = ++choice;
  try {
    const item = await lookup(id);
    if (current !== choice) return { status: 'stale' } as const;
    selected = item;
    return { status: 'selected', item: selected } as const;
  } catch {
    return current === choice ? { status: 'error' } as const : { status: 'stale' } as const;
  }
}
```

In React, keep the choice counter in a ref and the committed selection in state. Invalidate pending work on close, unmount, or a controlled-ID change. Verify failed lookups, rapid changes, prefill, read-only detail, focus return, and that chooser buttons never submit the surrounding form.
