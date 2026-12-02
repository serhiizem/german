/*
 * Shared core for every page: the data registry, speech, and turning data into cards.
 *
 * Data files call COURSE.lesson({...}) and COURSE.reference({...}).
 * Two kinds of card sources:
 *   lessons  (L00…L23) — words and sentences, filtered further by kind (w / s);
 *   sections — the "Управление и формы" track (r-auf, preps, …) and the irregular verbs
 *   page (v-ei, v-m, …), both derived from data/reference.js.
 */
window.COURSE = (() => {
  const lessons = [];
  const ref = { rektion: [], strong: [], preps: [], adj: [] };
  const curriculum = [];

  const KINDS = [['w', 'Слова'], ['s', 'Предложения']];
  const KIND_NAMES = { w: 'Слова', s: 'Предложения', r: 'Управление', a: 'С предлогом', p: 'Предлог', v: 'Неправильный глагол' };
  const SECTIONS = [
    ['r-dat', 'Глаголы + Dativ', 'helfen, gefallen, gehören, danken… — «кому?», где по-русски часто «кого?»'],
    ['r-two', 'Два дополнения', 'jdm etwas geben: Dativ (кому) + Akkusativ (что); kosten, nennen + A + A'],
    ['r-auf', 'Глаголы с auf', 'warten auf, sich freuen auf, verzichten auf… — почти всегда + A'],
    ['r-an', 'Глаголы с an', 'denken an + A, teilnehmen an + D — падеж зависит от глагола'],
    ['r-ueber', 'Глаголы с über', 'sprechen über, sich ärgern über… — всегда + A'],
    ['r-von', 'Глаголы с von / aus', 'träumen von, abhängen von, bestehen aus — всегда + D'],
    ['r-mit', 'Глаголы с mit / bei', 'anfangen mit, telefonieren mit, helfen bei — всегда + D'],
    ['r-fuer', 'Глаголы с für / um', 'sich interessieren für, sich kümmern um, bitten um — всегда + A'],
    ['r-nach', 'Глаголы с nach / vor / zu / in', 'fragen nach, warnen vor, gratulieren zu, sich verlieben in'],
    ['a-adj', 'Прилагательные с предлогами', 'stolz auf, zufrieden mit, begeistert von…'],
    ['a-noun', 'Существительные с предлогами', 'die Angst vor, die Lust auf, der Grund für…'],
    ['preps', 'Предлоги и падежи', 'только Akk, только Dat, двойные (wo?/wohin?), Genitiv'],
  ];
  /* separate page verbs.html: strong and irregular verbs by vowel pattern */
  const VERB_SECTIONS = [
    ['v-m', 'Модальные глаголы', 'können, müssen, dürfen, wollen, sollen, mögen — в Präsens ich = er: ich kann, er kann'],
    ['v-x', 'Неправильные и смешанные', 'sein, haben, werden, wissen, gehen, stehen, bringen – brachte – gebracht…'],
    ['v-e', 'e – a – o / e – a – e', 'sprechen – sprach – gesprochen, lesen – las – gelesen; в Präsens e → i / ie'],
    ['v-a', 'a – u / ie – a (Partizip как инфинитив)', 'fahren – fuhr – gefahren, schlafen – schlief – geschlafen, rufen – rief – gerufen; в Präsens a → ä'],
    ['v-ei', 'ei – ie – ie / ei – i – i', 'bleiben – blieb – geblieben, schneiden – schnitt – geschnitten'],
    ['v-ie', 'ie (e, ü) – o – o', 'fliegen – flog – geflogen, heben – hob – gehoben, lügen – log – gelogen'],
    ['v-i', 'i – a – u / i – a – o', 'finden – fand – gefunden, beginnen – begann – begonnen'],
  ];

  /* "+ D zu + D" → "Dativ zu Dativ", so the case is heard, not just seen */
  const spokenGov = (g) => (g || '')
    .replace(/\([^)]*[а-яё][^)]*\)/gi, '')
    .replace(/\+\s*N\b/g, 'Nominativ')
    .replace(/\+\s*D\b/g, 'Dativ').replace(/\+\s*A\b/g, 'Akkusativ').replace(/\+\s*G\b/g, 'Genitiv')
    .replace(/\s*\/\s*/g, ' oder ');

  const isNoun = (s) => /^(der|die|das) /.test(s);

  /* the governing preposition = the last word followed by "+" ("bei + D über + A" → über) */
  const govPrep = (gov) => {
    const m = [...(gov || '').matchAll(/([a-zäöü]+)\s*\+/g)];
    return m.length ? m[m.length - 1][1] : null;
  };
  const PREP_SEC = {
    auf: 'r-auf', an: 'r-an', über: 'r-ueber', von: 'r-von', aus: 'r-von', mit: 'r-mit', bei: 'r-mit',
    für: 'r-fuer', um: 'r-fuer', gegen: 'r-fuer', nach: 'r-nach', vor: 'r-nach', zu: 'r-nach', in: 'r-nach', unter: 'r-nach', als: 'r-nach',
  };
  const rektionSec = (gov) => {
    const p = govPrep(gov);
    if (p) return PREP_SEC[p] || 'r-nach';
    return /^\+ D$/.test(gov.trim()) ? 'r-dat' : 'r-two';
  };

  function card(o) {
    o.id = o.k + '|' + o.de + '|' + (o.gov || o.forms || '');
    o.full = o.gov ? `${o.de} ${o.gov}` : o.forms ? `${o.de} — ${o.forms}` : o.de;
    o.cueDe = { r: 'управление?', p: 'падеж?', v: 'er … · Präteritum · Perfekt?', a: 'предлог и падеж?' }[o.k] || '';
    o.cueRu = o.k === 'w' && isNoun(o.de) ? 'с артиклем и мн. числом' : o.k === 'r' ? 'глагол + управление' : '';
    o.sayDe = o.k === 'r' || o.k === 'p' || o.k === 'a'
      ? `${o.de}. ${spokenGov(o.gov)}.`
      : o.k === 'v' ? `${o.de}, ${o.forms.replace(/·/g, ',')}.` : o.de;
    return o;
  }

  function lessonCards(L) {
    const out = [];
    for (const g of L.words || []) {
      for (const [de, ru, ex, exRu] of g.items) out.push(card({ k: 'w', de, ru, ex, exRu, srcs: [L.id], group: g.group }));
    }
    for (const [ru, de] of L.sentences || []) out.push(card({ k: 's', de, ru, srcs: [L.id] }));
    return out;
  }

  function refCards() {
    const out = [];
    for (const [de, gov, ru, ex, exRu, lvl] of ref.rektion)
      out.push(card({ k: 'r', de, gov, ru, ex, exRu, lvl, prep: govPrep(gov), srcs: [rektionSec(gov)] }));
    for (const [de, gov, ru, ex, exRu, lvl] of ref.adj)
      out.push(card({ k: 'a', de, gov, ru, ex, exRu, lvl, prep: govPrep(gov), srcs: [isNoun(de) ? 'a-noun' : 'a-adj'] }));
    for (const [de, gov, ru, ex, exRu, lvl] of ref.preps)
      out.push(card({ k: 'p', de, gov, ru, ex, exRu, lvl, prep: de, srcs: ['preps'] }));
    for (const [de, p3, prt, perf, ru, lvl, grp] of ref.strong)
      out.push(card({ k: 'v', de, p3, prt, perf, forms: `${p3} · ${prt} · ${perf}`, ru, lvl, srcs: ['v-' + (grp || 'x')] }));
    return out;
  }

  let all = null;
  function allCards() {
    if (!all) all = [...lessons.flatMap(lessonCards), ...refCards()];
    return all;
  }

  return {
    KINDS, KIND_NAMES, SECTIONS, VERB_SECTIONS, spokenGov, govPrep,
    sectionInfo(id) { return [...SECTIONS, ...VERB_SECTIONS].find((s) => s[0] === id); },
    lessons, ref, curriculum,
    lesson(L) { lessons.push(L); all = null; },
    reference(r) { for (const k of Object.keys(ref)) if (r[k]) ref[k].push(...r[k]); all = null; },
    plan(list) { curriculum.push(...list); },
    /* load data/lesson-NN.js for every planned lesson */
    loadAll(base = '') {
      const files = curriculum.map((c) => `${base}data/lesson-${String(c.n).padStart(2, '0')}.js`);
      return Promise.all(files.map((src) => new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = s.onerror = resolve;
        document.head.append(s);
      }))).then(() => lessons.sort((a, b) => a.num - b.num));
    },
    lessonSources() { return lessons.map((L) => [L.id, String(L.num)]); },
    /* lesson cards of the chosen kinds + all cards of the chosen sections; no duplicates */
    cards(sources, kinds) {
      const seen = new Set();
      return allCards().filter((c) => {
        const lessonCard = c.k === 'w' || c.k === 's';
        if (!c.srcs.some((s) => sources.has(s)) || (lessonCard && !kinds.has(c.k)) || seen.has(c.id)) return false;
        seen.add(c.id);
        return true;
      });
    },
    section(id) { return allCards().filter((c) => c.srcs.includes(id)); },
  };
})();

/* ---------- speech: German and Russian voices of the browser ---------- */
window.Speech = (() => {
  const ok = 'speechSynthesis' in window;
  let voices = [];
  const load = () => { voices = speechSynthesis.getVoices(); };
  if (ok) {
    load();
    speechSynthesis.addEventListener('voiceschanged', load);
  }
  const norm = (l) => l.replace('_', '-').toLowerCase();
  const GOOD = /google|natural|online|enhanced|premium|neural/i;

  function pick(lang) {
    const want = norm(lang);
    const same = voices.filter((v) => norm(v.lang).startsWith(want.slice(0, 2)));
    const exact = same.filter((v) => norm(v.lang) === want);
    const pool = exact.length ? exact : same;
    const pref = localStorage.getItem('de-course:voice:' + want.slice(0, 2));
    return pool.find((v) => v.name === pref) || pool.find((v) => GOOD.test(v.name)) || pool[0] || null;
  }

  const clean = (t) => String(t)
    .replace(/<[^>]+>/g, '')
    .replace(/\((Pl|Sg)\.\)/g, '')
    .replace(/\p{Extended_Pictographic}|️|‍/gu, '')
    .replace(/[·—↔→]/g, ',')
    .replace(/_+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  /* Resolves when the utterance ends (or fails). A timer guards against browsers
     that never fire 'end', so a hands-free loop can never hang. */
  function speak(text, lang = 'de-DE', rate = 0.9) {
    return new Promise((resolve) => {
      if (!ok || !text) return resolve();
      const u = new SpeechSynthesisUtterance(clean(text));
      u.lang = lang;
      u.rate = rate;
      const v = pick(lang);
      if (v) u.voice = v;
      let done = false;
      const fin = () => { if (!done) { done = true; clearTimeout(t); resolve(); } };
      const t = setTimeout(fin, 2500 + (clean(text).length * 110) / rate);
      u.onend = fin;
      u.onerror = fin;
      speechSynthesis.speak(u);
    });
  }

  return {
    ok,
    speak,
    cancel() { if (ok) speechSynthesis.cancel(); },
    has(lang) { return !!pick(lang); },
    voices(lang) { return voices.filter((v) => norm(v.lang).startsWith(lang)); },
    setVoice(lang, name) { localStorage.setItem('de-course:voice:' + lang, name); },
  };
})();
