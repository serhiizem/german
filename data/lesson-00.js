/* Урок 0 · по книге: вводно-фонетический курс (уроки I–X), сжато. */
COURSE.lesson({
  id: 'L00',
  num: 0,
  title: 'Произношение и чтение — повторение',
  intro: 'Все правила чтения на одной странице: долгота гласных, умлауты, дифтонги, ich-/ach-Laut, оглушение, ударение. Слушай каждый пример 🔊 и повторяй вслух.',

  grammar: `
<h3 class="sub">1. Долгие и краткие гласные</h3>
<p>Долгота меняет смысл: <i>Staat</i> (государство) — <i>Stadt</i> (город). Русскому уху это непривычно, поэтому тренируй именно пары.</p>
<table class="rule small">
  <thead><tr><th>Гласная долгая, если…</th><th>Примеры</th></tr></thead>
  <tbody>
    <tr><td>удвоена: aa, ee, oo</td><td>Staat, Meer, Boot</td></tr>
    <tr><td>за ней немое <b>h</b></td><td>fahren, sehr, Uhr, ihn</td></tr>
    <tr><td><b>ie</b> = долгое [i:]</td><td>Liebe, viel, sie</td></tr>
    <tr><td>в открытом слоге или перед одной согласной</td><td>Name, Tag, gut, Ofen</td></tr>
  </tbody>
</table>
<table class="rule small">
  <thead><tr><th>Гласная краткая, если…</th><th>Примеры</th></tr></thead>
  <tbody>
    <tr><td>за ней две и более согласных (в т. ч. удвоенная)</td><td>Stadt, Mutter, Bett, kommen, Wasser</td></tr>
    <tr><td>перед ck, tz, ng, sch (обычно)</td><td>Ecke, Katze, lang, Tisch</td></tr>
  </tbody>
</table>
<p class="cmp">Краткие гласные звучат резко и «открыто», долгие — напряжённо и протяжно. Ударение почти всегда на долгой или на первой гласной корня.</p>

<h3 class="sub">2. Умлауты и дифтонги</h3>
<table class="rule small">
  <thead><tr><th>Буквы</th><th>Звук</th><th>Как произносить</th><th>Примеры</th></tr></thead>
  <tbody>
    <tr><th>ä</th><td>[ɛ] / [ɛ:]</td><td>как «э» в «этот»</td><td>Männer, Käse</td></tr>
    <tr><th>ö</th><td>[œ] / [ø:]</td><td>губы как для «о», язык как для «э»</td><td>können, schön</td></tr>
    <tr><th>ü</th><td>[ʏ] / [y:]</td><td>губы как для «у», язык как для «и»</td><td>Mütter, müde, Tür</td></tr>
    <tr><th>ei, ai</th><td>[ae]</td><td>«ай»</td><td>mein, Mai, Ei</td></tr>
    <tr><th>ie</th><td>[i:]</td><td>долгое «и» (не дифтонг!)</td><td>Bier, Brief</td></tr>
    <tr><th>eu, äu</th><td>[ɔø]</td><td>«ой»</td><td>heute, Häuser, Euro</td></tr>
    <tr><th>au</th><td>[ao]</td><td>«ау»</td><td>Haus, Frau</td></tr>
  </tbody>
</table>
<div class="tip warn"><p><b>ei ↔ ie</b> — классическая ошибка: читай по второй букве. <i>Wein</i> [вайн] — вино, <i>Wien</i> [ви:н] — Вена.</p></div>

<h3 class="sub">3. Согласные</h3>
<table class="rule small">
  <thead><tr><th>Буквы</th><th>Звук</th><th>Примеры</th></tr></thead>
  <tbody>
    <tr><th>s перед гласной</th><td>[z] звонкое «з»</td><td>Sonne, sehen, lesen</td></tr>
    <tr><th>s в конце, ss, ß</th><td>[s]</td><td>Haus, Wasser, Straße</td></tr>
    <tr><th>sch</th><td>[ʃ] «ш»</td><td>Schule, Tisch</td></tr>
    <tr><th>sp-, st- в начале корня</th><td>[ʃp], [ʃt]</td><td>Sport, Stadt, verstehen</td></tr>
    <tr><th>ch после e, i, ä, ö, ü, ei, eu, согласных</th><td>[ç] ich-Laut (мягкое «хь»)</td><td>ich, Milch, Bücher, leicht</td></tr>
    <tr><th>ch после a, o, u, au</th><td>[x] ach-Laut (твёрдое «х»)</td><td>Bach, Buch, auch</td></tr>
    <tr><th>-ig в конце</th><td>[ɪç]</td><td>richtig, König, zwanzig</td></tr>
    <tr><th>chs</th><td>[ks]</td><td>sechs, wachsen</td></tr>
    <tr><th>z, tz</th><td>[ts] «ц»</td><td>Zeit, Katze</td></tr>
    <tr><th>v</th><td>[f] (в заимств. [v])</td><td>Vater, viel · Vase, Klavier</td></tr>
    <tr><th>w</th><td>[v]</td><td>Wasser, wo</td></tr>
    <tr><th>j</th><td>[j] «й»</td><td>ja, Jahr</td></tr>
    <tr><th>h в начале слога</th><td>[h] выдох (не «х»!)</td><td>Haus, haben</td></tr>
    <tr><th>pf</th><td>[pf]</td><td>Apfel, Kopf</td></tr>
    <tr><th>qu</th><td>[kv]</td><td>Quelle, bequem</td></tr>
  </tbody>
</table>

<h3 class="sub">4. r, -er и оглушение</h3>
<p><b>r</b> в начале слога — картавое (увулярное) [ʁ]: <i>rot, Reise</i>. После долгой гласной и в окончании <b>-er</b> r почти исчезает
  и превращается в краткое «а»: <i>Uhr</i> [у:а], <i>Lehrer</i> [ле:ра], <i>besser</i> [бэса].</p>
<p><b>Оглушение в конце</b> (как в русском «дуб» → [дуп]): <i>Tag</i> [та:к], <i>Hund</i> [хунт], <i>gelb</i> [гэлп]. При изменении формы звонкость возвращается: <i>Tage</i> [та:гэ].</p>
<p><b>Твёрдый приступ</b> (Knacklaut): слово на гласную начинается с лёгкой «смычки», без слияния с предыдущим: <i>die | Uhr, ver|antworten</i>.</p>

<h3 class="sub">5. Ударение и интонация</h3>
<p>Ударение — на первом слоге корня: <i><u>Va</u>ter, <u>ar</u>beiten</i>. Неотделяемые приставки (be-, ge-, er-, ver-, zer-, ent-, emp-) безударны:
  <i>be<u>su</u>chen, ver<u>ste</u>hen</i>; отделяемые — ударны: <i><u>auf</u>stehen, <u>an</u>rufen</i>. Заимствования — часто на конце: <i>Stu<u>dent</u>, Uni<u>ver</u>sität, Res<u>tau</u>rant</i>.</p>
<p>В сложных словах главный акцент на первой части: <i><u>Bahn</u>hof, <u>Wör</u>terbuch</i>.</p>
<p><b>Интонация</b>: в утвердительном предложении и вопросе с вопросительным словом голос в конце падает; в общем вопросе (без вопр. слова) — поднимается: <i>Kommst du ↗?</i> <i>Wann kommst du ↘?</i></p>
`,

  words: [
    { group: 'Долгий — краткий (пары)', items: [
      ['der Staat — die Stadt', 'государство — город', 'Berlin ist eine Stadt.', ''],
      ['den — denn', 'артикль Akk. — потому что', 'Ich bleibe, denn es regnet.', ''],
      ['die Miete — die Mitte', 'квартплата — середина', 'Die Miete ist hoch.', ''],
      ['der Ofen — offen', 'печь — открытый', 'Das Fenster ist offen.', ''],
      ['bieten — bitten', 'предлагать — просить', 'Darf ich dich um etwas bitten?', ''],
      ['der Sohn — die Sonne', 'сын — солнце', 'Die Sonne scheint.', ''],
      ['die Hüte — die Hütte', 'шляпы — хижина', 'Die Hütte steht im Wald.', ''],
    ]},
    { group: 'Умлауты и дифтонги', items: [
      ['schön', 'красивый', 'Das Wetter ist schön.', ''],
      ['müde', 'усталый', 'Ich bin sehr müde.', ''],
      ['die Tür, die Türen', 'дверь', 'Mach bitte die Tür zu!', ''],
      ['der Käse', 'сыр', 'Ich esse gern Käse.', ''],
      ['der Wein — Wien', 'вино — Вена', 'In Wien trinkt man Wein.', ''],
      ['heute', 'сегодня', 'Heute ist Montag.', ''],
      ['die Häuser', 'дома', 'Die Häuser sind alt.', ''],
      ['der Brief, die Briefe', 'письмо', 'Ich schreibe einen Brief.', ''],
    ]},
    { group: 'Согласные', items: [
      ['ich — ach — auch', 'я — ах — тоже', 'Ich komme auch.', ''],
      ['richtig', 'правильно', 'Das ist richtig.', ''],
      ['die Milch', 'молоко', 'Ich trinke Milch.', ''],
      ['das Buch, die Bücher', 'книга', 'Die Bücher sind neu.', ''],
      ['sechs', 'шесть', 'Es ist sechs Uhr.', ''],
      ['die Straße, die Straßen', 'улица', 'Ich wohne in dieser Straße.', ''],
      ['der Sport', 'спорт', 'Ich mache gern Sport.', ''],
      ['die Zeit', 'время', 'Ich habe keine Zeit.', ''],
      ['der Vater — die Vase', 'отец — ваза', 'Mein Vater kauft eine Vase.', ''],
      ['der Apfel, die Äpfel', 'яблоко', 'Der Apfel ist rot.', ''],
      ['der Lehrer', 'учитель (-er → «а»)', 'Der Lehrer ist neu.', ''],
      ['der Tag — die Tage', 'день — дни (оглушение)', 'Guten Tag!', ''],
    ]},
    { group: 'Ударение', items: [
      ['besuchen', 'посещать (be- безударна)', 'Ich besuche meine Oma.', ''],
      ['aufstehen', 'вставать (auf- ударна)', 'Ich stehe um sieben auf.', ''],
      ['der Student', 'студент (ударение на конце)', 'Er ist Student.', ''],
      ['die Universität', 'университет', 'Die Universität ist groß.', ''],
      ['der Bahnhof', 'вокзал (Bahn-)', 'Wo ist der Bahnhof?', ''],
      ['das Restaurant', 'ресторан', 'Das Restaurant ist teuer.', ''],
    ]},
  ],

  sets: [
    { id: 'len', type: 'choice', opts: ['долгая', 'краткая'], title: 'Ударная гласная: долгая или краткая?',
      items: [
        { q: 'Staat ___', a: 'долгая' }, { q: 'Stadt ___', a: 'краткая' }, { q: 'fahren ___', a: 'долгая' },
        { q: 'Mutter ___', a: 'краткая' }, { q: 'Liebe ___', a: 'долгая' }, { q: 'Bett ___', a: 'краткая' },
        { q: 'Name ___', a: 'долгая' }, { q: 'Tisch ___', a: 'краткая' }, { q: 'Uhr ___', a: 'долгая' },
        { q: 'kommen ___', a: 'краткая' }, { q: 'Boot ___', a: 'долгая' }, { q: 'Katze ___', a: 'краткая' },
      ] },
    { id: 'dip', type: 'choice', title: 'Как читается?',
      items: [
        { q: 'Wein → [___]', opts: ['вайн', 'ви:н', 'вэн'], a: 'вайн' },
        { q: 'Wien → [___]', opts: ['вайн', 'ви:н', 'вин'], a: 'ви:н' },
        { q: 'heute → [___]', opts: ['хойтэ', 'хеутэ', 'хаутэ'], a: 'хойтэ' },
        { q: 'Haus → [___]', opts: ['хаус', 'хоус', 'хауз'], a: 'хаус' },
        { q: 'Sonne → [___]', opts: ['зонэ', 'сонэ', 'шонэ'], a: 'зонэ' },
        { q: 'Stadt → [___]', opts: ['штат', 'стат', 'штадт'], a: 'штат' },
        { q: 'Vater → [___]', opts: ['фа:та', 'ва:тэр', 'фатэр'], a: 'фа:та' },
        { q: 'Zeit → [___]', opts: ['цайт', 'зайт', 'цейт'], a: 'цайт' },
        { q: 'Tag → [___]', opts: ['та:к', 'таг', 'тах'], a: 'та:к' },
        { q: 'sechs → [___]', opts: ['зэкс', 'зэхс', 'сэшс'], a: 'зэкс' },
      ] },
    { id: 'ch', type: 'choice', opts: ['ich-Laut [ç]', 'ach-Laut [x]', '[k]'], title: 'ch: мягкое, твёрдое или [k]?',
      items: [
        { q: 'ich → ___', a: 'ich-Laut [ç]' }, { q: 'Buch → ___', a: 'ach-Laut [x]' }, { q: 'Bücher → ___', a: 'ich-Laut [ç]' },
        { q: 'Nacht → ___', a: 'ach-Laut [x]' }, { q: 'Milch → ___', a: 'ich-Laut [ç]' }, { q: 'auch → ___', a: 'ach-Laut [x]' },
        { q: 'sechs → ___', a: '[k]' }, { q: 'richtig → ___', a: 'ich-Laut [ç]' }, { q: 'Woche → ___', a: 'ach-Laut [x]' },
        { q: 'leicht → ___', a: 'ich-Laut [ç]' },
      ] },
    { id: 'acc', type: 'choice', title: 'Где ударение?', help: 'Знак ´ стоит над ударной гласной.',
      items: [
        { q: 'besuchen: ___', opts: ['bé-suchen', 'be-sú-chen', 'besu-chén'], a: 'be-sú-chen' },
        { q: 'aufstehen: ___', opts: ['áuf-stehen', 'auf-sté-hen', 'aufste-hén'], a: 'áuf-stehen' },
        { q: 'Student: ___', opts: ['Stú-dent', 'Stu-dént'], a: 'Stu-dént' },
        { q: 'verstehen: ___', opts: ['vér-stehen', 'ver-sté-hen'], a: 'ver-sté-hen' },
        { q: 'Bahnhof: ___', opts: ['Báhn-hof', 'Bahn-hóf'], a: 'Báhn-hof' },
        { q: 'anrufen: ___', opts: ['án-rufen', 'an-rú-fen'], a: 'án-rufen' },
        { q: 'Universität: ___', opts: ['Ú-niversität', 'Uni-vér-sität', 'Universi-tä́t'], a: 'Universi-tä́t' },
        { q: 'arbeiten: ___', opts: ['ár-beiten', 'ar-béi-ten'], a: 'ár-beiten' },
      ] },
  ],

  sentences: [
    ['Добрый день! Как дела?', 'Guten Tag! Wie geht es Ihnen?'],
    ['Спасибо, хорошо. А у тебя?', 'Danke, gut. Und dir?'],
    ['Меня зовут Игорь.', 'Ich heiße Igor.'],
    ['Повторите, пожалуйста.', 'Wiederholen Sie bitte.'],
    ['Я не понимаю.', 'Ich verstehe das nicht.'],
    ['Как пишется это слово?', 'Wie schreibt man das Wort?'],
    ['Можно говорить медленнее?', 'Können Sie bitte langsamer sprechen?'],
    ['Сегодня прекрасная погода.', 'Heute ist das Wetter schön.'],
    ['Шесть кошек сидят на крыше.', 'Sechs Katzen sitzen auf dem Dach.'],
    ['В Вене пьют вино.', 'In Wien trinkt man Wein.'],
    ['Я устал и хочу спать.', 'Ich bin müde und will schlafen.'],
    ['До свидания, до завтра!', 'Auf Wiedersehen, bis morgen!'],
  ],
});
