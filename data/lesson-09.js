/* Урок 9 · по книге: урок X (In der Buchhandlung). */
COURSE.lesson({
  id: 'L09',
  num: 9,
  title: 'Претерит, местоименные наречия, придаточные',
  intro: 'Präteritum — время рассказа и книг. worauf? — darauf, wofür? — dafür. Придаточные с dass, ob, weil, da: глагол в конец. Наречия на -weise. Тема: книги и чтение.',

  grammar: `
<h3 class="sub">1. Präteritum</h3>
<p>Präteritum — прошедшее время письменного повествования: книги, новости, сказки. Значение то же, что у Perfekt.</p>
<table class="rule small">
  <thead><tr><th></th><th>слабые: основа + -te-</th><th>сильные: новая основа</th><th>смешанные</th></tr></thead>
  <tbody>
    <tr><th>ich</th><td>mach<b>te</b>, arbeit<b>ete</b></td><td><b>kam</b>, <b>las</b></td><td>brach<b>te</b>, dach<b>te</b></td></tr>
    <tr><th>du</th><td>mach<b>test</b></td><td>kam<b>st</b>, las<b>t</b></td><td>brachte<b>st</b></td></tr>
    <tr><th>er/sie/es</th><td>mach<b>te</b></td><td><b>kam</b>, <b>las</b> (без окончания!)</td><td>brach<b>te</b></td></tr>
    <tr><th>wir/sie/Sie</th><td>mach<b>ten</b></td><td>kam<b>en</b>, las<b>en</b></td><td>brachte<b>n</b></td></tr>
    <tr><th>ihr</th><td>mach<b>tet</b></td><td>kam<b>t</b>, las<b>t</b></td><td>brachte<b>t</b></td></tr>
  </tbody>
</table>
<p>У <i>ich</i> и <i>er</i> формы совпадают. Основы сильных глаголов нужно знать — см. раздел <a href="rektion.html">«Сильные глаголы»</a>.
  Отделяемая приставка — в конце: <i>Er <b>stand</b> früh <b>auf</b></i>.</p>

<h3 class="sub">2. Придаточные предложения: dass, ob, weil, da</h3>
<p>В придаточном спрягаемый глагол стоит <b>в самом конце</b>, перед ним — инфинитив/причастие. Отделяемая приставка пишется слитно.</p>
<table class="rule small">
  <tbody>
    <tr><th>dass — что</th><td>Ich weiß, <b>dass</b> das Buch spannend <b>ist</b>.</td></tr>
    <tr><th>ob — ли</th><td>Ich weiß nicht, <b>ob</b> er das Buch schon gelesen <b>hat</b>.</td></tr>
    <tr><th>weil — потому что</th><td>Ich lese viel, <b>weil</b> ich gern Geschichten <b>höre</b>.</td></tr>
    <tr><th>da — так как (известная причина)</th><td><b>Da</b> die Buchhandlung geschlossen <b>war</b>, <b>bestellte</b> ich online.</td></tr>
    <tr><th>косвенный вопрос</th><td>Weißt du, <b>wann</b> der Laden <b>aufmacht</b>?</td></tr>
  </tbody>
</table>
<div class="tip">
  <p>Модальный глагол в придаточном — тоже в конце: <i>…, weil ich heute arbeiten <b>muss</b></i>.</p>
  <p>Придаточное впереди → главное начинается с глагола: <i>Weil es regnete, <b>blieben</b> wir zu Hause.</i></p>
  <p><b>weil</b> (придаточное, глагол в конец) vs <b>denn</b> (главное, порядок прямой) — значение одно.</p>
</div>

<h3 class="sub">3. Местоименные наречия (Pronominaladverbien)</h3>
<p>Если глагол требует предлога (<i>warten auf, sich interessieren für</i>), а речь о <b>предмете или факте</b>, предлог сливается с <b>wo(r)-</b> (вопрос) или <b>da(r)-</b> (ответ). <b>-r-</b> вставляется перед гласной.</p>
<table class="rule small">
  <thead><tr><th>глагол</th><th>вопрос о вещи</th><th>ответ о вещи</th><th>о человеке</th></tr></thead>
  <tbody>
    <tr><td>warten auf</td><td><b>Worauf</b> wartest du?</td><td>Ich warte <b>darauf</b>.</td><td><b>Auf wen</b>? — Auf <b>ihn</b>.</td></tr>
    <tr><td>sich interessieren für</td><td><b>Wofür</b>?</td><td><b>Dafür</b>.</td><td><b>Für wen</b>? — Für <b>sie</b>.</td></tr>
    <tr><td>sprechen über</td><td><b>Worüber</b>?</td><td><b>Darüber</b>.</td><td><b>Über wen</b>? — Über <b>ihn</b>.</td></tr>
    <tr><td>denken an</td><td><b>Woran</b>?</td><td><b>Daran</b>.</td><td><b>An wen</b>? — An <b>dich</b>.</td></tr>
    <tr><td>träumen von</td><td><b>Wovon</b>?</td><td><b>Davon</b>.</td><td><b>Von wem</b>? — Von <b>ihr</b>.</td></tr>
  </tbody>
</table>
<p>da(r)- часто указывает вперёд, на придаточное: <i>Ich freue mich <b>darauf</b>, <b>dass</b> du kommst. Er denkt nicht <b>daran</b>, das Buch zurückzugeben.</i>
  Аналогов в русском нет — переводится «о том, что», «тому, что».</p>

<h3 class="sub">4. Обобщающий определённый артикль</h3>
<p>Определённый артикль может обозначать весь класс предметов: <i><b>Das</b> Buch ist ein Freund des Menschen</i> («Книга — друг человека»), <i><b>Der</b> Mensch ist sterblich</i>.
  Также перед абстрактными понятиями: <i>die Liebe, das Leben, die Natur</i> (англ. без артикля: <i>life, nature</i>).</p>

<h3 class="sub">5. Наречия на -weise</h3>
<p>От существительного: <i>Beispiel → beispiels<b>weise</b></i> (например), <i>Teil → teil<b>weise</b></i> (частично), <i>Ausnahme → ausnahms<b>weise</b></i> (в виде исключения).
  От прилагательного (+ -er-) — оценка говорящего: <i>glücklich<b>erweise</b></i> (к счастью), <i>normaler<b>weise</b></i> (обычно), <i>überraschender<b>weise</b></i> (неожиданно).</p>
`,

  words: [
    { group: 'Книги и чтение', items: [
      ['die Buchhandlung, die Buchhandlungen', 'книжный магазин', 'Die Buchhandlung ist um die Ecke.', 'Книжный магазин за углом.'],
      ['der Roman, die Romane', 'роман', 'Ich lese gerade einen Roman.', 'Я сейчас читаю роман.'],
      ['der Krimi, die Krimis', 'детектив', 'Krimis lese ich am liebsten.', 'Детективы я люблю читать больше всего.'],
      ['der Autor / die Autorin', 'автор', 'Wer ist der Autor des Buches?', 'Кто автор книги?'],
      ['der Schriftsteller, die Schriftsteller', 'писатель', 'Thomas Mann war ein großer Schriftsteller.', 'Томас Манн был великим писателем.'],
      ['die Geschichte, die Geschichten', 'история, рассказ', 'Das Buch erzählt die Geschichte einer Familie.', 'Книга рассказывает историю одной семьи.'],
      ['die Seite, die Seiten', 'страница', 'Das Buch hat 600 Seiten.', 'В книге 600 страниц.'],
      ['das Kapitel, die Kapitel', 'глава', 'Ich habe nur das erste Kapitel gelesen.', 'Я прочитал только первую главу.'],
      ['der Held / die Heldin', 'герой / героиня', 'Der Held des Romans ist ein Arzt.', 'Герой романа — врач.'],
      ['erscheinen (erschien, ist erschienen)', 'выходить (о книге)', 'Das Buch ist 2020 erschienen.', 'Книга вышла в 2020 году.'],
      ['bestellen', 'заказывать', 'Ich bestelle das Buch für Sie.', 'Я закажу эту книгу для вас.'],
      ['ausleihen (lieh aus, ausgeliehen)', 'брать на время (в библиотеке)', 'Ich habe das Buch in der Bibliothek ausgeliehen.', 'Я взял книгу в библиотеке.'],
      ['die Bibliothek, die Bibliotheken', 'библиотека', 'Die Bibliothek ist bis 20 Uhr geöffnet.', 'Библиотека открыта до 20 часов.'],
      ['das Hörbuch, die Hörbücher', 'аудиокнига', 'Im Auto höre ich Hörbücher.', 'В машине я слушаю аудиокниги.'],
      ['spannend', 'захватывающий', 'Das Ende ist sehr spannend.', 'Концовка очень захватывающая.'],
      ['langweilig', 'скучный', 'Der Anfang war etwas langweilig.', 'Начало было немного скучным.'],
      ['handeln von + D', 'быть о (книга, фильм)', 'Wovon handelt der Roman?', 'О чём роман?'],
      ['empfehlen (empfiehlt) + D + A', 'рекомендовать', 'Können Sie mir einen Krimi empfehlen?', 'Можете порекомендовать мне детектив?'],
    ]},
    { group: 'Связки и наречия', items: [
      ['dass', 'что (союз)', 'Ich glaube, dass das Buch dir gefällt.', 'Думаю, что книга тебе понравится.'],
      ['ob', 'ли', 'Weißt du, ob die Buchhandlung offen ist?', 'Знаешь, открыт ли книжный?'],
      ['weil / da', 'потому что / так как', 'Ich lese abends, weil ich tagsüber keine Zeit habe.', 'Я читаю по вечерам, потому что днём нет времени.'],
      ['glücklicherweise', 'к счастью', 'Glücklicherweise hatten sie das Buch noch.', 'К счастью, книга у них ещё была.'],
      ['normalerweise', 'обычно', 'Normalerweise lese ich im Bett.', 'Обычно я читаю в постели.'],
      ['beispielsweise', 'например', 'Ich lese gern Klassiker, beispielsweise Tolstoi.', 'Я люблю классику, например Толстого.'],
      ['teilweise', 'частично', 'Das Buch ist teilweise sehr schwer.', 'Книга местами очень сложная.'],
      ['plötzlich', 'вдруг', 'Plötzlich klingelte das Telefon.', 'Вдруг зазвонил телефон.'],
    ]},
  ],

  text: {
    title: 'Das Buch im Schaufenster',
    paras: [
      ['Jeden Morgen ging Klara auf dem Weg zur Arbeit an einer kleinen Buchhandlung vorbei. Im Schaufenster lag seit Wochen dasselbe Buch: ein dicker Roman mit einem blauen Umschlag.',
        'Каждое утро по дороге на работу Клара проходила мимо маленького книжного магазина. В витрине уже несколько недель лежала одна и та же книга: толстый роман в синей обложке.'],
      ['Eines Tages blieb sie stehen und ging hinein. Der Buchhändler, ein älterer Herr mit Brille, lächelte. „Sie interessieren sich für das Buch im Fenster? Darauf habe ich gewartet.“',
        'Однажды она остановилась и вошла. Продавец, пожилой господин в очках, улыбнулся. «Вас интересует книга в витрине? Этого я и ждал».'],
      ['Er erzählte, dass der Roman von einer Frau handelte, die jeden Tag an einem Laden vorbeiging und sich nie traute, hineinzugehen. Klara lachte. „Und wie endet die Geschichte?“ – „Das verrate ich nicht. Aber ich glaube, dass sie Ihnen gefällt.“',
        'Он рассказал, что роман о женщине, которая каждый день проходила мимо одной лавки и никак не решалась войти. Клара засмеялась. «А чем кончается история?» — «Этого я не скажу. Но думаю, что она вам понравится».'],
      ['Klara kaufte das Buch, obwohl es 28 Euro kostete. Da sie keine Zeit zum Lesen hatte, las sie normalerweise nur in der U-Bahn. Diesmal las sie die ganze Nacht.',
        'Клара купила книгу, хотя она стоила 28 евро. Так как времени на чтение у неё не было, обычно она читала только в метро. В этот раз она читала всю ночь.'],
      ['Am nächsten Morgen ging sie wieder in die Buchhandlung. „Woher wussten Sie, dass mir das Buch gefällt?“, fragte sie. Der alte Herr zuckte mit den Schultern: „Weil Sie jeden Tag stehen geblieben sind.“',
        'На следующее утро она снова пошла в книжный. «Откуда вы знали, что книга мне понравится?» — спросила она. Старик пожал плечами: «Потому что вы каждый день останавливались».'],
    ],
    notes: [
      ['an + D vorbeigehen', 'проходить мимо чего-то'],
      ['stehen bleiben', 'остановиться'],
      ['sich trauen', 'осмеливаться, решаться'],
      ['verraten', 'выдавать (секрет), рассказывать'],
      ['mit den Schultern zucken', 'пожимать плечами'],
    ],
  },

  dialogues: [
    { title: 'В книжном', lines: [
      ['Kundin', 'Entschuldigung, ich suche ein Geschenk für meinen Vater. Er liest gern Krimis.', 'Извините, я ищу подарок для отца. Он любит детективы.'],
      ['Buchhändler', 'Wissen Sie, ob er skandinavische Krimis mag?', 'Вы знаете, нравятся ли ему скандинавские детективы?'],
      ['Kundin', 'Ich glaube schon. Aber er hat schon sehr viele.', 'Думаю, да. Но у него их уже очень много.'],
      ['Buchhändler', 'Dann empfehle ich Ihnen diesen hier. Er ist erst letzte Woche erschienen.', 'Тогда рекомендую вам вот этот. Он вышел только на прошлой неделе.'],
      ['Kundin', 'Wovon handelt er?', 'О чём он?'],
      ['Buchhändler', 'Von einem Kommissar, der in Hamburg einen alten Fall löst. Sehr spannend!', 'О комиссаре, который в Гамбурге раскрывает старое дело. Очень захватывающе!'],
      ['Kundin', 'Gut, den nehme ich. Können Sie ihn als Geschenk einpacken?', 'Хорошо, беру. Можете упаковать как подарок?'],
      ['Buchhändler', 'Natürlich. Und wenn er ihm nicht gefällt, kann er ihn umtauschen.', 'Конечно. А если ему не понравится, он сможет её обменять.'],
    ]},
  ],

  sets: [
    { id: 'prt', type: 'choice', title: 'Präteritum',
      items: [
        { q: 'Gestern ___ ich einen Krimi.', hint: 'lesen', opts: ['las', 'lese', 'lieste'], a: 'las' },
        { q: 'Er ___ um sechs nach Hause.', hint: 'kommen', opts: ['kam', 'kommte', 'kamte'], a: 'kam' },
        { q: 'Wir ___ den ganzen Tag.', hint: 'arbeiten', opts: ['arbeiteten', 'arbeitten', 'arbeiten'], a: 'arbeiteten' },
        { q: 'Sie ___ früh auf.', hint: 'aufstehen', opts: ['stand', 'stehte', 'standte'], a: 'stand' },
        { q: 'Ich ___ an dich.', hint: 'denken', opts: ['dachte', 'denkte', 'dacht'], a: 'dachte' },
        { q: 'Das Kind ___ ein Buch.', hint: 'haben', opts: ['hatte', 'habte', 'hat'], a: 'hatte' },
        { q: 'Plötzlich ___ das Telefon.', hint: 'klingeln', opts: ['klingelte', 'klang', 'klingelt'], a: 'klingelte' },
        { q: 'Er ___ das Buch nicht.', hint: 'finden', opts: ['fand', 'findete', 'fund'], a: 'fand' },
      ] },
    { id: 'conj', type: 'choice', opts: ['dass', 'ob', 'weil'], title: 'dass, ob или weil',
      items: [
        { q: 'Ich weiß, ___ das Buch spannend ist.', a: 'dass' },
        { q: 'Ich weiß nicht, ___ er das Buch gelesen hat.', a: 'ob' },
        { q: 'Ich lese im Bett, ___ ich dabei gut einschlafe.', a: 'weil' },
        { q: 'Frag ihn, ___ er mitkommt.', a: 'ob' },
        { q: 'Es ist schade, ___ du keine Zeit hast.', a: 'dass' },
        { q: 'Sie bleibt zu Hause, ___ sie krank ist.', a: 'weil' },
      ] },
    { id: 'pron', type: 'choice', title: 'wo(r)- / da(r)- или предлог + местоимение',
      items: [
        { q: '___ wartest du? — Auf den Bus.', opts: ['Worauf', 'Auf was', 'Auf wen'], a: 'Worauf' },
        { q: '___ wartest du? — Auf meinen Bruder.', opts: ['Auf wen', 'Worauf', 'Wofür'], a: 'Auf wen' },
        { q: 'Interessierst du dich für Politik? — Nein, ich interessiere mich nicht ___.', opts: ['dafür', 'für sie', 'wofür'], a: 'dafür' },
        { q: '___ handelt das Buch?', opts: ['Wovon', 'Von was', 'Worauf'], a: 'Wovon' },
        { q: 'Denkst du an deine Mutter? — Ja, ich denke oft an ___.', opts: ['sie', 'daran', 'ihr'], a: 'sie' },
        { q: 'Ich freue mich ___, dass du kommst.', opts: ['darauf', 'darüber', 'dafür'], a: ['darauf', 'darüber'], note: 'darauf — если приезд ещё впереди, darüber — если уже приехал.' },
        { q: '___ sprecht ihr? — Über den neuen Roman.', opts: ['Worüber', 'Über wen', 'Darüber'], a: 'Worüber' },
      ] },
    { id: 'order', type: 'order', title: 'Глагол в конце придаточного',
      items: [
        { words: ['Ich', 'weiß,', 'dass', 'er', 'viel', 'liest'], a: 'Ich weiß, dass er viel liest' },
        { words: ['Weißt du,', 'ob', 'der Laden', 'heute', 'aufmacht'], a: 'Weißt du, ob der Laden heute aufmacht' },
        { words: ['Ich', 'lese', 'abends,', 'weil', 'ich', 'tagsüber', 'arbeiten', 'muss'], a: 'Ich lese abends, weil ich tagsüber arbeiten muss' },
        { words: ['Weil', 'es', 'regnete,', 'blieben', 'wir', 'zu Hause'], a: 'Weil es regnete, blieben wir zu Hause' },
        { words: ['Er', 'sagt,', 'dass', 'er', 'das Buch', 'schon', 'gelesen', 'hat'], a: 'Er sagt, dass er das Buch schon gelesen hat' },
      ] },
  ],

  sentences: [
    ['Вчера я читал всю ночь.', 'Gestern las ich die ganze Nacht.'],
    ['Он пришёл домой поздно и сразу лёг спать.', 'Er kam spät nach Hause und ging sofort ins Bett.'],
    ['Я знаю, что эта книга очень интересная.', 'Ich weiß, dass das Buch sehr interessant ist.'],
    ['Ты не знаешь, открыт ли книжный в воскресенье?', 'Weißt du, ob die Buchhandlung am Sonntag geöffnet ist?'],
    ['Я читаю в метро, потому что дома нет времени.', 'Ich lese in der U-Bahn, weil ich zu Hause keine Zeit habe.'],
    ['Так как магазин был закрыт, я заказал книгу онлайн.', 'Da der Laden geschlossen war, bestellte ich das Buch online.'],
    ['О чём этот роман?', 'Wovon handelt der Roman?'],
    ['Чего ты ждёшь? — Я жду автобуса.', 'Worauf wartest du? Ich warte auf den Bus.'],
    ['Я этим не интересуюсь.', 'Ich interessiere mich nicht dafür.'],
    ['Я рад, что ты пришёл.', 'Ich freue mich, dass du gekommen bist.'],
    ['Можете порекомендовать мне хороший детектив?', 'Können Sie mir einen guten Krimi empfehlen?'],
    ['Книга вышла в прошлом году.', 'Das Buch ist letztes Jahr erschienen.'],
    ['Я взял эту книгу в библиотеке.', 'Ich habe das Buch in der Bibliothek ausgeliehen.'],
    ['К счастью, у них была ещё одна книга.', 'Glücklicherweise hatten sie noch ein Buch.'],
    ['Обычно я читаю перед сном.', 'Normalerweise lese ich vor dem Schlafen.'],
    ['Вдруг зазвонил телефон.', 'Plötzlich klingelte das Telefon.'],
    ['Я думаю о том, что ты сказал.', 'Ich denke daran, was du gesagt hast.'],
    ['Начало было скучным, но конец очень захватывающий.', 'Der Anfang war langweilig, aber das Ende ist sehr spannend.'],
  ],
});
