/* Урок 7 · по книге: урок VIII (Im Warenhaus). */
COURSE.lesson({
  id: 'L07',
  num: 7,
  title: 'Родительный падеж, склонение прилагательных',
  intro: 'Genitiv, три типа склонения прилагательных — главная «боль» немецкой грамматики, разложенная на простую систему. welcher? и was für ein? Суффиксы -ern, -ig. Тема: покупки и одежда.',

  grammar: `
<h3 class="sub">1. Genitiv</h3>
<p>Принадлежность: «чей?» — <i>das Auto <b>des</b> Vater<b>s</b></i> (машина отца). Определение стоит <b>после</b> существительного, как в русском.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody><tr><th>Gen</th><td><b>des</b> Mann<b>es</b> / eines Vater<b>s</b></td><td><b>der</b> Frau / einer Frau</td><td><b>des</b> Kind<b>es</b> / eines Auto<b>s</b></td><td><b>der</b> Kinder</td></tr></tbody>
</table>
<p>М. и ср. р. получают <b>-s</b> (многосложные) или <b>-es</b> (односложные, на -s, -ß, -z, -sch): <i>des Vaters, des Hauses, des Tages</i>.
  n-склонение: <i>des Studenten, des Kollegen</i>. Имена: <i>Annas Bruder, Peters Auto</i> (без апострофа!).</p>
<p class="cmp">В разговоре Genitiv часто заменяют на <b>von + Dativ</b>: <i>das Auto von meinem Vater</i>. Но в письменной речи и после предлогов wegen, trotz, während (урок 8) Genitiv обязателен.</p>

<h3 class="sub">2. Склонение прилагательных: система</h3>
<p>Прилагательное <b>перед существительным</b> склоняется, после sein — нет: <i>Der Mantel ist <b>neu</b></i>, но <i>der neu<b>e</b> Mantel</i>.
  Главный принцип: <b>род и падеж должны быть видны один раз</b>. Если их показывает артикль — у прилагательного «слабое» окончание (-e/-en). Если артикля нет или он «молчит» — прилагательное само берёт «сильное» окончание артикля.</p>

<p><b>Тип 1 — после der/die/das</b> (а также dieser, jeder, welcher, alle): только <b>-e</b> или <b>-en</b>.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody>
    <tr><th>Nom</th><td>der neu<b>e</b> Mantel</td><td>die neu<b>e</b> Jacke</td><td>das neu<b>e</b> Hemd</td><td>die neu<b>en</b> Schuhe</td></tr>
    <tr><th>Akk</th><td>den neu<b>en</b> Mantel</td><td>die neu<b>e</b> Jacke</td><td>das neu<b>e</b> Hemd</td><td>die neu<b>en</b> Schuhe</td></tr>
    <tr><th>Dat</th><td>dem neu<b>en</b> Mantel</td><td>der neu<b>en</b> Jacke</td><td>dem neu<b>en</b> Hemd</td><td>den neu<b>en</b> Schuhen</td></tr>
    <tr><th>Gen</th><td>des neu<b>en</b> Mantels</td><td>der neu<b>en</b> Jacke</td><td>des neu<b>en</b> Hemdes</td><td>der neu<b>en</b> Schuhe</td></tr>
  </tbody>
</table>
<p class="cmp">Запомни «пять -e»: Nom всех трёх родов ед. ч. + Akk ж. и ср. р. Всё остальное — <b>-en</b>.</p>

<p><b>Тип 2 — после ein/kein/mein…</b>: как тип 1, но там, где <i>ein</i> без окончания (Nom м. р., Nom/Akk ср. р.), прилагательное показывает род само: <b>-er</b>, <b>-es</b>.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч. (kein/mein)</th></tr></thead>
  <tbody>
    <tr><th>Nom</th><td>ein neu<b>er</b> Mantel</td><td>eine neu<b>e</b> Jacke</td><td>ein neu<b>es</b> Hemd</td><td>keine neu<b>en</b> Schuhe</td></tr>
    <tr><th>Akk</th><td>einen neu<b>en</b> Mantel</td><td>eine neu<b>e</b> Jacke</td><td>ein neu<b>es</b> Hemd</td><td>keine neu<b>en</b> Schuhe</td></tr>
    <tr><th>Dat</th><td>einem neu<b>en</b> Mantel</td><td>einer neu<b>en</b> Jacke</td><td>einem neu<b>en</b> Hemd</td><td>keinen neu<b>en</b> Schuhen</td></tr>
  </tbody>
</table>

<p><b>Тип 3 — без артикля</b>: прилагательное берёт окончание определённого артикля (кроме Gen м./ср. р.: -en).</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody>
    <tr><th>Nom</th><td>heiß<b>er</b> Kaffee</td><td>frisch<b>e</b> Milch</td><td>kalt<b>es</b> Wasser</td><td>neu<b>e</b> Schuhe</td></tr>
    <tr><th>Akk</th><td>heiß<b>en</b> Kaffee</td><td>frisch<b>e</b> Milch</td><td>kalt<b>es</b> Wasser</td><td>neu<b>e</b> Schuhe</td></tr>
    <tr><th>Dat</th><td>mit heiß<b>em</b> Kaffee</td><td>mit frisch<b>er</b> Milch</td><td>mit kalt<b>em</b> Wasser</td><td>mit neu<b>en</b> Schuhen</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p>Особые: <i>hoch → ho<b>h</b>e Preise</i>, <i>teuer → teu<b>r</b>e Schuhe</i>, <i>dunkel → dunk<b>l</b>e Farben</i>. Цвета на -a (lila, rosa) и названия городов на -er (<i>Berliner Mauer</i>) не склоняются.</p>
</div>

<h3 class="sub">3. welcher? и was für ein?</h3>
<p><b>welcher, welche, welches</b> — «который?» (выбор из известного), склоняется как der: <i>Welchen Mantel nehmen Sie? — Den blauen.</i>
  <b>was für ein</b> — «какой? что за?» (качество), склоняется ein: <i>Was für einen Mantel suchen Sie? — Einen warmen.</i> Во мн. ч. — <i>was für</i> без ein: <i>Was für Schuhe?</i></p>

<h3 class="sub">4. Суффиксы -ern (-en) и -ig</h3>
<p><b>-ern/-en</b> — «сделанный из»: Holz → <i>hölzern</i>, Gold → <i>golden</i>, Wolle → <i>wollen</i>, Silber → <i>silbern</i>.
  <b>-ig</b> — «обладающий чем-то»: Sonne → <i>sonnig</i>, Wind → <i>windig</i>, Geduld → <i>geduldig</i>, Lust → <i>lustig</i>; от наречий: heute → <i>heutig</i>, dort → <i>dortig</i>.</p>
`,

  words: [
    { group: 'Одежда', items: [
      ['die Kleidung', 'одежда (собир.)', 'Wo finde ich Kinderkleidung?', 'Где найти детскую одежду?'],
      ['der Mantel, die Mäntel', 'пальто', 'Ich suche einen warmen Mantel.', 'Я ищу тёплое пальто.'],
      ['die Jacke, die Jacken', 'куртка', 'Die schwarze Jacke steht dir gut.', 'Чёрная куртка тебе идёт.'],
      ['das Hemd, die Hemden', 'рубашка', 'Er trägt ein weißes Hemd.', 'На нём белая рубашка.'],
      ['die Bluse, die Blusen', 'блузка', 'Die Bluse ist aus Seide.', 'Блузка из шёлка.'],
      ['die Hose, die Hosen', 'брюки (ед. ч.!)', 'Die Hose ist zu lang.', 'Брюки слишком длинные.'],
      ['der Rock, die Röcke', 'юбка', 'Sie trägt einen kurzen Rock.', 'На ней короткая юбка.'],
      ['das Kleid, die Kleider', 'платье', 'Das rote Kleid gefällt mir.', 'Мне нравится красное платье.'],
      ['der Pullover, die Pullover', 'свитер', 'Ein Pullover aus Wolle ist warm.', 'Шерстяной свитер тёплый.'],
      ['die Schuhe (Pl.)', 'обувь, туфли', 'Ich brauche neue Schuhe.', 'Мне нужна новая обувь.'],
      ['die Größe, die Größen', 'размер', 'Welche Größe haben Sie?', 'Какой у вас размер?'],
      ['die Farbe, die Farben', 'цвет', 'Haben Sie das in einer anderen Farbe?', 'Есть это в другом цвете?'],
    ]},
    { group: 'В магазине', items: [
      ['das Kaufhaus / das Warenhaus', 'универмаг', 'Das Kaufhaus hat sechs Etagen.', 'В универмаге шесть этажей.'],
      ['die Abteilung, die Abteilungen', 'отдел', 'Die Herrenabteilung ist im zweiten Stock.', 'Мужской отдел на третьем этаже.'],
      ['die Umkleidekabine', 'примерочная', 'Wo ist die Umkleidekabine?', 'Где примерочная?'],
      ['anprobieren', 'примерять', 'Kann ich das anprobieren?', 'Можно это примерить?'],
      ['passen + D', 'подходить по размеру', 'Die Hose passt mir nicht.', 'Брюки мне не подходят.'],
      ['stehen + D', 'идти, быть к лицу', 'Die Farbe steht dir gut.', 'Этот цвет тебе идёт.'],
      ['der Preis, die Preise', 'цена', 'Die Preise sind hier hoch.', 'Цены здесь высокие.'],
      ['das Angebot, die Angebote', 'предложение, акция', 'Die Schuhe sind im Angebot.', 'Обувь по акции.'],
      ['reduziert', 'уценённый', 'Alles ist um 30 Prozent reduziert.', 'Всё уценено на 30 процентов.'],
      ['die Kasse, die Kassen', 'касса', 'Bitte zahlen Sie an der Kasse.', 'Оплатите, пожалуйста, на кассе.'],
      ['umtauschen', 'обменивать (товар)', 'Kann ich die Jacke umtauschen?', 'Можно обменять куртку?'],
      ['der Kassenbon / die Quittung', 'чек', 'Ohne Kassenbon kein Umtausch.', 'Без чека обмена нет.'],
    ]},
    { group: 'Прилагательные', items: [
      ['eng ↔ weit', 'узкий, тесный ↔ широкий, свободный', 'Die Jacke ist mir zu eng.', 'Куртка мне тесна.'],
      ['kurz ↔ lang', 'короткий ↔ длинный', 'Die Ärmel sind zu kurz.', 'Рукава слишком короткие.'],
      ['billig ↔ teuer', 'дешёвый ↔ дорогой', 'Teure Kleidung ist nicht immer gut.', 'Дорогая одежда не всегда хорошая.'],
      ['bequem', 'удобный', 'Ich trage gern bequeme Schuhe.', 'Я люблю носить удобную обувь.'],
      ['modern / modisch', 'современный / модный', 'Das ist ein modischer Schnitt.', 'Это модный фасон.'],
      ['hell ↔ dunkel', 'светлый ↔ тёмный', 'Ich suche eine dunkle Hose.', 'Я ищу тёмные брюки.'],
      ['wollen / hölzern / golden', 'шерстяной / деревянный / золотой', 'Sie trägt eine goldene Kette.', 'На ней золотая цепочка.'],
      ['gestreift / kariert', 'полосатый / в клетку', 'Ein kariertes Hemd, bitte.', 'Рубашку в клетку, пожалуйста.'],
    ]},
  ],

  text: {
    title: 'Ein neuer Mantel',
    paras: [
      ['Es ist November, und Igors alter Mantel ist nicht mehr warm genug. Am Samstag geht er mit seiner Freundin Anna ins größte Kaufhaus der Stadt.',
        'Ноябрь, и старое пальто Игоря уже недостаточно тёплое. В субботу он идёт с подругой Анной в самый большой универмаг города.'],
      ['Die Herrenabteilung ist im dritten Stock. „Was für einen Mantel suchst du?“, fragt Anna. „Einen warmen, aber nicht zu schweren. Und bitte keinen schwarzen – ich habe schon drei schwarze Jacken.“',
        'Мужской отдел на четвёртом этаже. «Какое пальто ты ищешь?» — спрашивает Анна. «Тёплое, но не слишком тяжёлое. И пожалуйста, не чёрное — у меня уже три чёрные куртки».'],
      ['Igor probiert einen dunkelblauen Mantel an. Er passt gut, aber er kostet 380 Euro. „Der Preis des Mantels ist ein Witz“, sagt Igor. Anna lacht: „Gute Qualität hat ihren Preis.“',
        'Игорь примеряет тёмно-синее пальто. Сидит хорошо, но стоит 380 евро. «Цена этого пальто — просто шутка», — говорит Игорь. Анна смеётся: «У хорошего качества своя цена».'],
      ['Dann findet sie einen grauen Wollmantel mit großen Taschen – reduziert, nur 190 Euro. Igor geht in die Umkleidekabine. „Und? Welcher gefällt dir besser?“ – „Der graue. Er steht dir viel besser als der blaue.“',
        'Потом она находит серое шерстяное пальто с большими карманами — по скидке, всего 190 евро. Игорь идёт в примерочную. «Ну? Какое тебе больше нравится?» — «Серое. Оно тебе идёт гораздо больше, чем синее».'],
      ['An der Kasse sagt die Verkäuferin: „Sie können den Mantel innerhalb von 30 Tagen umtauschen. Bewahren Sie den Kassenbon auf!“ Igor nickt – aber umtauschen will er den Mantel bestimmt nicht.',
        'На кассе продавщица говорит: «Пальто можно обменять в течение 30 дней. Сохраните чек!» Игорь кивает — но обменивать пальто он точно не собирается.'],
    ],
    notes: [
      ['das größte Kaufhaus der Stadt', 'самый большой универмаг города (Genitiv)'],
      ['ein Witz', 'шутка, анекдот'],
      ['viel besser als', 'гораздо лучше, чем'],
      ['aufbewahren', 'сохранять, хранить'],
    ],
  },

  dialogues: [
    { title: 'В магазине одежды', lines: [
      ['Verkäuferin', 'Guten Tag! Kann ich Ihnen helfen?', 'Добрый день! Вам помочь?'],
      ['Kundin', 'Ja, ich suche eine Bluse für das Büro.', 'Да, я ищу блузку для офиса.'],
      ['Verkäuferin', 'Welche Größe brauchen Sie?', 'Какой размер вам нужен?'],
      ['Kundin', 'Achtunddreißig. Haben Sie etwas in Hellblau?', 'Тридцать восьмой. У вас есть что-нибудь голубое?'],
      ['Verkäuferin', 'Wie gefällt Ihnen diese hier? Sie ist aus reiner Baumwolle.', 'Как вам вот эта? Она из чистого хлопка.'],
      ['Kundin', 'Schön. Kann ich sie anprobieren?', 'Красивая. Можно примерить?'],
      ['Verkäuferin', 'Natürlich, die Kabinen sind dort hinten.', 'Конечно, примерочные вон там сзади.'],
      ['Kundin', 'Sie ist leider ein bisschen zu eng. Haben Sie die nächste Größe?', 'Она, к сожалению, немного тесная. У вас есть следующий размер?'],
      ['Verkäuferin', 'Moment … Ja, hier, in Vierzig.', 'Секунду… Да, вот, сороковой.'],
      ['Kundin', 'Perfekt, die nehme ich.', 'Идеально, беру.'],
    ]},
  ],

  sets: [
    { id: 'gen', type: 'choice', title: 'Genitiv',
      items: [
        { q: 'Das ist das Auto ___ Vaters.', opts: ['des', 'der', 'dem'], a: 'des' },
        { q: 'Die Farbe ___ Jacke gefällt mir.', opts: ['der', 'des', 'die'], a: 'der' },
        { q: 'Der Preis des ___ ist hoch.', opts: ['Mantels', 'Mantel', 'Manteles'], a: 'Mantels' },
        { q: 'Das Spielzeug ___ Kinder liegt überall.', opts: ['der', 'den', 'des'], a: 'der' },
        { q: 'Das ist ___ Bruder.', hint: 'брат Анны', opts: ['Annas', "Anna's", 'des Anna'], a: 'Annas' },
        { q: 'Die Wohnung ___ Studenten ist klein.', opts: ['des', 'der', 'dem'], a: 'des' },
      ] },
    { id: 'adj1', type: 'choice', title: 'После определённого артикля (-e / -en)',
      items: [
        { q: 'Der ___ Mantel ist teuer.', opts: ['graue', 'grauen', 'grauer'], a: 'graue' },
        { q: 'Ich nehme den ___ Mantel.', opts: ['graue', 'grauen', 'grauer'], a: 'grauen' },
        { q: 'Die ___ Jacke steht dir gut.', opts: ['rote', 'roten', 'roter'], a: 'rote' },
        { q: 'Was kostet das ___ Hemd?', opts: ['weiße', 'weißen', 'weißes'], a: 'weiße' },
        { q: 'Ich spreche mit der ___ Verkäuferin.', opts: ['neue', 'neuen', 'neuer'], a: 'neuen' },
        { q: 'Die ___ Schuhe sind bequem.', opts: ['neue', 'neuen', 'neuer'], a: 'neuen' },
        { q: 'Er wohnt in dem ___ Haus.', opts: ['alte', 'alten', 'altes'], a: 'alten' },
      ] },
    { id: 'adj2', type: 'choice', title: 'После ein / kein / mein',
      items: [
        { q: 'Das ist ein ___ Mantel.', opts: ['warme', 'warmen', 'warmer'], a: 'warmer' },
        { q: 'Ich suche einen ___ Mantel.', opts: ['warme', 'warmen', 'warmer'], a: 'warmen' },
        { q: 'Sie trägt ein ___ Kleid.', opts: ['rote', 'roten', 'rotes'], a: 'rotes' },
        { q: 'Er hat eine ___ Wohnung.', opts: ['große', 'großen', 'großer'], a: 'große' },
        { q: 'Ich habe keine ___ Schuhe.', opts: ['bequeme', 'bequemen', 'bequemer'], a: 'bequemen' },
        { q: 'Wir wohnen in einem ___ Haus.', opts: ['kleine', 'kleinen', 'kleines'], a: 'kleinen' },
        { q: 'Mein ___ Pullover ist weg!', opts: ['neue', 'neuen', 'neuer'], a: 'neuer' },
      ] },
    { id: 'adj3', type: 'choice', title: 'Без артикля',
      items: [
        { q: 'Ich trinke gern ___ Kaffee.', opts: ['heißen', 'heißer', 'heißes'], a: 'heißen' },
        { q: '___ Milch ist gesund.', opts: ['Frische', 'Frischer', 'Frischen'], a: 'Frische' },
        { q: 'Möchtest du ___ Wasser?', opts: ['kaltes', 'kalten', 'kalte'], a: 'kaltes' },
        { q: 'Tee mit ___ Zucker, bitte.', opts: ['braunem', 'braunen', 'brauner'], a: 'braunem' },
        { q: 'Hier gibt es ___ Preise.', opts: ['gute', 'guten', 'gutes'], a: 'gute' },
        { q: 'Das ist ein Haus mit ___ Fenstern.', opts: ['großen', 'große', 'großem'], a: 'großen' },
      ] },
    { id: 'which', type: 'choice', title: 'welcher или was für ein?',
      items: [
        { q: '___ Mantel nehmen Sie, den grauen oder den blauen?', opts: ['Welchen', 'Was für einen'], a: 'Welchen' },
        { q: '___ Mantel suchen Sie? — Einen warmen.', opts: ['Was für einen', 'Welchen'], a: 'Was für einen' },
        { q: '___ Größe haben Sie?', opts: ['Welche', 'Was für eine'], a: 'Welche' },
        { q: '___ Schuhe trägst du gern? — Bequeme.', opts: ['Was für', 'Was für eine'], a: 'Was für' },
      ] },
  ],

  sentences: [
    ['Это машина моего брата.', 'Das ist das Auto meines Bruders.'],
    ['Я ищу тёплое пальто.', 'Ich suche einen warmen Mantel.'],
    ['Чёрная куртка тебе очень идёт.', 'Die schwarze Jacke steht dir sehr gut.'],
    ['Можно это примерить?', 'Kann ich das anprobieren?'],
    ['Брюки мне слишком длинные.', 'Die Hose ist mir zu lang.'],
    ['Есть это платье в другом цвете?', 'Haben Sie das Kleid in einer anderen Farbe?'],
    ['Какой у вас размер?', 'Welche Größe haben Sie?'],
    ['Какие туфли ты ищешь? — Удобные.', 'Was für Schuhe suchst du? Bequeme.'],
    ['Мне нравится красное платье.', 'Das rote Kleid gefällt mir.'],
    ['Я пью кофе с горячим молоком.', 'Ich trinke Kaffee mit heißer Milch.'],
    ['Цена этого пальто слишком высокая.', 'Der Preis des Mantels ist zu hoch.'],
    ['Всё уценено на тридцать процентов.', 'Alles ist um dreißig Prozent reduziert.'],
    ['Можно обменять этот свитер?', 'Kann ich den Pullover umtauschen?'],
    ['Сохраните чек!', 'Bewahren Sie den Kassenbon auf!'],
    ['Он живёт в большом старом доме.', 'Er wohnt in einem großen alten Haus.'],
    ['Сегодня солнечно, но ветрено.', 'Heute ist es sonnig, aber windig.'],
    ['Мужской отдел на втором этаже (по-нашему).', 'Die Herrenabteilung ist im ersten Stock.'],
    ['Дорогая одежда не всегда хорошая.', 'Teure Kleidung ist nicht immer gut.'],
  ],
});
