---
name: frontend-component-foundations
description: Guides typed shared components, utilities, and responsive styles; use ONLY when building or reviewing reusable Astro or React frontend code.
---

# Frontend Component Foundations

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Discover equivalent components and utilities in the destination project when they exist. Read their contracts and consumers before reuse or change. In a new app, start with local code; extract a shared component or utility once it has a clear contract and reuse case.
2. Type external data as `unknown` and narrow it before access. Keep rendering pure and hooks at the top level. Pass behavior through typed, minimal props. Keep tasks that belong to a single screen out of the shared component's API.
3. Reuse destination design tokens where available. Use semantic HTML, preserve visible focus, check contrast and narrow layouts, and respect reduced-motion preferences. Introduce a utility CSS library or preprocessor only when the chosen stack warrants it; check installed versions before applying their syntax.
4. Type public props, external payloads and reusable shapes rather than duplicating types or asserting unknown data. Derive display values during render, synchronize with external systems through effects with cleanup, and keep mutations in event handlers. Use memoization only when cost or identity warrants it. Use existing lint and type checks; a successful build alone may not type-check the project.
5. Keep responsive styling scoped and preserve semantic headings, DOM order, visible focus and clear interaction states. Use meaningful image alt text or empty alt for decoration; give icon-only controls accessible names. Check contrast against WCAG AA thresholds and test wrapping and focus at narrow and wide viewports.

## Example

For typed requests and navigation under a configured base path, see [the browser utility fixture](examples/browser-utilities.ts). Use a decoder at the API boundary, pass cancellation through to `fetch`, and distinguish unsuccessful HTTP status from a malformed response. Adapt these utilities only when the destination lacks an equivalent.

An Astro component with scoped CSS and a token fallback, requiring no component or styling library:

```astro
---
interface Props { href: string; label: string }
const { href, label } = Astro.props;
---
<a class="action" href={href}>{label}</a>

<style>
  .action { overflow-wrap: anywhere; color: var(--link-color, #0645ad); }
  .action:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
</style>
```

Verify keyboard focus, a long label at narrow widths, and contrast against the actual background. Keep formatting and static-analysis changes scoped to the task.
