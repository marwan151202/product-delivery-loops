// Tests the bundle the plugin ships, the way the skill runs it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ExcelJS from 'exceljs';

const script = fileURLToPath(new URL('../../plugins/product-delivery/skills/to-backlog-sheet/scripts/backlog_sheet.mjs', import.meta.url));
const row = (ID, task, o = {}) => ({ ID, Epic: 'Cart', Feature: 'Add to cart', 'User story title': `Story ${ID.split('.')[0]}`, 'Task title': task, Priority: 'Must', ...o });

function sandbox(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'backlog sheet-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const sheet = path.join(dir, 'requirements', 'Shop - Backlog.xlsx');
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
  const build = (input, ...flags) => {
    const items = path.join(dir, 'items.json');
    fs.writeFileSync(items, JSON.stringify({ product: 'Shop', ...input }));
    return run('build', items, sheet, ...flags);
  };
  const ok = r => { assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout); };
  return { dir, sheet, run, build, ok, rows: () => ok(run('read', sheet)), ids: () => ok(run('read', sheet)).map(r => r.ID) };
}

test('creates a sheet with one tab, the ten columns and To Do as the first status', async t => {
  const s = sandbox(t);
  const out = s.ok(s.build({ rows: [row('US-01.T1', 'Build the button'), row('US-02.T1', 'Show the count')] }));
  assert.equal(out.rows, 2); assert.equal(out.stories, 2);
  const wb = new ExcelJS.Workbook(); await wb.xlsx.readFile(s.sheet);
  assert.deepEqual(wb.worksheets.map(w => w.name), ['Backlog']);
  assert.deepEqual(wb.worksheets[0].getRow(4).values.slice(1),
    ['ID', 'Epic', 'Feature', 'User story title', 'Task title', 'Subtask title', 'Priority', 'Estimate', 'Sprint', 'Status']);
  assert.ok(s.rows().every(r => r.Status === 'To Do' && r.Estimate === ''));
});

test('a refresh changes titles and keeps what the team typed', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'Old title')] }));
  s.ok(s.build({ set: { 'US-01.T1': { Status: 'In Progress', Estimate: 3, Sprint: 2 } } }));
  s.ok(s.build({ rows: [row('US-01.T1', 'New title', { Status: 'To Do', Estimate: 8, Sprint: 5 })] }));
  const [r] = s.rows();
  assert.equal(r['Task title'], 'New title');
  assert.deepEqual([r.Status, r.Estimate, r.Sprint], ['In Progress', 3, 2]);
});

test('new rows land beside their story and feature', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a'), row('US-01.T2', 'b'), row('US-02.T1', 'c', { Feature: 'Check out' })] }));
  s.ok(s.build({ rows: [row('US-03.T1', 'd'), row('US-01.T3', 'e')] }));
  assert.deepEqual(s.ids(), ['US-01.T1', 'US-01.T2', 'US-01.T3', 'US-03.T1', 'US-02.T1']);
});

test('a new story never lands in the middle of another story', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a'), row('US-01.T2', 'b')] }));
  s.ok(s.build({ rows: [row('US-01.T1', 'a'), row('US-02.T1', 'c')] }));
  assert.deepEqual(s.ids(), ['US-01.T1', 'US-01.T2', 'US-02.T1']);
});

test('splitting a story into tasks hands down its priority and sprint, and reports the lost values', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01', undefined, { Estimate: 5, Sprint: 1, Priority: 'Should' })] }));
  const out = s.ok(s.build({ rows: [row('US-01.T1', 'a'), row('US-01.T2', 'b')] }));
  assert.deepEqual(s.ids(), ['US-01.T1', 'US-01.T2']);
  assert.ok(s.rows().every(r => r.Sprint === 1 && r.Priority === 'Should'));
  assert.deepEqual(out.splitIntoTasks, [{ ID: 'US-01', lostEstimate: 5, lostStatus: 'To Do' }]);
});

test('remove deletes only the rows it names', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a'), row('US-01.T2', 'b')] }));
  s.ok(s.build({ remove: ['US-01.T1'] }));
  assert.deepEqual(s.ids(), ['US-01.T2']);
});

test('a column the team added, and a row with no ID, survive a refresh', async t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a')] }));
  const wb = new ExcelJS.Workbook(); await wb.xlsx.readFile(s.sheet);
  const ws = wb.worksheets[0]; ws.getCell('K4').value = 'Notes'; ws.getCell('K5').value = 'Ask Dana';
  ws.getCell('E6').value = 'Typed by the team'; await wb.xlsx.writeFile(s.sheet);
  const out = s.ok(s.build({ rows: [row('US-02.T1', 'b')] }));
  assert.equal(s.rows().find(r => r.ID === 'US-01.T1').Notes, 'Ask Dana');
  assert.deepEqual(out.rowsWithoutID, ['Typed by the team']);
});

test('bad input is refused and the sheet stays as it was', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a')] }));
  const before = fs.readFileSync(s.sheet);
  for (const [input, message] of [
    [{ rows: [row('US-02.T1', 'b'), row('US-02.T1', 'c')] }, /used twice/],
    [{ rows: [row('US-02.T1', 'b', { Priority: 'High' })] }, /Priority must be one of/],
    [{ rows: [row('US-02.T1', 'b', { Status: 'Doing' })] }, /Status must be one of/],
    [{ rows: [row('US-02.T1', 'b', { Estimate: '3 days' })] }, /Estimate must be a number/],
    [{ rows: [row('US-02.T1', 'b', { Owner: 'Dana' })] }, /unknown column Owner/],
    [{ rows: [row('US-02.T1', 'b', { Epic: '' })] }, /"Epic" is empty/],
    [{ rows: [row('US-02', 'b'), row('US-02.T1', 'c')] }, /also split into/],
    [{ set: { 'US-09.T1': { Status: 'Done' } } }, /not in the sheet/],
    [{ remove: ['US-09.T1'] }, /not in the sheet/],
    [{ remove: ['US-01.T1'] }, /no rows to write/],
  ]) {
    const r = s.build(input);
    assert.equal(r.status, 1); assert.match(r.stderr, message);
    assert.ok(before.equals(fs.readFileSync(s.sheet)), `changed by ${JSON.stringify(input)}`);
  }
});

test('extra tabs stop a rebuild unless the caller accepts losing them', async t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a')] }));
  assert.equal(s.ok(s.run('check', s.sheet)).ok, true);
  const wb = new ExcelJS.Workbook(); await wb.xlsx.readFile(s.sheet);
  wb.addWorksheet('Team notes'); await wb.xlsx.writeFile(s.sheet);
  const check = s.run('check', s.sheet);
  assert.equal(check.status, 1); assert.deepEqual(JSON.parse(check.stdout).extraTabs, ['Team notes']);
  const refused = s.build({ rows: [row('US-02.T1', 'b')] });
  assert.equal(refused.status, 1); assert.match(refused.stderr, /Team notes/);
  s.ok(s.build({ rows: [row('US-02.T1', 'b')] }, '--drop-extra-tabs'));
  assert.deepEqual(s.ids(), ['US-01.T1', 'US-02.T1']);
});

test('a sheet that is open in Excel is reported and left alone', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a')] }));
  fs.writeFileSync(path.join(path.dirname(s.sheet), '~$Shop - Backlog.xlsx'), '');
  const check = s.run('check', s.sheet);
  assert.equal(check.status, 1); assert.equal(JSON.parse(check.stdout).open, true);
  const r = s.build({ rows: [row('US-02.T1', 'b')] });
  assert.equal(r.status, 1); assert.match(r.stderr, /open in Excel/);
});

test('text prints one line per row, so that a diff shows the rows that changed', t => {
  const s = sandbox(t);
  s.ok(s.build({ rows: [row('US-01.T1', 'a'), row('US-01.T2', 'b')] }));
  const lines = () => s.run('text', s.sheet).stdout.trim().split('\n');
  const before = lines(); assert.equal(before.length, 3);
  assert.match(before[1], /^US-01\.T1 \| Cart \| Add to cart \| Story US-01 \| a \| +\| Must/);
  s.ok(s.build({ set: { 'US-01.T2': { Status: 'Done' } } }));
  assert.deepEqual(lines().filter((l, i) => l !== before[i]).length, 1);
  const out = path.join(s.dir, 'new folder', 'after.txt');
  assert.equal(s.run('text', s.sheet, out).status, 0);
  assert.deepEqual(fs.readFileSync(out, 'utf8').trim().split('\n'), lines());
});
