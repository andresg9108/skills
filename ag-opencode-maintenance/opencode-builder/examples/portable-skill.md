# Example: a portable skill

Place the Markdown below at `.opencode/skills/ag-accessibility/icon-button-labels/SKILL.md`. It does not require a UI library or a particular repository layout. If a host project mandates its own button component, document that adapter in the host project's group, leaving this definition portable.

````markdown
---
name: icon-button-labels
description: Gives icon-only buttons accessible names; use ONLY when creating or reviewing icon-only actions.
---

# Icon Button Labels

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

## When to use

- Use for a button whose visible content is only an icon.
- For a button with visible text, keep that text as its accessible name.

## Workflow

1. Use a native button with a short action label. Hide decorative content from assistive technology.
2. Use `type="button"` for actions that should not submit a form.

   ```html
   <button type="button" aria-label="Close preview">
     <span aria-hidden="true">×</span>
   </button>
   ```

3. Inspect the accessibility tree for the name “Close preview” and check keyboard activation in the consuming page.

## Output

Report the name and checks performed.
````
