---
name: project-readme-maintenance
description: Maintains accurate README documentation; use ONLY when creating, updating, reviewing, or auditing README.md files.
---

# Project README Maintenance

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

Maintain accurate, useful README files by grounding every change in verifiable project sources and preserving the target document's established conventions.

## When to use

- The user requests a new README or changes to an existing `README.md` file.
- Commands, setup, environment modes, architecture, usage, or deployment documentation must be created or corrected.
- Do not use this skill for application code, OpenCode configuration, or documentation other than `README.md`.

## Workflow

1. Identify the exact README target. If several files could match and the user did not select one, request clarification.
2. Read the complete target file and inspect the package metadata, scripts, configuration, Docker files, and source needed to verify the affected claims.
3. Preserve the target's language, structure, tone, formatting, valid examples, and unrelated content. Repository documentation that is already in Spanish should remain in Spanish unless the user requests a change.
4. Document only verified commands, paths, dependencies, environment variables, architecture, and deployment behavior. Never present a recommendation as an implemented fact.
5. Update the smallest relevant section, avoid duplication, and do not create or edit any non-README file.
6. Re-read the result, check Markdown correctness and internal consistency, and compare every changed claim with its source again.
7. If command execution is available and permitted, validate documented commands where safe; otherwise state that only source-based verification was possible.

## Output

Report the README files changed, the verified content improvements, and the checks performed. Keep user-facing README content in the target document's established language, and state when runtime validation was not performed.
