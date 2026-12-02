/* Урок 10 · по книге: урок XI (Die Mahlzeiten). */
COURSE.lesson({
  id: 'L10',
  num: 10,
  title: 'Неопределённые местоимения, парные союзы',
  intro: 'jemand, niemand, etwas, nichts, einer/keiner/welche; sowohl…als auch, weder…noch, entweder…oder, nicht nur…sondern auch. Когда артикль не нужен. Время по часам. Уменьшительные -chen, -lein. Тема: еда и ресторан.',

  grammar: `
<h3 class="sub">1. Неопределённые и отрицательные местоимения</h3>
<table class="rule small">
  <thead><tr><th></th><th>есть</th><th>нет</th></tr></thead>
  <tbody>
    <tr><th>люди</th><td><b>jemand</b> (кто-то), <b>alle</b> (все), <b>viele, einige, manche</b></td><td><b>niemand</b> (никто)</td></tr>
    <tr><th>вещи</th><td><b>etwas</b> (что-то), <b>alles</b> (всё)</td><td><b>nichts</b> (ничего)</td></tr>
    <tr><th>место / время</th><td>irgendwo, irgendwann</td><td>nirgends / nirgendwo, nie / niemals</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p><b>Одно отрицание!</b> По-русски «никто ничего никогда не сказал», по-немецки — только одно: <i><b>Niemand</b> hat etwas gesagt. Ich habe <b>nichts</b> gegessen</i> (не «nicht nichts»).</p>
  <p><i>jemand/niemand</i> склоняются: Akk <i>jemand(en)</i>, Dat <i>jemand(em)</i>. После <i>etwas/nichts</i> прилагательное — с большой буквы и на -es: <i>etwas <b>Leckeres</b>, nichts <b>Neues</b></i>.</p>
</div>
<p><b>Замена существительного</b>: <i>einer/eine/eins</i> (один из), <i>keiner/keine/keins</i>, во мн. ч. и для неисчисляемых — <i>welche</i>:</p>
<div class="examples">
  <p class="ex"><span class="de">Hast du einen Stift? — Ja, ich habe einen. / Nein, ich habe keinen.</span> <span class="ru">— Есть ручка? — Да, есть. / Нет.</span></p>
  <p class="ex"><span class="de">Gibt es noch Brötchen? — Ja, da sind noch welche.</span> <span class="ru">— Булочки ещё есть? — Да, ещё есть.</span></p>
</div>

<h3 class="sub">2. Парные союзы</h3>
<table class="rule small">
  <tbody>
    <tr><th>sowohl … als auch</th><td>как …, так и</td><td>Ich esse sowohl Fleisch als auch Fisch.</td></tr>
    <tr><th>weder … noch</th><td>ни … ни</td><td>Er trinkt weder Kaffee noch Tee.</td></tr>
    <tr><th>entweder … oder</th><td>либо … либо</td><td>Entweder kochen wir, oder wir gehen essen.</td></tr>
    <tr><th>nicht nur … sondern auch</th><td>не только …, но и</td><td>Das Restaurant ist nicht nur gut, sondern auch billig.</td></tr>
    <tr><th>zwar … aber</th><td>хотя и …, но</td><td>Das Essen war zwar teuer, aber sehr lecker.</td></tr>
    <tr><th>je … desto</th><td>чем …, тем</td><td>→ урок 21</td></tr>
  </tbody>
</table>
<p class="cmp"><i>weder … noch</i> уже содержит отрицание — без nicht/kein: <i>Ich habe <b>weder</b> Zeit <b>noch</b> Lust.</i>
  <i>entweder</i> может стоять на позиции 0 или 1: <i>Entweder <b>kochen wir</b>… / Entweder <b>wir kochen</b>…</i> — оба варианта встречаются.</p>

<h3 class="sub">3. Когда артикля нет (нулевой артикль)</h3>
<ul>
  <li>неисчисляемое в общем смысле: <i>Ich trinke Wasser. Kaufst du Brot?</i> (= англ. без артикля);</li>
  <li>мн. ч. неопределённых предметов: <i>Wir brauchen Eier</i>;</li>
  <li>профессии, национальности, роль после sein/werden/als: <i>Er ist Koch</i>;</li>
  <li>количество + существительное: <i>ein Kilo Äpfel, eine Tasse Kaffee, zwei Glas Wein</i> (мера часто в ед. ч.!);</li>
  <li>устойчивые выражения: <i>Hunger haben, Rad fahren, zu Fuß, nach Hause, zu Mittag essen</i>.</li>
</ul>

<h3 class="sub">4. Время по часам</h3>
<table class="rule small">
  <thead><tr><th></th><th>официально</th><th>разговорно</th></tr></thead>
  <tbody>
    <tr><th>8:00</th><td>acht Uhr</td><td>acht</td></tr>
    <tr><th>8:15</th><td>acht Uhr fünfzehn</td><td>Viertel nach acht</td></tr>
    <tr><th>8:30</th><td>acht Uhr dreißig</td><td><b>halb neun</b> (!)</td></tr>
    <tr><th>8:45</th><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr>
    <tr><th>8:25</th><td>acht Uhr fünfundzwanzig</td><td>fünf vor halb neun</td></tr>
    <tr><th>20:10</th><td>zwanzig Uhr zehn</td><td>zehn nach acht</td></tr>
  </tbody>
</table>
<div class="tip warn"><p><b>halb</b> считается к следующему часу, как русское «половина девятого»: <i>halb neun</i> = 8:30. Англичане тут путаются (<i>half nine</i> = 9:30), русские — нет.</p></div>
<p>Вопросы: <i>Wie spät ist es? / Wie viel Uhr ist es?</i> — Который час? <i><b>Um</b> wie viel Uhr?</i> — Во сколько? Ответ: <i><b>um</b> halb acht</i>. «Около» — <i>gegen acht</i>.</p>

<h3 class="sub">5. Уменьшительные суффиксы -chen, -lein</h3>
<p>Всегда <b>средний род</b>, часто с умлаутом, мн. ч. без изменений: <i>das Brot → das Br<b>ö</b>tchen</i> (булочка), <i>die Tasse → das T<b>ä</b>sschen</i>, <i>das Buch → das B<b>ü</b>chlein</i>.
  Отсюда <i>das Mädchen</i> (от устаревшего Magd) — ср. р. -lein — более книжный и южный вариант.</p>
`,

  words: [
    { group: 'Еда и приёмы пищи', items: [
      ['das Frühstück', 'завтрак', 'Was isst du zum Frühstück?', 'Что ты ешь на завтрак?'],
      ['das Mittagessen', 'обед', 'Das Mittagessen ist um eins.', 'Обед в час.'],
      ['das Abendessen / das Abendbrot', 'ужин', 'Zum Abendbrot gibt es Brot und Käse.', 'На ужин хлеб и сыр.'],
      ['zu Mittag / zu Abend essen', 'обедать / ужинать', 'Wir essen um sieben zu Abend.', 'Мы ужинаем в семь.'],
      ['das Brötchen, die Brötchen', 'булочка', 'Ich hole frische Brötchen.', 'Я схожу за свежими булочками.'],
      ['das Brot, die Brote', 'хлеб', 'Deutsches Brot ist sehr gut.', 'Немецкий хлеб очень хороший.'],
      ['die Butter', 'сливочное масло', 'Brötchen mit Butter und Marmelade.', 'Булочка с маслом и вареньем.'],
      ['das Ei, die Eier', 'яйцо', 'Ich esse morgens zwei Eier.', 'По утрам я ем два яйца.'],
      ['das Fleisch', 'мясо', 'Sie isst kein Fleisch.', 'Она не ест мяса.'],
      ['der Fisch, die Fische', 'рыба', 'Heute gibt es Fisch.', 'Сегодня рыба.'],
      ['das Gemüse', 'овощи (ед. ч.!)', 'Gemüse ist gesund.', 'Овощи полезны.'],
      ['das Obst', 'фрукты (ед. ч.!)', 'Ich esse viel Obst.', 'Я ем много фруктов.'],
      ['die Kartoffel, die Kartoffeln', 'картофель', 'Es gibt Fisch mit Kartoffeln.', 'Рыба с картошкой.'],
      ['die Suppe, die Suppen', 'суп', 'Die Suppe ist zu salzig.', 'Суп пересолен.'],
      ['die Nachspeise / der Nachtisch', 'десерт', 'Als Nachtisch nehme ich Eis.', 'На десерт возьму мороженое.'],
      ['lecker', 'вкусный', 'Das schmeckt sehr lecker!', 'Очень вкусно!'],
      ['satt ↔ hungrig', 'сытый ↔ голодный', 'Danke, ich bin satt.', 'Спасибо, я наелся.'],
    ]},
    { group: 'В ресторане', items: [
      ['die Speisekarte, die Speisekarten', 'меню', 'Die Speisekarte, bitte!', 'Меню, пожалуйста!'],
      ['bestellen', 'заказывать', 'Möchten Sie schon bestellen?', 'Вы уже готовы заказать?'],
      ['das Gericht, die Gerichte', 'блюдо', 'Was ist das Gericht des Tages?', 'Какое блюдо дня?'],
      ['die Vorspeise / das Hauptgericht', 'закуска / основное блюдо', 'Als Vorspeise nehme ich einen Salat.', 'На закуску возьму салат.'],
      ['Guten Appetit!', 'Приятного аппетита!', 'Guten Appetit! — Danke, gleichfalls!', 'Приятного аппетита! — Спасибо, вам тоже!'],
      ['zahlen', 'платить', 'Wir möchten zahlen, bitte.', 'Мы хотели бы расплатиться.'],
      ['zusammen ↔ getrennt', 'вместе ↔ раздельно', 'Zusammen oder getrennt?', 'Вместе или раздельно?'],
      ['das Trinkgeld', 'чаевые', 'In Deutschland gibt man etwa zehn Prozent Trinkgeld.', 'В Германии дают около десяти процентов чаевых.'],
      ['Stimmt so!', 'Сдачи не надо!', '', ''],
    ]},
    { group: 'Местоимения и союзы', items: [
      ['jemand ↔ niemand', 'кто-то ↔ никто', 'Ist hier jemand?', 'Здесь кто-нибудь есть?'],
      ['etwas ↔ nichts', 'что-то ↔ ничего', 'Möchtest du etwas trinken?', 'Хочешь что-нибудь выпить?'],
      ['alle / alles', 'все / всё', 'Alle haben alles aufgegessen.', 'Все всё съели.'],
      ['sowohl … als auch', 'как … так и', 'Ich mag sowohl Tee als auch Kaffee.', 'Я люблю и чай, и кофе.'],
      ['weder … noch', 'ни … ни', 'Er isst weder Fleisch noch Fisch.', 'Он не ест ни мяса, ни рыбы.'],
      ['entweder … oder', 'либо … либо', 'Entweder Pizza oder Pasta.', 'Либо пицца, либо паста.'],
      ['Viertel nach / Viertel vor / halb', 'четверть / без четверти / половина', 'Wir treffen uns um halb acht.', 'Встречаемся в половине восьмого.'],
    ]},
  ],

  text: {
    title: 'Essen in Deutschland',
    paras: [
      ['Viele Deutsche essen morgens sowohl Brot als auch Brötchen – mit Butter, Käse, Wurst oder Marmelade. Am Wochenende frühstückt man gern lange, manchmal bis elf oder halb zwölf.',
        'Многие немцы утром едят и хлеб, и булочки — с маслом, сыром, колбасой или вареньем. По выходным любят долго завтракать, иногда до одиннадцати или половины двенадцатого.'],
      ['Traditionell war das Mittagessen die warme Hauptmahlzeit. Heute isst man mittags oft nur etwas Kleines in der Kantine, und die warme Mahlzeit gibt es am Abend. Das klassische Abendbrot besteht aber weder aus Suppe noch aus Fleisch, sondern aus Brot mit Belag.',
        'Традиционно обед был горячим основным приёмом пищи. Сегодня днём часто едят только что-нибудь лёгкое в столовой, а горячее — вечером. Классический же ужин состоит не из супа и не из мяса, а из бутербродов.'],
      ['Im Restaurant gibt es ein paar Regeln. Niemand bringt Ihnen ungefragt Wasser – das müssen Sie bestellen. Die Rechnung kommt erst, wenn Sie danach fragen. Und der Kellner fragt: „Zusammen oder getrennt?“',
        'В ресторане есть несколько правил. Никто не принесёт вам воду без спроса — её нужно заказать. Счёт принесут, только когда вы его попросите. И официант спросит: «Вместе или раздельно?»'],
      ['Trinkgeld gibt man nicht auf den Tisch, sondern direkt beim Zahlen: Kostet das Essen 27,40 Euro, sagt man „Dreißig, bitte“ oder einfach „Stimmt so“. Wer nichts gibt, war entweder sehr unzufrieden oder kommt nicht aus Deutschland.',
        'Чаевые не оставляют на столе, а дают сразу при оплате: если ужин стоит 27,40, говорят «Тридцать, пожалуйста» или просто «Сдачи не надо». Кто ничего не даёт — либо был очень недоволен, либо не из Германии.'],
    ],
    notes: [
      ['die Hauptmahlzeit', 'основной приём пищи'],
      ['der Belag', 'начинка (на хлебе): колбаса, сыр и т. п.'],
      ['ungefragt', 'без спроса'],
      ['wer …, (der) …', 'кто …, тот …'],
    ],
  },

  dialogues: [
    { title: 'В ресторане', lines: [
      ['Kellner', 'Guten Abend! Haben Sie reserviert?', 'Добрый вечер! Вы бронировали?'],
      ['Gast', 'Nein, leider nicht. Haben Sie noch einen Tisch für zwei?', 'Нет, к сожалению. У вас есть ещё столик на двоих?'],
      ['Kellner', 'Ja, dort am Fenster. Hier ist die Speisekarte. Möchten Sie schon etwas trinken?', 'Да, вон там у окна. Вот меню. Хотите уже что-нибудь выпить?'],
      ['Gast', 'Ein Mineralwasser und ein Glas Rotwein, bitte.', 'Минеральную воду и бокал красного вина, пожалуйста.'],
      ['Kellner', 'Und zum Essen?', 'А из еды?'],
      ['Gast', 'Was können Sie empfehlen? Meine Frau isst weder Fleisch noch Fisch.', 'Что посоветуете? Моя жена не ест ни мяса, ни рыбы.'],
      ['Kellner', 'Dann vielleicht die Gemüselasagne. Die ist sehr beliebt.', 'Тогда, может быть, овощную лазанью. Её очень любят.'],
      ['Gast', 'Gut, einmal die Lasagne und für mich das Schnitzel mit Kartoffelsalat.', 'Хорошо, одну лазанью, а мне шницель с картофельным салатом.'],
      ['Kellner', 'Sehr gern.', 'С удовольствием.'],
      ['Gast', '… Wir möchten bitte zahlen.', '… Мы хотели бы расплатиться.'],
      ['Kellner', 'Zusammen oder getrennt?', 'Вместе или раздельно?'],
      ['Gast', 'Zusammen. Das macht 41,50? Geben Sie mir auf 45 heraus.', 'Вместе. С нас 41,50? Дайте сдачу с 45.'],
    ]},
  ],

  sets: [
    { id: 'indef', type: 'choice', title: 'jemand, niemand, etwas, nichts',
      items: [
        { q: 'Ist hier ___? — Nein, hier ist niemand.', opts: ['jemand', 'niemand', 'etwas'], a: 'jemand' },
        { q: 'Möchtest du ___ essen?', opts: ['etwas', 'jemand', 'nichts'], a: 'etwas' },
        { q: 'Ich habe heute noch ___ gegessen.', opts: ['nichts', 'nicht', 'kein'], a: 'nichts' },
        { q: '___ hat angerufen.', hint: 'никто', opts: ['Niemand', 'Nicht jemand', 'Keiner nicht'], a: 'Niemand' },
        { q: 'Gibt es etwas ___?', opts: ['Neues', 'Neue', 'Neuen'], a: 'Neues' },
        { q: 'Hast du einen Stift? — Nein, ich habe ___.', opts: ['keinen', 'kein', 'nichts'], a: 'keinen' },
        { q: 'Gibt es noch Eier? — Ja, im Kühlschrank sind noch ___.', opts: ['welche', 'einige Eier sie', 'eins'], a: 'welche' },
        { q: 'Ich brauche einen Löffel. Hast du ___?', opts: ['einen', 'ein', 'welche'], a: 'einen' },
      ] },
    { id: 'pair', type: 'choice', title: 'Парные союзы',
      items: [
        { q: 'Er trinkt ___ Kaffee noch Tee.', opts: ['weder', 'sowohl', 'entweder'], a: 'weder' },
        { q: 'Ich mag sowohl Fisch ___ Fleisch.', opts: ['als auch', 'noch', 'oder'], a: 'als auch' },
        { q: '___ wir kochen, oder wir gehen essen.', opts: ['Entweder', 'Weder', 'Sowohl'], a: 'Entweder' },
        { q: 'Das Restaurant ist nicht nur gut, ___ auch billig.', opts: ['sondern', 'aber', 'oder'], a: 'sondern' },
        { q: 'Das Essen war ___ teuer, aber sehr lecker.', opts: ['zwar', 'weder', 'sowohl'], a: 'zwar' },
        { q: 'Ich habe weder Zeit ___ Lust.', opts: ['noch', 'oder', 'als auch'], a: 'noch' },
      ] },
    { id: 'time', type: 'choice', title: 'Который час?',
      items: [
        { q: '8:30 = ___', opts: ['halb neun', 'halb acht', 'acht halb'], a: 'halb neun' },
        { q: '7:15 = ___', opts: ['Viertel nach sieben', 'Viertel vor sieben', 'Viertel acht'], a: 'Viertel nach sieben' },
        { q: '10:45 = ___', opts: ['Viertel vor elf', 'Viertel nach zehn', 'Viertel vor zehn'], a: 'Viertel vor elf' },
        { q: '6:25 = ___', opts: ['fünf vor halb sieben', 'fünf nach halb sechs', 'fünfundzwanzig vor sechs'], a: 'fünf vor halb sieben' },
        { q: '13:10 = ___', opts: ['zehn nach eins', 'zehn vor eins', 'zehn nach drei'], a: 'zehn nach eins' },
        { q: 'Der Film beginnt ___ acht Uhr.', opts: ['um', 'am', 'im'], a: 'um' },
      ] },
    { id: 'art', type: 'choice', title: 'Нужен ли артикль?',
      items: [
        { q: 'Ich trinke morgens ___ Kaffee.', opts: ['—', 'einen', 'den'], a: ['—', 'einen'], note: 'В общем смысле — без артикля; «одну чашку кофе» — einen Kaffee. Оба варианта живые.' },
        { q: 'Er ist ___ Koch.', opts: ['—', 'ein', 'der'], a: '—' },
        { q: 'Ein Kilo ___ Äpfel, bitte.', opts: ['—', 'die', 'der'], a: '—' },
        { q: 'Gib mir bitte ___ Salz.', hint: 'вот эту, на столе', opts: ['das', '—', 'ein'], a: 'das' },
        { q: 'Wir haben ___ Hunger.', opts: ['—', 'einen', 'den'], a: '—' },
      ] },
  ],

  sentences: [
    ['Хочешь что-нибудь выпить?', 'Möchtest du etwas trinken?'],
    ['Я сегодня ещё ничего не ел.', 'Ich habe heute noch nichts gegessen.'],
    ['Никто не позвонил.', 'Niemand hat angerufen.'],
    ['Здесь кто-нибудь есть?', 'Ist hier jemand?'],
    ['Она не ест ни мяса, ни рыбы.', 'Sie isst weder Fleisch noch Fisch.'],
    ['Я люблю и чай, и кофе.', 'Ich mag sowohl Tee als auch Kaffee.'],
    ['Либо готовим сами, либо идём в ресторан.', 'Entweder kochen wir selbst, oder wir gehen ins Restaurant.'],
    ['Ресторан не только хороший, но и недорогой.', 'Das Restaurant ist nicht nur gut, sondern auch günstig.'],
    ['Встречаемся в половине восьмого.', 'Wir treffen uns um halb acht.'],
    ['Который час? — Без четверти девять.', 'Wie spät ist es? Viertel vor neun.'],
    ['Меню, пожалуйста!', 'Die Speisekarte, bitte!'],
    ['На закуску я возьму суп.', 'Als Vorspeise nehme ich eine Suppe.'],
    ['Что вы посоветуете?', 'Was können Sie empfehlen?'],
    ['Мы хотели бы расплатиться. — Вместе или раздельно?', 'Wir möchten zahlen. Zusammen oder getrennt?'],
    ['Сдачи не надо!', 'Stimmt so!'],
    ['Спасибо, я наелся.', 'Danke, ich bin satt.'],
    ['Есть ещё булочки? — Да, ещё есть.', 'Gibt es noch Brötchen? Ja, es gibt noch welche.'],
    ['Килограмм яблок и две бутылки воды, пожалуйста.', 'Ein Kilo Äpfel und zwei Flaschen Wasser, bitte.'],
  ],
});
