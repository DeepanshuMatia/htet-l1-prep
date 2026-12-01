// Usage: node tools/validate.js data/cdp.js [data/other.js ...]
const path = require('path');
const files = process.argv.slice(2);
let errors = 0;
const fail = (m) => { console.error('  ✗ ' + m); errors++; };

global.window = global;
global.HTET = { sections: [], register(s) { this.sections.push(s); } };

for (const f of files) {
  const before = HTET.sections.length;
  try { require(path.resolve(f)); } catch (e) { fail(`${f}: JS error: ${e.message}`); continue; }
  const added = HTET.sections.slice(before);
  if (added.length !== 1) { fail(`${f}: must call HTET.register exactly once`); continue; }
  const s = added[0];
  console.log(`${f} → section "${s.id}"`);
  for (const k of ['id', 'en', 'hi', 'icon', 'marks', 'topics', 'revision']) if (s[k] === undefined) fail(`section missing "${k}"`);
  const ids = new Set();
  let qCount = 0;
  const groups = {};
  (s.topics || []).forEach((t, ti) => {
    const where = `topic[${ti}] ${t.id}`;
    for (const k of ['id', 'en', 'hi', 'priority', 'html', 'questions']) if (t[k] === undefined) fail(`${where} missing "${k}"`);
    if (ids.has(t.id)) fail(`${where} duplicate id`); ids.add(t.id);
    if (!['high', 'medium', 'low'].includes(t.priority)) fail(`${where} bad priority`);
    if (typeof t.html === 'string' && t.html.length < 400) fail(`${where} html too short (${t.html.length})`);
    const g = t.group || s.id; groups[g] = (groups[g] || 0) + (t.questions || []).length;
    (t.questions || []).forEach((q, qi) => {
      const w = `${where} q${qi + 1}`;
      if (typeof q.q !== 'string' || !q.q.trim()) fail(`${w} missing q`);
      if (!Array.isArray(q.o) || q.o.length !== 4) fail(`${w} needs exactly 4 options in "o"`);
      if (q.oh && (!Array.isArray(q.oh) || q.oh.length !== 4)) fail(`${w} "oh" must have 4 options`);
      if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) fail(`${w} answer "a" must be 0-3`);
      if (typeof q.e !== 'string' || !q.e.trim()) fail(`${w} missing explanation "e"`);
      if (Array.isArray(q.o) && new Set(q.o).size !== q.o.length) fail(`${w} duplicate options`);
      qCount++;
    });
  });
  const dist = [0, 0, 0, 0];
  s.topics.forEach(t => t.questions.forEach(q => dist[q.a]++));
  console.log(`  topics: ${s.topics.length}, questions: ${qCount}, per mock-group: ${JSON.stringify(groups)}, answer distribution A/B/C/D: ${dist.join('/')}`);
}
if (errors) { console.error(`\n${errors} error(s)`); process.exit(1); }
console.log('\nOK');
