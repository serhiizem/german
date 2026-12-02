/* Урок 3 · по книге: урок IV (Ein Brief). */
COURSE.lesson({
  id: 'L03',
  num: 3,
  title: 'Дательный падеж',
  intro: 'Dativ существительных и местоимений, порядок двух дополнений, предлоги с Dativ, kennen или wissen, приставка un-. Тема: письма и сообщения.',

  grammar: `
<h3 class="sub">1. Dativ: кому? чему? где? (с предлогами)</h3>
<p>Dativ — косвенное дополнение (<b>кому</b> дают, показывают, объясняют) и падеж после ряда предлогов и глаголов.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody>
    <tr><th>Nom</th><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / —</td></tr>
    <tr><th>Akk</th><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die / —</td></tr>
    <tr><th>Dat</th><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den</b> + сущ. на <b>-n</b></td></tr>
  </tbody>
</table>
<div class="tip">
  <p><b>Мн. ч. Dativ</b>: существительное получает <b>-n</b>, если его ещё нет и оно не на -s: <i>die Kinder → den Kinder<b>n</b>, die Freunde → den Freunde<b>n</b></i>, но <i>den Frauen, den Autos</i>.</p>
  <p>Притяжательные и kein — как ein: <i>meinem Vater, meiner Mutter, meinen Eltern, keinem Menschen</i>.</p>
  <p><b>n-склонение</b>: <i>dem Studenten, dem Kollegen, dem Herrn</i>.</p>
</div>

<h3 class="sub">2. Личные местоимения во всех падежах</h3>
<table class="rule small">
  <thead><tr><th>Nom</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie / Sie</td></tr></thead>
  <tbody>
    <tr><th>Akk</th><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr>
    <tr><th>Dat</th><td><b>mir</b></td><td><b>dir</b></td><td><b>ihm</b></td><td><b>ihr</b></td><td><b>ihm</b></td><td>uns</td><td>euch</td><td><b>ihnen / Ihnen</b></td></tr>
  </tbody>
</table>

<h3 class="sub">3. Порядок двух дополнений</h3>
<table class="rule small">
  <thead><tr><th>случай</th><th>порядок</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td>оба — существительные</td><td><b>Dat → Akk</b></td><td>Ich schreibe <b>meiner Freundin</b> <b>einen Brief</b>.</td></tr>
    <tr><td>одно местоимение</td><td>местоимение раньше</td><td>Ich schreibe <b>ihr</b> einen Brief. / Ich schreibe <b>ihn</b> meiner Freundin.</td></tr>
    <tr><td>оба — местоимения</td><td><b>Akk → Dat</b></td><td>Ich schreibe <b>ihn</b> <b>ihr</b>.</td></tr>
  </tbody>
</table>
<p class="cmp">Мнемоника: существительные — «кому, потом что»; местоимения — короткое и «что» впереди. Как в английском <i>give him the book / give it to him</i>.</p>

<h3 class="sub">4. Предлоги с Dativ</h3>
<p><b>aus</b> (из), <b>bei</b> (у, при), <b>mit</b> (с; на транспорте), <b>nach</b> (после; в город), <b>seit</b> (с — о времени), <b>von</b> (от, о), <b>zu</b> (к), <b>gegenüber</b> (напротив), <b>außer</b> (кроме), <b>ab</b> (начиная с).
  Слияния: <i>beim, vom, zum, zur</i>.</p>
<div class="tip warn">
  <p><b>seit + Präsens</b> = «уже … (и до сих пор)»: <i>Ich wohne <b>seit</b> zwei Jahren hier</i> — «Я живу здесь уже два года». В английском — Present Perfect (<i>I have lived</i>), в немецком — Präsens!</p>
  <p><b>mit</b> + транспорт: <i>mit dem Bus, mit dem Zug</i> — русское «на автобусе».</p>
</div>

<h3 class="sub">5. Глаголы с Dativ</h3>
<p>Многие глаголы требуют Dativ там, где по-русски винительный или другой падеж:
  <i>helfen</i> (помогать кому), <i>danken</i> (благодарить кого!), <i>gratulieren</i> (поздравлять кого!), <i>gefallen, gehören, antworten, folgen, glauben</i> (верить кому).
  Все они — в разделе <a href="rektion.html?sec=r-dat">«Глаголы + Dativ»</a>.</p>
<p><b>gefallen, schmecken, gehören, fehlen</b> строятся «наоборот», как русское «нравиться»: <i>Das Buch gefällt <b>mir</b></i> — «Книга нравится мне».</p>

<h3 class="sub">6. kennen или wissen</h3>
<p><b>kennen</b> + существительное = быть знакомым, знать кого-то/что-то (<i>Ich kenne den Mann, die Stadt, das Buch</i>).
  <b>wissen</b> = знать факт; с придаточным, местоимением das/es/alles/nichts (<i>Ich weiß, wo er wohnt. Das weiß ich nicht.</i>).
  Спряжение wissen: ich weiß, du weißt, er weiß, wir wissen, ihr wisst, sie wissen.</p>
<p class="cmp">Как французское <i>connaître / savoir</i>. В английском оба — <i>know</i>.</p>

<h3 class="sub">7. Приставка un-</h3>
<p>Отрицание у прилагательных и существительных, как русское «не-/без-»: <i>bekannt → <b>un</b>bekannt, möglich → <b>un</b>möglich, das Glück → das <b>Un</b>glück, die Ruhe → die <b>Un</b>ruhe</i>. Ударение — на un-.</p>
`,

  words: [
    { group: 'Письма и сообщения', items: [
      ['der Brief, die Briefe', 'письмо', 'Ich schreibe meiner Oma einen Brief.', 'Я пишу бабушке письмо.'],
      ['die Nachricht, die Nachrichten', 'сообщение; новость', 'Ich schicke dir gleich eine Nachricht.', 'Сейчас пришлю тебе сообщение.'],
      ['die E-Mail, die E-Mails', 'электронное письмо', 'Haben Sie meine E-Mail bekommen?', 'Вы получили моё письмо?'],
      ['die Postkarte, die Postkarten', 'открытка', 'Wir schicken euch eine Postkarte aus Rom.', 'Мы пришлём вам открытку из Рима.'],
      ['die Adresse, die Adressen', 'адрес', 'Gib mir bitte deine Adresse.', 'Дай мне, пожалуйста, свой адрес.'],
      ['der Absender ↔ der Empfänger', 'отправитель ↔ получатель', 'Der Absender steht oben links.', 'Отправитель указывается вверху слева.'],
      ['das Paket, die Pakete', 'посылка', 'Das Paket kommt morgen.', 'Посылка придёт завтра.'],
      ['der Umschlag, die Umschläge', 'конверт', 'Steck den Brief in den Umschlag.', 'Положи письмо в конверт.'],
      ['die Briefmarke, die Briefmarken', 'почтовая марка', 'Ich brauche eine Briefmarke.', 'Мне нужна марка.'],
      ['der Gruß, die Grüße', 'привет', 'Viele Grüße an deine Eltern!', 'Большой привет твоим родителям!'],
      ['Liebe Anna, … / Lieber Paul, …', 'Дорогая Анна / Дорогой Пауль (в письме)', 'Lieber Paul, danke für deinen Brief!', 'Дорогой Пауль, спасибо за письмо!'],
      ['Sehr geehrte Frau …, / Sehr geehrter Herr …,', 'Уважаемая / Уважаемый (офиц.)', 'Sehr geehrter Herr Krüger, …', 'Уважаемый господин Крюгер, …'],
      ['Mit freundlichen Grüßen', 'С уважением (подпись)', '', ''],
      ['der Freund / die Freundin', 'друг / подруга; парень / девушка', 'Das ist mein Freund Max.', 'Это мой друг Макс.'],
    ]},
    { group: 'Глаголы', items: [
      ['schicken', 'посылать, отправлять', 'Schick mir die Fotos!', 'Пришли мне фото!'],
      ['bekommen', 'получать (не «become»!)', 'Ich bekomme viele E-Mails.', 'Я получаю много писем.'],
      ['schreiben', 'писать', 'Schreibst du mir?', 'Напишешь мне?'],
      ['erzählen', 'рассказывать', 'Erzähl mir von deinem Urlaub!', 'Расскажи мне о своём отпуске!'],
      ['zeigen', 'показывать', 'Ich zeige dir die Stadt.', 'Я покажу тебе город.'],
      ['gefallen (gefällt)', 'нравиться (+ D)', 'Berlin gefällt mir sehr.', 'Берлин мне очень нравится.'],
      ['gehören', 'принадлежать (+ D)', 'Das Handy gehört meiner Schwester.', 'Телефон принадлежит моей сестре.'],
      ['danken', 'благодарить (+ D)', 'Ich danke dir für deinen Brief.', 'Благодарю тебя за письмо.'],
      ['wissen (weiß)', 'знать (факт)', 'Weißt du, wo er wohnt?', 'Ты знаешь, где он живёт?'],
      ['kennen', 'знать (быть знакомым)', 'Ich kenne seine Frau nicht.', 'Я не знаком с его женой.'],
      ['sich freuen', 'радоваться', 'Ich freue mich sehr.', 'Я очень рад.'],
      ['vermissen', 'скучать по (+ A!)', 'Ich vermisse dich.', 'Я скучаю по тебе.'],
    ]},
    { group: 'Прочее', items: [
      ['bald', 'скоро', 'Schreib bald!', 'Пиши скорее!'],
      ['leider', 'к сожалению', 'Ich habe leider keine Zeit.', 'У меня, к сожалению, нет времени.'],
      ['endlich', 'наконец', 'Endlich ist der Brief da!', 'Наконец-то письмо пришло!'],
      ['unbekannt', 'неизвестный', 'Der Absender ist unbekannt.', 'Отправитель неизвестен.'],
      ['unmöglich', 'невозможный', 'Das ist unmöglich!', 'Это невозможно!'],
      ['unglücklich', 'несчастный', 'Er ist unglücklich verliebt.', 'Он несчастно влюблён.'],
      ['seit', 'с, уже (о времени, + D)', 'Seit einer Woche regnet es.', 'Уже неделю идёт дождь.'],
    ]},
  ],

  text: {
    title: 'Ein Brief aus Leipzig',
    paras: [
      ['Liebe Oma, seit zwei Monaten wohne ich jetzt in Leipzig, und endlich habe ich Zeit, dir einen richtigen Brief zu schreiben – nicht nur eine Nachricht.',
        'Дорогая бабушка, вот уже два месяца я живу в Лейпциге, и наконец у меня есть время написать тебе настоящее письмо — а не просто сообщение.'],
      ['Die Stadt gefällt mir sehr. Ich wohne bei einer Familie mit zwei Kindern. Die Kinder helfen mir mit der Sprache, und ich helfe ihnen bei den Hausaufgaben in Mathe.',
        'Город мне очень нравится. Я живу у семьи с двумя детьми. Дети помогают мне с языком, а я помогаю им с домашкой по математике.'],
      ['Mein Büro liegt gegenüber dem Bahnhof. Ich fahre mit der Straßenbahn zur Arbeit, nach der Arbeit gehe ich oft mit einer Kollegin zum Sport. Sie kommt aus Spanien und kennt die Stadt auch noch nicht gut.',
        'Мой офис находится напротив вокзала. На работу я езжу на трамвае, после работы часто хожу с коллегой на спорт. Она из Испании и тоже ещё плохо знает город.'],
      ['Weißt du, was ich am meisten vermisse? Deinen Apfelkuchen! Hier gibt es viele Bäckereien, aber keinen Kuchen wie deinen. Schickst du mir das Rezept?',
        'Знаешь, по чему я скучаю больше всего? По твоему яблочному пирогу! Здесь много пекарен, но нет пирога, как у тебя. Пришлёшь мне рецепт?'],
      ['Ich danke dir für dein Paket. Die Socken passen mir perfekt, und das Foto von euch steht jetzt auf meinem Schreibtisch. Grüß bitte Opa und Tante Vera von mir! Ich rufe euch am Sonntag an. Deine Marina',
        'Спасибо тебе за посылку. Носки мне как раз, а ваше фото теперь стоит у меня на столе. Передай, пожалуйста, привет дедушке и тёте Вере! Позвоню вам в воскресенье. Твоя Марина'],
    ],
    notes: [
      ['bei einer Familie wohnen', 'жить у семьи'],
      ['zur Arbeit fahren', 'ехать на работу (zu der → zur)'],
      ['am meisten', 'больше всего'],
      ['es gibt + A', 'есть, имеется (es gibt keinen Kuchen)'],
      ['Grüß … von mir!', 'Передай … привет от меня!'],
    ],
  },

  dialogues: [
    { title: 'На почте', lines: [
      ['Kunde', 'Guten Tag, ich möchte dieses Paket nach Kanada schicken.', 'Добрый день, я хотел бы отправить эту посылку в Канаду.'],
      ['Mitarbeiterin', 'Gern. Legen Sie es bitte auf die Waage. Fünf Kilo – das kostet 49 Euro.', 'Пожалуйста. Положите её на весы. Пять килограммов — это 49 евро.'],
      ['Kunde', 'Wie lange braucht das Paket?', 'Сколько идёт посылка?'],
      ['Mitarbeiterin', 'Etwa zwei Wochen. Was ist im Paket?', 'Около двух недель. Что в посылке?'],
      ['Kunde', 'Bücher und Kleidung. Ein Geschenk für meine Tante.', 'Книги и одежда. Подарок для тёти.'],
      ['Mitarbeiterin', 'Dann füllen Sie bitte dieses Formular aus. Schreiben Sie hier den Empfänger und hier den Absender.', 'Тогда заполните, пожалуйста, этот бланк. Здесь напишите получателя, а здесь — отправителя.'],
      ['Kunde', 'Und ich brauche noch zwei Briefmarken für Postkarten.', 'И мне ещё нужны две марки для открыток.'],
      ['Mitarbeiterin', 'Bitte schön. Zusammen 51 Euro 90.', 'Пожалуйста. Вместе 51 евро 90.'],
    ]},
  ],

  sets: [
    { id: 'dat', type: 'choice', title: 'Артикль в Dativ',
      items: [
        { q: 'Ich schreibe ___ Oma eine Postkarte.', opts: ['der', 'die', 'dem'], a: 'der' },
        { q: 'Er hilft ___ Vater im Garten.', opts: ['dem', 'den', 'der'], a: 'dem' },
        { q: 'Wir danken ___ Kindern.', opts: ['den', 'die', 'dem'], a: 'den' },
        { q: 'Das Buch gehört ___ Studenten.', opts: ['dem', 'der', 'den'], a: 'dem' },
        { q: 'Sie zeigt ___ Gästen die Wohnung.', opts: ['den', 'die', 'der'], a: 'den' },
        { q: 'Ich wohne bei ___ Freundin.', opts: ['einer', 'einem', 'eine'], a: 'einer' },
        { q: 'Er kommt aus ___ Büro.', opts: ['dem', 'das', 'der'], a: 'dem' },
        { q: 'Wir sprechen mit ___ Lehrer.', opts: ['unserem', 'unseren', 'unser'], a: 'unserem' },
        { q: 'Die Kinder spielen mit ___ Freunden.', opts: ['ihren', 'ihrem', 'ihre'], a: 'ihren' },
      ] },
    { id: 'pron', type: 'choice', title: 'Местоимения в Dativ и Akkusativ',
      items: [
        { q: 'Kannst du ___ helfen?', hint: 'мне', opts: ['mir', 'mich', 'ich'], a: 'mir' },
        { q: 'Ich danke ___.', hint: 'тебе', opts: ['dir', 'dich', 'du'], a: 'dir' },
        { q: 'Das gehört ___.', hint: 'ему', opts: ['ihm', 'ihn', 'er'], a: 'ihm' },
        { q: 'Wie gefällt ___ die Stadt?', hint: 'ей', opts: ['ihr', 'sie', 'ihnen'], a: 'ihr' },
        { q: 'Ich schicke ___ eine Nachricht.', hint: 'вам (Sie)', opts: ['Ihnen', 'Sie', 'euch'], a: 'Ihnen' },
        { q: 'Ich vermisse ___.', hint: 'тебя', opts: ['dich', 'dir', 'du'], a: 'dich', note: 'vermissen + Akkusativ.' },
        { q: 'Die Kinder? Ich erzähle ___ eine Geschichte.', opts: ['ihnen', 'sie', 'ihr'], a: 'ihnen' },
        { q: 'Wir gratulieren ___ zum Geburtstag.', hint: 'ему', opts: ['ihm', 'ihn', 'sein'], a: 'ihm' },
      ] },
    { id: 'kw', type: 'choice', opts: ['kenne', 'weiß'], title: 'kennen или wissen',
      items: [
        { q: 'Ich ___ seine Adresse nicht.', a: ['weiß', 'kenne'], note: 'Адрес можно и «знать» (wissen), и «быть знакомым» (kennen) — оба верны.' },
        { q: 'Ich ___ den Mann nicht.', a: 'kenne' },
        { q: 'Ich ___ nicht, wo er wohnt.', a: 'weiß' },
        { q: 'Ich ___ diese Stadt sehr gut.', a: 'kenne' },
        { q: 'Das ___ ich schon.', a: 'weiß' },
        { q: 'Ich ___ das Buch, aber den Titel weiß ich nicht mehr.', a: 'kenne' },
        { q: 'Ich ___, dass du Recht hast.', a: 'weiß' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок дополнений',
      help: 'Два существительных: Dat → Akk. Два местоимения: Akk → Dat. Местоимение всегда раньше существительного.',
      items: [
        { words: ['Ich', 'schreibe', 'meiner Freundin', 'einen Brief'], a: 'Ich schreibe meiner Freundin einen Brief' },
        { words: ['Ich', 'schreibe', 'ihr', 'einen Brief'], a: 'Ich schreibe ihr einen Brief' },
        { words: ['Ich', 'schreibe', 'ihn', 'ihr'], a: 'Ich schreibe ihn ihr' },
        { words: ['Er', 'zeigt', 'den Gästen', 'die Stadt'], a: 'Er zeigt den Gästen die Stadt' },
        { words: ['Er', 'zeigt', 'sie', 'den Gästen'], a: 'Er zeigt sie den Gästen' },
        { words: ['Gib', 'es', 'mir', 'bitte'], a: 'Gib es mir bitte' },
      ] },
    { id: 'prep', type: 'choice', opts: ['aus', 'bei', 'mit', 'nach', 'seit', 'von', 'zu'], title: 'Предлоги с Dativ',
      items: [
        { q: 'Ich fahre ___ dem Zug.', a: 'mit' },
        { q: 'Er wohnt ___ seinen Eltern.', a: 'bei' },
        { q: '___ einem Jahr lerne ich Deutsch.', a: 'seit' },
        { q: 'Das ist ein Brief ___ meiner Oma.', a: 'von' },
        { q: 'Sie kommt ___ Spanien.', a: 'aus' },
        { q: '___ der Arbeit gehe ich zum Sport.', a: 'nach' },
        { q: 'Ich gehe heute ___ meiner Freundin.', a: 'zu' },
      ] },
  ],

  sentences: [
    ['Я пишу бабушке письмо.', 'Ich schreibe meiner Oma einen Brief.'],
    ['Пришли мне фото!', 'Schick mir die Fotos!'],
    ['Город мне очень нравится.', 'Die Stadt gefällt mir sehr.'],
    ['Кому принадлежит эта сумка?', 'Wem gehört die Tasche?'],
    ['Я благодарю вас за помощь.', 'Ich danke Ihnen für die Hilfe.'],
    ['Помоги мне, пожалуйста!', 'Hilf mir bitte!'],
    ['Я покажу тебе город.', 'Ich zeige dir die Stadt.'],
    ['Я его тебе покажу.', 'Ich zeige ihn dir.'],
    ['Ты знаешь, где он живёт?', 'Weißt du, wo er wohnt?'],
    ['Я не знаком с его женой.', 'Ich kenne seine Frau nicht.'],
    ['Я живу здесь уже два года.', 'Ich wohne seit zwei Jahren hier.'],
    ['Я езжу на работу на трамвае.', 'Ich fahre mit der Straßenbahn zur Arbeit.'],
    ['После работы я иду к другу.', 'Nach der Arbeit gehe ich zu meinem Freund.'],
    ['Мой офис напротив вокзала.', 'Mein Büro liegt gegenüber dem Bahnhof.'],
    ['Расскажи мне о своей поездке!', 'Erzähl mir von deiner Reise!'],
    ['Я скучаю по тебе.', 'Ich vermisse dich.'],
    ['Это невозможно!', 'Das ist unmöglich!'],
    ['Передай от меня привет родителям!', 'Grüß deine Eltern von mir!'],
  ],
});
