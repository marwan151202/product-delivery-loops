// Builds or refreshes the one-tab Excel backlog.
//   node backlog_sheet.mjs read <backlog.xlsx>                print the rows already in a sheet as JSON
//   node backlog_sheet.mjs text <backlog.xlsx> [out.txt]      print one line of text per row, for a diff, or write it to a file
//   node backlog_sheet.mjs check <backlog.xlsx>               say whether the sheet can be rewritten: exit 1 when it is open or has extra tabs
//   node backlog_sheet.mjs build <items.json> <backlog.xlsx> [--drop-extra-tabs]
//                                                             create the sheet, or merge into it when it exists
// items.json: { product, rows: [{ID, Epic, Feature, "User story title", ...}], set: {ID: {Status: "Done"}}, remove: [ID] }
// This is the source. The plugin ships a bundle of it: run "npm run build" in this folder after a change.
import ExcelJS from 'exceljs';
import fs from 'node:fs';
import path from 'node:path';

const die = m => { console.error('ERROR: ' + m); process.exit(1); };
const STATUS = ['To Do', 'In Progress', 'In Review', 'Done', 'Blocked'];
const PRIORITY = ['Must', 'Should', 'Could', "Won't"];
const COLS = [['ID', 14], ['Epic', 26], ['Feature', 28], ['User story title', 34], ['Task title', 38], ['Subtask title', 34],
  ['Priority', 11], ['Estimate', 11], ['Sprint', 10], ['Status', 14]].map(([h, w]) => ({ h, w }));
const TITLES = ['Epic', 'Feature', 'User story title', 'Task title', 'Subtask title'];
const TRACK = ['Priority', 'Estimate', 'Sprint', 'Status'];
const HEAD = 4;

const val = c => { const v = c.value; if (v == null) return ''; if (typeof v !== 'object' || v instanceof Date) return typeof v === 'string' ? v.trim() : v;
  return v.result ?? v.richText?.map(r => r.text).join('') ?? v.text ?? ''; };

// ---------- read an existing sheet; columns are found by heading, so a moved column is fine ----------
async function readSheet(file) {
  const wb = new ExcelJS.Workbook(); await wb.xlsx.readFile(file);
  const ws = wb.getWorksheet('Backlog');
  if (!ws) die(`${file} has no "Backlog" tab, so it was not made by this skill. Use another file name.`);
  let headRow = 0; const heads = {};
  ws.eachRow((row, n) => { if (!headRow) row.eachCell(c => { if (val(c) === 'ID') headRow = n; }); });
  if (!headRow) die(`no "ID" heading in ${file}`);
  ws.getRow(headRow).eachCell((c, n) => { const h = String(val(c)); if (h) heads[n] = h; });
  const missing = COLS.filter(c => !Object.values(heads).includes(c.h)).map(c => c.h);
  if (missing.length) die(`${file} is missing the column(s) ${missing.join(', ')}. Nothing was changed.`);
  const rows = [];
  ws.eachRow((row, n) => {
    if (n <= headRow) return;
    const r = {}; for (const [c, h] of Object.entries(heads)) r[h] = val(row.getCell(+c));
    r.ID = String(r.ID);
    if (Object.values(r).some(v => v !== '')) rows.push(r);
  });
  return { rows, extra: Object.values(heads).filter(h => !COLS.some(c => c.h === h)), tabs: wb.worksheets.map(w => w.name).filter(n => n !== 'Backlog') };
}

// Excel locks the file on Windows, and leaves a ~$ file beside it everywhere.
function isOpen(file) {
  if (fs.existsSync(path.join(path.dirname(file), '~$' + path.basename(file)))) return true;
  try { fs.closeSync(fs.openSync(file, 'r+')); return false; }
  catch (e) { if (['EBUSY', 'EPERM', 'EACCES'].includes(e.code)) return true; throw e; }
}

const args = process.argv.slice(2), dropTabs = args.includes('--drop-extra-tabs');
const [mode, a, b] = args.filter(x => x !== '--drop-extra-tabs');
if (['read', 'text', 'check'].includes(mode)) {
  if (!a || !fs.existsSync(a)) die(`file not found: ${a}`);
  const s = await readSheet(a);
  if (mode === 'read') console.log(JSON.stringify(s.rows, null, 1));
  if (mode === 'text') {
    const heads = [...COLS.map(c => c.h), ...s.extra];
    const text = [heads.join(' | '), ...s.rows.map(r => heads.map(h => String(r[h] ?? '').replace(/\s+/g, ' ')).join(' | '))].join('\n');
    if (b) { fs.mkdirSync(path.dirname(path.resolve(b)), { recursive: true }); fs.writeFileSync(b, text + '\n'); } else console.log(text);
  }
  if (mode === 'check') {
    const open = isOpen(a);
    console.log(JSON.stringify({ file: path.resolve(a), open, extraTabs: s.tabs, rows: s.rows.length, ok: !open && !s.tabs.length }, null, 1));
    process.exitCode = open || s.tabs.length ? 1 : 0;
  }
} else await build();

async function build() {
  if (mode !== 'build' || !a || !b) die('usage: backlog_sheet.mjs read <xlsx> | text <xlsx> [txt] | check <xlsx> | build <items.json> <xlsx> [--drop-extra-tabs]');
  if (!fs.existsSync(a)) die(`file not found: ${a}`);
  if (!/\.xlsx$/i.test(b)) die('the output file must end in .xlsx');

  // ---------- check the input ----------
  const input = JSON.parse(fs.readFileSync(a, 'utf8').replace(/^\uFEFF/, ''));
  const incoming = input.rows || [];
  const checkTrack = (id, o) => {
    if (o.Priority && !PRIORITY.includes(o.Priority)) die(`${id}: Priority must be one of ${PRIORITY.join(', ')}`);
    if (o.Status && !STATUS.includes(o.Status)) die(`${id}: Status must be one of ${STATUS.join(', ')}`);
    if (o.Estimate != null && o.Estimate !== '' && typeof o.Estimate !== 'number') die(`${id}: Estimate must be a number`);
  };
  const seen = new Set();
  for (const r of incoming) {
    if (!r.ID) die(`a row has no ID: ${JSON.stringify(r)}`);
    if (seen.has(r.ID)) die(`ID ${r.ID} is used twice`);
    seen.add(r.ID);
    const bad = Object.keys(r).filter(k => !COLS.some(c => c.h === k));
    if (bad.length) die(`${r.ID}: unknown column ${bad.join(', ')}`);
    for (const h of ['Epic', 'Feature', 'User story title']) if (!r[h]) die(`${r.ID}: "${h}" is empty`);
    if (r['Subtask title'] && !r['Task title']) die(`${r.ID}: a subtask needs its task title`);
    checkTrack(r.ID, r);
  }
  for (const r of incoming) for (const p of incoming) if (p.ID !== r.ID && r.ID.startsWith(p.ID + '.'))
    die(`${p.ID} has its own row and is also split into ${r.ID}. A row is the smallest piece of work, so leave ${p.ID} out.`);

  // ---------- merge: titles come from the input, tracking values already in the sheet win ----------
  const old = fs.existsSync(b) ? await readSheet(b) : { rows: [], extra: [], tabs: [] };
  if (fs.existsSync(b) && isOpen(b)) die(`cannot write ${b}. It is probably open in Excel: close it and run again.`);
  if (old.tabs.length && !dropTabs) die(`${b} has other tabs (${old.tabs.join(', ')}), which a rebuild deletes. Nothing was changed. Move them to another file, or add --drop-extra-tabs to delete them.`);
  for (const h of old.extra) COLS.push({ h, w: 20 });
  let rows = old.rows.map(r => ({ ...r }));
  const added = [], split = [];
  let cursor = -1;
  for (const r of incoming) {
    let i = rows.findIndex(x => x.ID === r.ID);
    if (i >= 0) {
      for (const h of TITLES) rows[i][h] = r[h] ?? '';
      for (const h of TRACK) if (rows[i][h] === '' && r[h] != null) rows[i][h] = r[h];
      cursor = i; continue;
    }
    const n = { ...r };
    // a row that is now broken down hands its priority and sprint to its parts
    const p = rows.findIndex(x => x.ID && r.ID.startsWith(x.ID + '.') && !seen.has(x.ID));
    let parent = p >= 0 ? rows[p] : split.find(s => r.ID.startsWith(s.ID + '.'));
    if (p >= 0) { split.push(parent); rows.splice(p, 1); }
    if (parent) for (const h of ['Priority', 'Sprint']) if (parent[h] !== '') n[h] = parent[h];
    // place it after the last row of the same task, else the same story, else the story before it in the input
    // when that is in the same feature or epic, else the last row of its feature, else of its epic, else at the end
    const under = pre => rows.findLastIndex(x => x.ID && x.ID.startsWith(pre + '.'));
    const task = /\.T\d+\./.test(r.ID) ? under(r.ID.replace(/\.\d+$/, '')) : -1, story = under(r.ID.split('.T')[0]);
    const storyOf = x => String(x?.ID ?? '').split('.T')[0];
    while (cursor >= 0 && rows[cursor + 1]?.ID && storyOf(rows[cursor + 1]) === storyOf(rows[cursor])) cursor++;
    const same = h => rows.findLastIndex(x => x[h] === r[h]);
    const near = h => cursor >= 0 && rows[cursor][h] === r[h] ? cursor : same(h);
    const inFeature = same('Feature') >= 0 ? near('Feature') : near('Epic');
    const at = p >= 0 ? p : (task >= 0 ? task : story >= 0 ? story : inFeature >= 0 ? inFeature : rows.length - 1) + 1;
    rows.splice(at, 0, n); cursor = at; added.push(r.ID);
  }
  for (const [id, o] of Object.entries(input.set || {})) {
    const r = rows.find(x => x.ID === id); if (!r) die(`"set" names ${id}, which is not in the sheet`);
    const bad = Object.keys(o).filter(k => !COLS.some(c => c.h === k) || k === 'ID'); if (bad.length) die(`"set" ${id}: unknown column ${bad.join(', ')}`);
    checkTrack(id, o); Object.assign(r, o);
  }
  for (const id of input.remove || []) if (!rows.some(x => x.ID === id)) die(`"remove" names ${id}, which is not in the sheet`);
  rows = rows.filter(r => !(input.remove || []).includes(r.ID));
  if (!rows.length) die('there are no rows to write');
  for (const r of rows) if (!r.Status) r.Status = 'To Do';

  // ---------- design ----------
  if (!input.product) die('"product" is empty');
  const T = { main: 'FF334155', rule: 'FF94A3B8', soft: 'FFF1F5F9' };
  const thin = { style: 'thin', color: { argb: 'FFC9CED3' } };
  const box = { top: thin, left: thin, bottom: thin, right: thin };
  const fill = argb => ({ type: 'pattern', pattern: 'solid', fgColor: { argb } });
  const font = (o = {}) => ({ name: 'Arial', size: 10, color: { argb: 'FF333333' }, ...o });
  const letter = n => { let s = ''; for (; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  const L = h => letter(COLS.findIndex(c => c.h === h) + 1);

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Backlog', { properties: { tabColor: { argb: T.main } } });
  COLS.forEach((c, i) => (ws.getColumn(i + 1).width = c.w));
  ws.getRow(1).height = 30;
  Object.assign(ws.getCell(1, 1), { value: `${input.product} Backlog`, font: font({ size: 16, bold: true, color: { argb: T.main } }), alignment: { vertical: 'middle', wrapText: false } });
  for (let i = 1; i <= COLS.length; i++) ws.getCell(2, i).border = { bottom: { style: 'medium', color: { argb: T.rule } } };
  ws.getRow(2).height = 6; ws.getRow(3).height = 8;
  COLS.forEach((c, i) => Object.assign(ws.getCell(HEAD, i + 1), { value: c.h, fill: fill(T.main), border: box,
    font: font({ bold: true, color: { argb: 'FFFFFFFF' } }), alignment: { vertical: 'middle', horizontal: TRACK.includes(c.h) ? 'center' : 'left' } }));
  ws.getRow(HEAD).height = 26;

  const last = HEAD + rows.length;
  rows.forEach((r, i) => {
    const n = HEAD + 1 + i; let lines = 1;
    COLS.forEach((c, j) => {
      const v = r[c.h] ?? '', cell = ws.getCell(n, j + 1);
      cell.value = v === '' ? null : v; cell.border = box;
      cell.font = font(c.h === 'ID' ? { bold: true } : {});
      cell.alignment = { vertical: 'top', wrapText: true, horizontal: TRACK.includes(c.h) ? 'center' : 'left' };
      if (TRACK.includes(c.h)) cell.fill = fill(T.soft);
      lines = Math.max(lines, Math.ceil(String(v).length / (c.w * 0.95)));
    });
    ws.getRow(n).height = Math.min(409, 7 + 13 * lines);
    const list = (h, o) => (ws.getCell(`${L(h)}${n}`).dataValidation = { type: 'list', allowBlank: true, showErrorMessage: true, errorTitle: h, error: `Choose: ${o.join(', ')}`, formulae: [`"${o.join(',')}"`] });
    list('Priority', PRIORITY); list('Status', STATUS);
    ws.getCell(`${L('Estimate')}${n}`).dataValidation = { type: 'decimal', operator: 'greaterThanOrEqual', allowBlank: true, showErrorMessage: true, errorTitle: 'Estimate', error: 'Enter a number', formulae: [0] };
  });
  // Parent titles repeat on every row so filters work; a repeat of the row above is greyed, live, so it stays right after a sort.
  TITLES.slice(0, 4).forEach((h, i) => ws.addConditionalFormatting({ ref: `${L(h)}${HEAD + 1}:${L(h)}${last}`, rules: [{ type: 'expression', priority: 10 + i,
    formulae: [`AND(${L(h)}${HEAD + 1}<>"",${L(h)}${HEAD + 1}=${L(h)}${HEAD})`], style: { font: { color: { argb: 'FF8A8F94' } } } }] }));
  const tone = { Done: ['FFE3F5F1', 'FF0A7466'], Blocked: ['FFFCE9E8', 'FFB4232A'], 'In Progress': ['FFFDF0DC', 'FF9A5200'], 'In Review': ['FFFDF0DC', 'FF9A5200'] };
  ws.addConditionalFormatting({ ref: `${L('Status')}${HEAD + 1}:${L('Status')}${last}`, rules: Object.entries(tone).map(([s, [bg, fg]], i) => ({
    type: 'cellIs', operator: 'equal', formulae: [`"${s}"`], priority: i + 1, style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: bg } }, font: { bold: true, color: { argb: fg } } } })) });
  ws.views = [{ state: 'frozen', xSplit: 1, ySplit: HEAD, showGridLines: false }];
  ws.autoFilter = `A${HEAD}:${letter(COLS.length)}${last}`;
  ws.pageSetup = { paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, printTitlesRow: `${HEAD}:${HEAD}`, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 } };
  ws.headerFooter.oddFooter = `&L${input.product.replace(/&/g, '&&')} Backlog&RPage &P of &N`;

  fs.mkdirSync(path.dirname(path.resolve(b)), { recursive: true });
  try { await wb.xlsx.writeFile(b); }
  catch (e) { die(['EBUSY', 'EPERM', 'EACCES'].includes(e.code) ? `cannot write ${b}. It is probably open in Excel: close it and run again.` : e.message); }
  const uniq = h => new Set(rows.map(r => r[h]).filter(Boolean)).size;
  console.log(JSON.stringify({ file: path.resolve(b), rows: rows.length, epics: uniq('Epic'), features: uniq('Feature'), stories: uniq('User story title'), refreshed: old.rows.length > 0, added,
    splitIntoTasks: split.map(s => ({ ID: s.ID, lostEstimate: s.Estimate, lostStatus: s.Status })),
    inSheetNotInInput: rows.filter(r => r.ID && !seen.has(r.ID)).map(r => r.ID), rowsWithoutID: rows.filter(r => !r.ID).map(r => r['Subtask title'] || r['Task title'] || r['User story title']) }, null, 1));
}
