/* Урок 17 · по книге: урок XVIII (Eine Reise von Hamburg nach München). */
COURSE.lesson({
  id: 'L17',
  num: 17,
  title: 'Пассив, относительные предложения',
  intro: 'Vorgangspassiv во всех временах (wird gebaut, wurde gebaut, ist gebaut worden) и с модальными; Zustandspassiv (ist geöffnet); относительные придаточные (der, dessen, denen, mit dem…); выражение предположения; -bar. Тема: путешествие по Германии, достопримечательности.',

  grammar: `
<h3 class="sub">1. Vorgangspassiv: werden + Partizip II</h3>
<p>Пассив ставит в центр <b>действие</b>, а не того, кто его выполняет. Прямое дополнение (Akk) актива становится подлежащим.</p>
<table class="rule small">
  <thead><tr><th>время</th><th>форма</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>Präsens</th><td>wird + P II</td><td>Der Dom <b>wird</b> renoviert. — Собор реставрируют.</td></tr>
    <tr><th>Präteritum</th><td>wurde + P II</td><td>Der Dom <b>wurde</b> 1880 <b>fertiggestellt</b>. — Собор был достроен в 1880 г.</td></tr>
    <tr><th>Perfekt</th><td>ist + P II + <b>worden</b></td><td>Die Brücke <b>ist</b> neu <b>gebaut worden</b>.</td></tr>
    <tr><th>Plusquamperf.</th><td>war + P II + worden</td><td>Die Stadt <b>war</b> im Krieg <b>zerstört worden</b>.</td></tr>
    <tr><th>Futur</th><td>wird + P II + werden</td><td>Das Museum <b>wird</b> bald <b>eröffnet werden</b>.</td></tr>
    <tr><th>с модальным</th><td>модальный + P II + werden</td><td>Die Tickets <b>müssen</b> online <b>gekauft werden</b>.</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p>В пассиве Perfekt — <b>worden</b>, а не geworden: <i>ist gebaut <b>worden</b></i> (но <i>Er ist Arzt <b>geworden</b></i> — стал).</p>
  <p>Деятель: <b>von + Dat</b> (лицо, живой источник): <i>von einem Architekten</i>; <b>durch + Akk</b> (средство, причина): <i>durch einen Brand</i>. Часто не называется вовсе.</p>
</div>
<p><b>Безличный пассив</b> (без подлежащего): <i>Hier <b>wird</b> nicht <b>geraucht</b>. Sonntags <b>wird</b> nicht <b>gearbeitet</b>.</i> — «Здесь не курят». На первом месте можно поставить <i>es</i>: <i>Es wird getanzt.</i></p>
<p class="cmp">Русское «реставрируют», «был построен», английское <i>is being renovated / was built</i>. В немецком пассив употребляется чаще русского — в новостях, инструкциях, описаниях.</p>

<h3 class="sub">2. Zustandspassiv: sein + Partizip II</h3>
<p>Не процесс, а <b>результат, состояние</b>: <i>Das Museum <b>wird</b> um 9 Uhr <b>geöffnet</b></i> (его открывают) — <i>Das Museum <b>ist</b> bis 18 Uhr <b>geöffnet</b></i> (оно открыто).
  <i>Der Tisch ist reserviert. Die Tür ist geschlossen.</i></p>

<h3 class="sub">3. Относительные придаточные</h3>
<p>Относительное местоимение = <b>определённый артикль</b>, кроме Dat мн. ч. и Genitiv. Род и число — по определяемому слову, падеж — по роли в придаточном. Глагол — в конце.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody>
    <tr><th>Nom</th><td>der</td><td>die</td><td>das</td><td>die</td></tr>
    <tr><th>Akk</th><td>den</td><td>die</td><td>das</td><td>die</td></tr>
    <tr><th>Dat</th><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
    <tr><th>Gen</th><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr>
  </tbody>
</table>
<div class="examples">
  <p class="ex"><span class="de">Das ist der Dom, der im 19. Jahrhundert gebaut wurde.</span> <span class="ru">— Это собор, который был построен в XIX веке.</span></p>
  <p class="ex"><span class="de">Das ist der Führer, den wir gestern getroffen haben.</span> <span class="ru">— …которого мы вчера встретили.</span></p>
  <p class="ex"><span class="de">Die Touristen, denen ich den Weg gezeigt habe, kamen aus Japan.</span> <span class="ru">— Туристы, которым я показал дорогу…</span></p>
  <p class="ex"><span class="de">Die Stadt, deren Altstadt so berühmt ist, heißt Bamberg.</span> <span class="ru">— Город, старый город которого так знаменит…</span></p>
  <p class="ex"><span class="de">Das Hotel, in dem wir wohnen, liegt am Fluss.</span> <span class="ru">— Гостиница, в которой мы живём…</span></p>
</div>
<p>После <i>alles, etwas, nichts, das</i> и целого предложения — <b>was</b>: <i>Alles, <b>was</b> du siehst … Er kam zu spät, <b>was</b> mich ärgerte.</i>
  О месте — <b>wo</b>: <i>die Stadt, <b>wo</b> ich geboren bin</i>.</p>

<h3 class="sub">4. Выражение предположения</h3>
<table class="rule small">
  <tbody>
    <tr><th>vielleicht, wahrscheinlich, wohl</th><td>Er ist <b>wohl</b> schon im Hotel.</td></tr>
    <tr><th>werden + Inf</th><td>Er <b>wird</b> schon im Hotel <b>sein</b>. — Он, наверное, уже в гостинице.</td></tr>
    <tr><th>müssen (почти уверен)</th><td>Er <b>muss</b> schon da sein. — Он наверняка уже там.</td></tr>
    <tr><th>dürfte (вероятно)</th><td>Er <b>dürfte</b> schon da sein.</td></tr>
    <tr><th>können/könnte (возможно)</th><td>Er <b>könnte</b> noch im Stau stehen.</td></tr>
  </tbody>
</table>

<h3 class="sub">5. Суффиксы -bar, -lich: «можно сделать»</h3>
<p><b>-bar</b> от глагола = «такой, который можно…» (пассивная возможность): <i>essbar</i> (съедобный), <i>machbar</i> (выполнимый), <i>erreichbar</i> (достижимый), <i>lesbar</i>; с un-: <i>unvorstellbar</i> (невообразимый).
  Так же часть слов на <b>-lich</b>: <i>verständlich</i> (понятный), <i>unglaublich</i> (невероятный).</p>
`,

  words: [
    { group: 'Город и достопримечательности', items: [
      ['die Sehenswürdigkeit, die Sehenswürdigkeiten', 'достопримечательность', 'Welche Sehenswürdigkeiten gibt es hier?', 'Какие здесь есть достопримечательности?'],
      ['der Dom, die Dome', 'собор', 'Der Kölner Dom ist weltberühmt.', 'Кёльнский собор всемирно известен.'],
      ['die Kirche, die Kirchen', 'церковь', 'Die Kirche wurde im Krieg zerstört.', 'Церковь была разрушена во время войны.'],
      ['das Schloss, die Schlösser', 'замок, дворец', 'Das Schloss kann besichtigt werden.', 'Замок можно осмотреть.'],
      ['die Burg, die Burgen', 'крепость', 'Auf dem Berg steht eine alte Burg.', 'На горе стоит старая крепость.'],
      ['das Denkmal, die Denkmäler', 'памятник', 'Das Denkmal wurde 1900 errichtet.', 'Памятник был возведён в 1900 году.'],
      ['das Rathaus, die Rathäuser', 'ратуша', 'Das Rathaus steht am Marktplatz.', 'Ратуша стоит на рыночной площади.'],
      ['die Brücke, die Brücken', 'мост', 'Die Brücke ist 500 Jahre alt.', 'Мосту 500 лет.'],
      ['der Hafen, die Häfen', 'порт, гавань', 'Hamburg hat einen großen Hafen.', 'В Гамбурге большой порт.'],
      ['die Führung, die Führungen', 'экскурсия (с гидом)', 'Die Führung dauert eine Stunde.', 'Экскурсия длится час.'],
      ['der Reiseführer, die Reiseführer', 'гид; путеводитель', 'Laut Reiseführer ist das Museum montags zu.', 'По путеводителю музей по понедельникам закрыт.'],
      ['bauen / errichten', 'строить / возводить', 'Die Kirche wurde im 12. Jahrhundert gebaut.', 'Церковь была построена в XII веке.'],
      ['zerstören / wieder aufbauen', 'разрушать / восстанавливать', 'Die Altstadt wurde wieder aufgebaut.', 'Старый город был восстановлен.'],
      ['renovieren', 'реставрировать, ремонтировать', 'Das Theater wird gerade renoviert.', 'Театр сейчас ремонтируют.'],
      ['gründen', 'основывать', 'Die Stadt wurde 1158 gegründet.', 'Город был основан в 1158 году.'],
      ['eröffnen', 'открывать (впервые)', 'Das Museum wurde 2017 eröffnet.', 'Музей был открыт в 2017 году.'],
    ]},
    { group: 'Прилагательные', items: [
      ['weltberühmt', 'всемирно известный', 'Die Elbphilharmonie ist weltberühmt.', 'Эльбская филармония всемирно известна.'],
      ['historisch', 'исторический', 'Die historische Altstadt ist sehr schön.', 'Исторический центр очень красив.'],
      ['erreichbar', 'достижимый, доступный', 'Das Schloss ist mit dem Bus erreichbar.', 'До замка можно доехать на автобусе.'],
      ['unglaublich', 'невероятный', 'Die Aussicht ist unglaublich.', 'Вид невероятный.'],
      ['machbar', 'выполнимый', 'Zwei Städte an einem Tag? Das ist machbar.', 'Два города за день? Это выполнимо.'],
      ['geöffnet / geschlossen', 'открыт / закрыт', 'Das Museum ist bis 18 Uhr geöffnet.', 'Музей открыт до 18 часов.'],
    ]},
    { group: 'Связки', items: [
      ['der / die / das (relativ)', 'который', 'Das ist der Mann, der hier wohnt.', 'Это человек, который здесь живёт.'],
      ['dessen / deren', 'чей, которого / которой', 'Die Frau, deren Sohn hier arbeitet …', 'Женщина, сын которой здесь работает…'],
      ['wohl / wahrscheinlich', 'наверное / вероятно', 'Das Museum ist wohl schon zu.', 'Музей, наверное, уже закрыт.'],
    ]},
  ],

  text: {
    title: 'Von Hamburg nach München',
    paras: [
      ['Unsere Reise begann in Hamburg, einer Stadt, deren Hafen zu den größten Europas gehört. Hier wurde 2017 die Elbphilharmonie eröffnet – ein Konzerthaus, über das jahrelang gestritten worden war, weil es viel teurer wurde als geplant.',
        'Наше путешествие началось в Гамбурге — городе, порт которого входит в число крупнейших в Европе. Здесь в 2017 году открыли Эльбскую филармонию — концертный зал, о котором годами спорили, потому что он обошёлся намного дороже запланированного.'],
      ['Mit dem ICE, der fast sechs Stunden brauchte, fuhren wir weiter nach Süden. In Würzburg machten wir Halt, um die Residenz zu besichtigen, die im 18. Jahrhundert gebaut wurde. Im Zweiten Weltkrieg war sie schwer beschädigt worden, aber sie wurde liebevoll restauriert.',
        'На ICE, который шёл почти шесть часов, мы поехали дальше на юг. В Вюрцбурге сделали остановку, чтобы осмотреть Резиденцию, построенную в XVIII веке. Во время Второй мировой войны она была сильно повреждена, но её бережно отреставрировали.'],
      ['Die Führung, an der wir teilnahmen, war ausgezeichnet. Die Führerin, der wir hundert Fragen stellten, wusste auf alles eine Antwort. Fotografiert werden darf in den Räumen allerdings nicht.',
        'Экскурсия, на которой мы были, была превосходной. Экскурсовод, которой мы задали сто вопросов, на всё знала ответ. Правда, фотографировать в залах нельзя.'],
      ['In München angekommen, gingen wir sofort zum Marienplatz. Das Neue Rathaus sieht übrigens viel älter aus, als es ist – es wurde erst um 1900 fertiggestellt. Um elf Uhr wird das berühmte Glockenspiel in Gang gesetzt, und Hunderte Touristen bleiben stehen.',
        'Приехав в Мюнхен, мы сразу пошли на Мариенплац. Новая ратуша, кстати, выглядит гораздо старше, чем есть, — её достроили только около 1900 года. В одиннадцать часов запускают знаменитые куранты, и сотни туристов останавливаются.'],
      ['Alles, was wir in dieser Woche gesehen haben, passt in kein Fotoalbum. Aber eins ist sicher: Deutschland ist ein Land, das man langsam bereisen sollte.',
        'Всё, что мы увидели за эту неделю, не поместится ни в один фотоальбом. Но одно точно: Германия — страна, по которой стоит путешествовать не спеша.'],
    ],
    notes: [
      ['zu den größten gehören', 'входить в число крупнейших'],
      ['streiten über + A', 'спорить о чём-то'],
      ['Halt machen', 'делать остановку'],
      ['in Gang setzen', 'приводить в движение, запускать'],
      ['In München angekommen, …', 'Приехав в Мюнхен, … (причастный оборот, урок 19)'],
    ],
  },

  dialogues: [
    { title: 'В туристическом офисе', lines: [
      ['Tourist', 'Guten Tag! Was kann man hier an einem Tag besichtigen?', 'Добрый день! Что здесь можно осмотреть за один день?'],
      ['Mitarbeiterin', 'Auf jeden Fall den Dom, der gerade renoviert wird – aber er ist trotzdem geöffnet.', 'Обязательно собор, который сейчас реставрируют, — но он всё равно открыт.'],
      ['Tourist', 'Und gibt es Führungen auf Englisch oder Russisch?', 'А есть экскурсии на английском или русском?'],
      ['Mitarbeiterin', 'Englisch ja, um 14 Uhr. Die Tickets müssen vorher hier gekauft werden.', 'На английском — да, в 14 часов. Билеты нужно купить заранее здесь.'],
      ['Tourist', 'Und das Schloss, das man auf den Fotos sieht?', 'А замок, который видно на фотографиях?'],
      ['Mitarbeiterin', 'Das ist leicht erreichbar, mit dem Bus 12. Aber montags ist es geschlossen.', 'До него легко добраться, автобусом 12. Но по понедельникам он закрыт.'],
      ['Tourist', 'Heute ist Montag …', 'Сегодня понедельник…'],
      ['Mitarbeiterin', 'Dann empfehle ich Ihnen eine Bootsfahrt. Die Boote, mit denen man fährt, sind über 100 Jahre alt.', 'Тогда советую вам прогулку на лодке. Лодкам, на которых катают, больше 100 лет.'],
    ]},
  ],

  sets: [
    { id: 'pass', type: 'choice', title: 'Пассив: форма',
      items: [
        { q: 'Der Dom ___ gerade renoviert.', opts: ['wird', 'ist', 'hat'], a: 'wird' },
        { q: 'Die Stadt ___ 1158 gegründet.', opts: ['wurde', 'wird', 'hat'], a: 'wurde' },
        { q: 'Die Brücke ist neu gebaut ___.', opts: ['worden', 'geworden', 'werden'], a: 'worden' },
        { q: 'Die Tickets müssen online gekauft ___.', opts: ['werden', 'worden', 'wurden'], a: 'werden' },
        { q: 'Hier ___ nicht geraucht.', opts: ['wird', 'ist', 'hat'], a: 'wird' },
        { q: 'Das Museum ___ bald eröffnet werden.', opts: ['wird', 'wurde', 'ist'], a: 'wird' },
        { q: 'Die Kirche war im Krieg zerstört ___.', opts: ['worden', 'geworden', 'werden'], a: 'worden' },
      ] },
    { id: 'zust', type: 'choice', title: 'werden (процесс) или sein (состояние)?',
      items: [
        { q: 'Das Museum ___ um 9 Uhr geöffnet und ist bis 18 Uhr geöffnet.', opts: ['wird', 'ist'], a: 'wird' },
        { q: 'Der Tisch ___ schon reserviert.', opts: ['ist', 'wird'], a: 'ist' },
        { q: 'Die Tür ___ jeden Abend um zehn geschlossen.', opts: ['wird', 'ist'], a: 'wird' },
        { q: 'Psst! Die Tür ___ schon geschlossen.', opts: ['ist', 'wird'], a: 'ist' },
      ] },
    { id: 'von', type: 'choice', opts: ['von', 'durch'], title: 'von или durch?',
      items: [
        { q: 'Das Schloss wurde ___ einem italienischen Architekten gebaut.', a: 'von' },
        { q: 'Die Stadt wurde ___ einen Brand zerstört.', a: 'durch' },
        { q: 'Der Brief wurde ___ meiner Oma geschrieben.', a: 'von' },
        { q: 'Viele Häuser wurden ___ das Hochwasser beschädigt.', a: 'durch' },
      ] },
    { id: 'rel', type: 'choice', title: 'Относительное местоимение',
      items: [
        { q: 'Das ist der Dom, ___ im 19. Jahrhundert gebaut wurde.', opts: ['der', 'den', 'dem'], a: 'der' },
        { q: 'Das ist der Führer, ___ wir gestern getroffen haben.', opts: ['den', 'der', 'dem'], a: 'den' },
        { q: 'Die Touristen, ___ ich den Weg gezeigt habe, kamen aus Japan.', opts: ['denen', 'die', 'den'], a: 'denen' },
        { q: 'Die Stadt, ___ Altstadt so berühmt ist, heißt Bamberg.', opts: ['deren', 'dessen', 'die'], a: 'deren' },
        { q: 'Das Hotel, in ___ wir wohnen, liegt am Fluss.', opts: ['dem', 'das', 'den'], a: 'dem' },
        { q: 'Der Mann, ___ Auto vor dem Haus steht, ist mein Nachbar.', opts: ['dessen', 'deren', 'den'], a: 'dessen' },
        { q: 'Alles, ___ du hier siehst, ist alt.', opts: ['was', 'das', 'welches'], a: 'was' },
        { q: 'Die Frau, mit ___ ich gesprochen habe, ist Führerin.', opts: ['der', 'die', 'dem'], a: 'der' },
      ] },
  ],

  sentences: [
    ['Собор сейчас реставрируют.', 'Der Dom wird gerade renoviert.'],
    ['Город был основан в 1158 году.', 'Die Stadt wurde 1158 gegründet.'],
    ['Мост был недавно построен заново.', 'Die Brücke ist vor kurzem neu gebaut worden.'],
    ['Билеты нужно купить заранее.', 'Die Tickets müssen vorher gekauft werden.'],
    ['Здесь не курят.', 'Hier wird nicht geraucht.'],
    ['Музей открыт до шести.', 'Das Museum ist bis sechs geöffnet.'],
    ['Замок был построен итальянским архитектором.', 'Das Schloss wurde von einem italienischen Architekten gebaut.'],
    ['Это собор, который был построен в XIX веке.', 'Das ist der Dom, der im 19. Jahrhundert gebaut wurde.'],
    ['Гостиница, в которой мы живём, находится у реки.', 'Das Hotel, in dem wir wohnen, liegt am Fluss.'],
    ['Туристы, которым я показал дорогу, были из Японии.', 'Die Touristen, denen ich den Weg gezeigt habe, kamen aus Japan.'],
    ['Мужчина, машина которого стоит перед домом, мой сосед.', 'Der Mann, dessen Auto vor dem Haus steht, ist mein Nachbar.'],
    ['Всё, что ты здесь видишь, очень старое.', 'Alles, was du hier siehst, ist sehr alt.'],
    ['Он, наверное, уже в гостинице.', 'Er wird schon im Hotel sein.'],
    ['Она, должно быть, стоит в пробке.', 'Sie muss im Stau stehen.'],
    ['До замка легко добраться на автобусе.', 'Das Schloss ist mit dem Bus leicht erreichbar.'],
    ['Вид невероятный.', 'Die Aussicht ist unglaublich.'],
    ['Старый город был восстановлен после войны.', 'Die Altstadt wurde nach dem Krieg wieder aufgebaut.'],
    ['Фотографировать здесь нельзя.', 'Hier darf nicht fotografiert werden.'],
  ],
});
