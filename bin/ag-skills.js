#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const usage = `Usage:
  ag-skills list [group]
  ag-skills add <group> [skill ...] [-a <agent>] [-g] [-y] [--copy]
  ag-skills create <frontend|backend> <directory>

add installs skills only. Omit skill names to install the entire group.
Repeat -a to target multiple agents.
create generates project files, Docker setup, project rules, and bundled skills.
-g, --global  Install for the current user.
-y, --yes     Skip confirmation prompts.
    --copy    Copy files instead of using symlinks.
-h, --help    Show this help.`;

function catalog() {
  const { paths } = JSON.parse(readFileSync(new URL('../skills.sh.json', import.meta.url), 'utf8'));
  return new Map(paths.map((path) => {
    const dir = fileURLToPath(new URL(`../${path}/`, import.meta.url));
    const skills = readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && existsSync(join(dir, entry.name, 'SKILL.md')))
      .map((entry) => entry.name)
      .sort();
    return [basename(dir), { dir, skills }];
  }));
}

function createProject(kind, [directory, ...extra], values) {
  if (!['frontend', 'backend'].includes(kind) || !directory || extra.length || Object.keys(values).length) {
    throw new Error('Usage: ag-skills create <frontend|backend> <directory>');
  }

  const target = resolve(directory);
  const template = fileURLToPath(new URL(`../templates/${kind}/`, import.meta.url));
  const groups = catalog();
  const included = ['ag-agent-workflow', 'ag-opencode-maintenance', kind === 'frontend' ? 'ag-astro-frontend' : 'ag-php-backend'];
  const destination = lstatSync(target, { throwIfNoEntry: false });
  if (destination) {
    if (!destination.isDirectory() || readdirSync(target).length) {
      throw new Error(`Destination must be a new or empty directory: ${target}`);
    }
  } else {
    mkdirSync(resolve(target, '..'), { recursive: true });
    mkdirSync(target);
  }

  const copy = { recursive: true, force: false, errorOnExist: true };
  for (const entry of readdirSync(template)) {
    cpSync(join(template, entry), join(target, entry === 'gitignore.example' ? '.gitignore' : entry), copy);
  }
  for (const name of included) {
    cpSync(groups.get(name).dir, join(target, '.opencode', 'skills', name), copy);
  }
  cpSync(fileURLToPath(new URL('../LICENSE.txt', import.meta.url)), join(target, 'LICENSE.txt'), copy);
  chmodSync(join(target, 'run.sh'), 0o755);

  console.log(`Created ${kind} project in ${target}\nFrom that directory, run ./run.sh first.`);
}

function main() {
  const { values, positionals: [command, group, ...requested] } = parseArgs({
    allowPositionals: true,
    options: {
      agent: { type: 'string', short: 'a', multiple: true },
      global: { type: 'boolean', short: 'g' },
      yes: { type: 'boolean', short: 'y' },
      copy: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });

  if (values.help || process.argv.length === 2) {
    console.log(usage);
    return;
  }

  if (command === 'create') return createProject(group, requested, values);

  if (command !== 'list' && command !== 'add') {
    throw new Error(`Unknown command: ${command ?? '(none)'}. Use --help for usage.`);
  }

  const groups = catalog();
  const selected = groups.get(group);
  if (group && !selected) {
    throw new Error(`Unknown group: ${group}. Available groups: ${[...groups.keys()].join(', ')}.`);
  }

  if (command === 'list') {
    if (requested.length || Object.keys(values).length) {
      throw new Error('Usage: ag-skills list [group]');
    }
    for (const [name, { skills }] of groups) {
      if (group && group !== name) continue;
      console.log(`${name}\n${skills.map((skill) => `  ${skill}`).join('\n')}`);
    }
    return;
  }

  if (!selected) throw new Error('Usage: ag-skills add <group> [skill ...]');
  for (const name of requested) {
    if (!selected.skills.includes(name)) {
      throw new Error(`Unknown skill in ${group}: ${name}. Available skills: ${selected.skills.join(', ')}.`);
    }
  }

  const args = ['add', selected.dir, '--skill', ...(requested.length ? new Set(requested) : ['*'])];
  for (const agent of values.agent ?? []) args.push(`--agent=${agent}`);
  if (values.global) args.push('--global');
  if (values.yes) args.push('--yes');
  if (values.copy) args.push('--copy');

  const cli = fileURLToPath(import.meta.resolve('skills/bin/cli.mjs'));
  const result = spawnSync(process.execPath, [cli, ...args], { stdio: 'inherit' });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}

try {
  main();
} catch (error) {
  console.error(`ag-skills: ${error.message}`);
  process.exitCode = 1;
}
