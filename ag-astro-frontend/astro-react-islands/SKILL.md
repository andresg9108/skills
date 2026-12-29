---
name: astro-react-islands
description: Structures Astro routes and layouts around focused React islands; use ONLY when building or reviewing Astro pages with interactive components.
---

# Astro and React Islands

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Let Astro own routing, document structure, static content, and initial data. Use an Astro layout for shared navigation and page structure. Keep an island responsible for its own browser events, state, and mutations.
2. Pass typed, serializable props. Keep callbacks inside the island. For a value available only in the browser, initialize it after hydration. Render noninteractive markup without a client directive, use `client:load` when controls must work immediately, and defer hydration only when the interaction can wait.
3. For feature modules, organize entry points by actual use cases (list, detail, edit, or report). Keep links compatible with the destination's configured base path; identify detail records by stable IDs and preserve the route's access checks. Add sibling routes only when the feature needs them.

## Example

In an Astro app with the official `@astrojs/react` integration enabled, save this as `src/pages/index.astro`:

```astro
---
import Counter from '../components/Counter';
---
<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /><title>Inventory</title></head>
  <body><main><h1>Inventory</h1><Counter initial={0} client:load /></main></body>
</html>
```

Save this as `src/components/Counter.tsx`:

```tsx
import { useState } from 'react';

export default function Counter({ initial }: { initial: number }) {
  const [count, setCount] = useState(initial);
  return <button type="button" onClick={() => setCount(n => n + 1)}>Items: {count}</button>;
}
```

Verify the heading is server-rendered and the button updates the count after hydration. Report the route, the island, and the checks performed.

For a module with several routes, extract the shared document into `src/layouts/ModuleLayout.astro` and place `<slot />` inside its `main`. Pass a page title to that layout and keep route links native. For example, on an inventory detail route:

```astro
<a href={`${import.meta.env.BASE_URL}inventory/`}>Back to inventory</a>
```

The link can navigate without hydrating React, while a comment composer or another action requiring client state can be a separate island. Confirm the link points to an actual route under the configured base.
