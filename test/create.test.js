import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../bin/ag-skills.js', import.meta.url));
const legacy = /sysmulti|multii?mpresos|@multi\b|(?:^|[\s"'])\/multi(?=\/|:|[\s"']|$)|\bmulti-(?:dashboard|php|sql)\b|\/sys\/(?:back|login)\b|\/home\/felipe\b/i;

for (const [kind, featureGroup, count] of [
  ['frontend', 'ag-astro-frontend', 9],
  ['backend', 'ag-php-backend', 8],
]) {
  test(`create ${kind} bundles only its own skills and no legacy references`, (t) => {
    const root = mkdtempSync(join(tmpdir(), 'ag-skills-test-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const target = join(root, kind);
    const create = () => spawnSync(process.execPath, [cli, 'create', kind, target], { encoding: 'utf8' });

    const result = create();
    assert.equal(result.status, 0, result.stderr);
    const files = readdirSync(target, { recursive: true, withFileTypes: true });
    if (kind === 'backend') {
      assert.ok(!readdirSync(target).includes('public'));
      for (const path of [
        'api/router.php',
        'api/modules/inventory/reservations.php',
        'php/model/Product.php',
        'php/buss/Inventory.php',
        'email/templates/reservation.php',
        'excel/InventoryExport.php',
        'sql/update/update.sql',
      ]) {
        assert.ok(statSync(join(target, path)).isFile(), `Missing backend example: ${path}`);
      }
    }
    assert.equal(files.filter((entry) => entry.name === 'SKILL.md').length, count);
    for (const entry of files) {
      assert.doesNotMatch(entry.name, legacy);
      if (entry.isFile()) {
        const file = join(entry.parentPath, entry.name);
        const match = legacy.exec(readFileSync(file, 'utf8'));
        assert.ok(!match, `${file}: unexpected legacy reference ${match?.[0]}`);
      }
    }
    assert.deepEqual(readdirSync(join(target, '.opencode', 'skills')).sort(),
      ['ag-agent-workflow', featureGroup, 'ag-opencode-maintenance'].sort());
    if (process.platform !== 'win32') assert.ok(statSync(join(target, 'run.sh')).mode & 0o100);
    const repeated = create();
    assert.equal(repeated.status, 1);
    assert.match(repeated.stderr, /new or empty directory/);
  });
}
