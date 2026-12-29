---
name: opencode-builder
description: Maintains OpenCode agents, skills, and commands; use ONLY when creating, editing, reviewing, or auditing those assets under .opencode.
---

# Build OpenCode Agents and Skills

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

Create and maintain OpenCode configuration assets only under `.opencode/`, using discoverable skill groups and English-only content.

## When to use

- The user asks to create, edit, review, or audit a project agent, skill, or command.
- The target is an agent Markdown file, a skill `SKILL.md`, a command file, or `.opencode/opencode.json`.
- Do not use this skill for application code or project documentation outside `.opencode/`.

## Workflow

1. Inventory the relevant files under `.opencode/agents/`, `.opencode/skills/`, and `.opencode/command/` before editing.
2. Read every target file and the project sources needed to verify its claims.
3. Write every agent and skill Markdown file entirely in English, including frontmatter.
4. Use only these allowed locations:

| Asset | Path |
| --- | --- |
| Agent | `.opencode/agents/<name>.md` |
| Portable skill | `.opencode/skills/ag-<domain>/<name>/SKILL.md` |
| Project-specific skill | `.opencode/skills/<project-name-or-abbreviation>-<domain>/<name>/SKILL.md` |
| Skill examples and reference material | `examples/` and `references/` beside that skill's `SKILL.md` |
| Command | `.opencode/command/<name>.md` |
| Project config | `.opencode/opencode.json` |

5. Never create or edit files outside `.opencode/`, and preserve unrelated user changes.
6. For this project's OpenCode 1.x configuration, use singular `permission` and `bash`; do not mix V2 `permissions` or `shell` fields into the same configuration unless the project explicitly upgrades.
7. Follow the canonical templates below exactly and do not put prompt text in frontmatter.
8. Keep skill names lowercase and hyphen-separated, no longer than 64 characters, and identical to their folder names.
9. Give every skill a concise, third-person `description` that states what it does and when to use it; gate specialized skills with `Use ONLY when...`.
10. Keep agent descriptions in one sentence that states what the agent does and when to use it.
11. Order permission patterns with broad denies before allows and put narrower deny exceptions after matching allows because the last matching rule wins; do not let a later allow override an exclusion.
12. Verify cross-references use exact skill IDs and that every agent points to its intended skill.
13. Apply the grouping and portability checks below to every skill creation, edit, or review. Re-read changed files and confirm that no file outside `.opencode/` was changed by this work. Inspect the relevant diff when Git access is permitted.
14. Put reusable project procedures in discoverable skills and have specialists load them by exact ID. A general agent must be able to load the same skill and follow it without delegating. Keep agent-specific scopes and tool permissions in agent definitions; do not make a skill grant permissions or reserve a project workflow for a named agent.

### Grouping and portability

- Maintain skills across all groups. Put portable skills in `ag-<domain>/`. Put skills that require a specific project's conventions or internals in `<project-name-or-abbreviation>-<domain>/`; use the project's established lowercase slug or abbreviation. Group folders are organizational and must not contain their own `SKILL.md`. Leave third-party packages in the skills root unless their installation instructions or the user specify otherwise.
- In a portable skill, never mention the source project's name or reference its files, aliases, components, credentials, API contracts, agents, or project-specific skills. This applies to frontmatter, instructions, links, examples, scripts, fixtures, and reference material. You may discover and adapt to equivalents in the destination project, but the workflow must be usable when those equivalents do not exist.
- Keep a skill's supporting examples within its own directory and link to them relative to `SKILL.md`. Use neutral names and fictional data; include the required files, declare public dependencies and setup, and describe how to verify the example. Keep short examples inline. Never require copying files from the source repository or running its services.
- Put repository-specific wiring in a project-specific skill or agent. Project-specific skills may reference portable skills by ID, never the reverse. A portable skill must remain usable when copied by itself; any cross-skill recommendations must be optional.
- Keep each repository's configuration self-contained. Equivalent shared skills may use identical local copies, but never link to a sibling checkout or load an agent, example, or workflow from it. Document integration between independently maintained applications through their public contracts.
- Include the **Current project rules** note above in every new or revised portable skill. `.opencode/project-rules/` holds the active repository's local integration rules, not skill definitions or prerequisites. Use `AGENTS.md` as the index and keep the portable workflow usable without that directory.
- When moving a skill, keep its ID and move the supporting files with it. Audit paths and agent references. Verify discovery after restructuring and check that portable examples resolve their imports and links without the source repository. For a worked example, see [portable skill example](examples/portable-skill.md).

### Canonical agent structure

```markdown
---
description: What the agent does and when to use it, in one third-person sentence.
mode: primary
permission:
  edit:
    "*": deny
    ".opencode/**": allow
  bash: deny
---

# <Agent Name>

You are <role> in the <project> codebase.

## Role

<What this agent does and its responsibilities.>

## When to use

<The situations in which this agent should be invoked.>

## Rules

- <Permission and scope rules.>
- <Required skills and project conventions.>
- <Safety, accuracy, and output requirements.>

## Workflow

1. <Preparation.>
2. <Implementation.>
3. <Verification.>

## Output

<Deliverable format and required verification results.>
```

- Allowed agent frontmatter fields are `name`, `model`, `variant`, `description`, `mode`, `hidden`, `color`, `steps`, `options`, `permission`, `disable`, `temperature`, and `top_p`.
- Valid modes are `primary`, `subagent`, and `all`.
- The Markdown body is the agent prompt; never add a `prompt` frontmatter field.

For `mode: subagent`, keep the body limited to the role or routing and the exact skills to load. Put reusable rules, workflows, checks, and output requirements in skills rather than repeating them in the subagent. Keep enforceable permissions in frontmatter and do not broaden them when moving guidance.

### Canonical skill structure

```markdown
---
name: <folder-name>
description: What the skill does and when to use it, in one third-person sentence.
---

# <Skill Name>

<Short summary of the skill's purpose.>

<For portable skills, include the Current project rules note.>

## When to use

- <Trigger condition.>
- <Task type covered.>
- <Adjacent task that must not load the skill.>

## Workflow

1. <Preparation and prerequisites.>
2. <Procedure.>
3. <Verification.>

## Output

<Required result format, files, naming, and language rules.>
```

## Output

Report the files changed under `.opencode/`, structural improvements, and checks actually performed. Tell the user to quit and restart OpenCode because configuration is loaded at startup.
