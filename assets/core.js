/* Core: section registry, progress storage, top bar, language toggle, quiz rendering */
window.HTET = {
  sections: [],
  ORDER: ['cdp', 'hindi', 'english', 'gs', 'math', 'evs'],
  // HTET Level 1 blueprint: 150 Qs. Keys are section ids or gs groups.
  BLUEPRINT: [
    { key: 'cdp', en: 'Child Development & Pedagogy', hi: 'बाल विकास एवं शिक्षाशास्त्र', n: 30 },
    { key: 'hindi', en: 'Hindi', hi: 'हिंदी', n: 15 },
    { key: 'english', en: 'English', hi: 'अंग्रेज़ी', n: 15 },
    { key: 'quant', en: 'Quantitative Aptitude', hi: 'गणितीय अभियोग्यता', n: 10 },
    { key: 'reasoning', en: 'Reasoning', hi: 'तर्कशक्ति', n: 10 },
    { key: 'hgk', en: 'Haryana GK', hi: 'हरियाणा सामान्य ज्ञान', n: 10 },
    { key: 'math', en: 'Mathematics', hi: 'गणित', n: 30 },
    { key: 'evs', en: 'Environmental Studies', hi: 'पर्यावरण अध्ययन', n: 30 },
  ],
  register(s) { this.sections.push(s); },
  ordered() { return this.ORDER.map(id => this.sections.find(s => s.id === id)).filter(Boolean); },
  get(id) { return this.sections.find(s => s.id === id); },
  bucketOf(section, topic) { return section.id === 'gs' ? (topic.group || 'gs') : section.id; },
};

const Store = {
  KEY: 'htet_l1_progress_v1',
  load() { try { return JSON.parse(localStorage.getItem(this.KEY)) || {}; } catch { return {}; } },
  save(d) { localStorage.setItem(this.KEY, JSON.stringify(d)); },
  topic(id) { const d = this.load(); return d.topics?.[id] || { read: false, answers: {}, best: null }; },
  setTopic(id, t) { const d = this.load(); d.topics = d.topics || {}; d.topics[id] = t; this.save(d); },
  pref(k, v) { const d = this.load(); d.prefs = d.prefs || {}; if (v === undefined) return d.prefs[k]; d.prefs[k] = v; this.save(d); },
  mocks() { return this.load().mocks || []; },
  addMock(m) { const d = this.load(); d.mocks = (d.mocks || []).concat(m).slice(-20); this.save(d); },
};

function qhash(q) { let h = 5381; const s = q.q + '|' + q.o.join('|'); for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
// Answers are stored keyed by question-content hash (robust to reordering/edits); in memory they are keyed by index.
function getTopicState(t) {
  const st = Store.topic(t.id), byHash = st.answers || {}, answers = {};
  t.questions.forEach((q, i) => { const v = byHash[qhash(q)]; if (v !== undefined) answers[i] = v; });
  return { ...st, answers };
}
function putTopicState(t, st) {
  const answers = {};
  Object.keys(st.answers || {}).forEach(i => { if (t.questions[i]) answers[qhash(t.questions[i])] = st.answers[i]; });
  Store.setTopic(t.id, { ...st, answers });
}
function topicStats(t) {
  const st = getTopicState(t);
  const ids = Object.keys(st.answers || {});
  const correct = ids.filter(i => t.questions[i] && st.answers[i] === t.questions[i].a).length;
  return { read: !!st.read, attempted: ids.length, correct, total: t.questions.length, best: st.best };
}
function sectionStats(s) {
  let read = 0, attempted = 0, correct = 0, total = 0;
  s.topics.forEach(t => { const x = topicStats(t); read += x.read; attempted += x.attempted; correct += x.correct; total += x.total; });
  return { topics: s.topics.length, read, attempted, correct, total, acc: attempted ? Math.round(correct * 100 / attempted) : null };
}

/* ---------- language & theme ---------- */
function applyLang(l) {
  document.body.classList.remove('lang-en', 'lang-hi', 'lang-both');
  document.body.classList.add('lang-' + l);
  Store.pref('lang', l);
  document.querySelectorAll('.seg button[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
}
function applyTheme(dark) { document.body.classList.toggle('dark', dark); Store.pref('dark', dark); }

/* bilingual inline helpers */
const esc = s => String(s ?? '');
function bi(en, hi) { return hi ? `<span class="en">${esc(en)}</span><span class="hi">${esc(hi)}</span>` : esc(en); }

function renderTopbar(active) {
  const secs = HTET.ordered();
  const bar = document.createElement('header');
  bar.className = 'topbar';
  bar.innerHTML = `
    <a class="logo" href="index.html">HTET <span>L1</span> Prep</a>
    <nav>
      <a href="index.html" class="${active === 'home' ? 'active' : ''}">${bi('Dashboard', 'डैशबोर्ड')}</a>
      ${secs.map(s => `<a href="section.html?s=${s.id}" class="${active === s.id ? 'active' : ''}">${s.icon} ${bi(shortName(s.id), s.hi.split('(')[0].trim())}</a>`).join('')}
      <a href="mock.html" class="${active === 'mock' ? 'active' : ''}">⏱️ ${bi('Mock Test', 'मॉक टेस्ट')}</a>
      <a href="revision.html" class="${active === 'rev' ? 'active' : ''}">📄 ${bi('Revision', 'रिवीज़न')}</a>
    </nav>
    <div class="seg" title="Language / भाषा">
      <button data-lang="en">EN</button><button data-lang="both">EN+हि</button><button data-lang="hi">हि</button>
    </div>
    <button class="iconbtn" id="themeBtn" title="Dark mode">🌓</button>`;
  document.body.prepend(bar);
  bar.querySelectorAll('.seg button').forEach(b => b.onclick = () => applyLang(b.dataset.lang));
  bar.querySelector('#themeBtn').onclick = () => applyTheme(!document.body.classList.contains('dark'));
  applyLang(Store.pref('lang') || 'both');
  applyTheme(!!Store.pref('dark'));
}
function shortName(id) {
  return { cdp: 'CDP', hindi: 'Hindi', english: 'English', gs: 'Gen. Studies', math: 'Maths', evs: 'EVS' }[id] || id;
}

/* ---------- question rendering (shared) ---------- */
const LETTERS = ['(1)', '(2)', '(3)', '(4)'];
function questionHTML(q, num) {
  return `
    <div class="qt"><span class="qn">Q${num}.</span>${bi(q.q, q.qh)}</div>
    <div class="opts">
      ${q.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${LETTERS[i]}</span><span>${bi(o, q.oh && q.oh[i] !== o ? q.oh[i] : '')}</span></button>`).join('')}
    </div>`;
}
function explainHTML(q, chosen) {
  const ok = chosen === q.a;
  return `<div class="explain">
    <b class="${ok ? 'ok' : 'bad'}">${ok ? '✓ ' + bi('Correct!', 'सही!') : '✗ ' + bi('Incorrect.', 'गलत।') + ` ${bi('Answer', 'उत्तर')}: ${LETTERS[q.a]}`}</b>
    <div>${bi(q.e, q.eh)}</div></div>`;
}
function markOptions(el, q, chosen) {
  el.querySelectorAll('.opt').forEach(b => {
    const i = +b.dataset.i;
    b.disabled = true;
    if (i === q.a) b.classList.add('right');
    else if (i === chosen) b.classList.add('wrong');
  });
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function fmtTime(sec) { const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); }
function qs(k) { return new URLSearchParams(location.search).get(k); }
function footer() { const f = document.createElement('footer'); f.innerHTML = 'HTET Level 1 (PRT) self-study kit · progress is saved in this browser only · always cross-check with the latest official BSEH notification'; document.body.append(f); }
