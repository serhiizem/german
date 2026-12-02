/* Урок 5 · по книге: урок VI (Peters freier Tag). */
COURSE.lesson({
  id: 'L05',
  num: 5,
  title: 'Возвратные глаголы и перфект',
  intro: 'sich-глаголы (в Akkusativ и Dativ), Perfekt — главное разговорное прошедшее время: haben или sein, все типы Partizip II. Субстантивация инфинитива (das Lesen, beim Essen). Тема: распорядок дня и выходной.',

  grammar: `
<h3 class="sub">1. Возвратные глаголы</h3>
<p>Русское «-ся» в немецком — отдельное местоимение <b>sich</b>, которое меняется по лицам:</p>
<table class="rule small">
  <thead><tr><th></th><th>ich</th><th>du</th><th>er/sie/es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr></thead>
  <tbody>
    <tr><th>Akk</th><td>mich</td><td>dich</td><td><b>sich</b></td><td>uns</td><td>euch</td><td><b>sich</b></td></tr>
    <tr><th>Dat</th><td><b>mir</b></td><td><b>dir</b></td><td><b>sich</b></td><td>uns</td><td>euch</td><td><b>sich</b></td></tr>
  </tbody>
</table>
<p><i>Ich wasche <b>mich</b></i> — я моюсь. Если есть ещё прямое дополнение, sich уходит в Dativ: <i>Ich wasche <b>mir</b> die Hände</i> — я мою (себе) руки.
  <i>Ich putze <b>mir</b> die Zähne. Ich ziehe <b>mich</b> an. Ich ziehe <b>mir</b> die Jacke an.</i></p>
<div class="tip warn">
  <p>Возвратность не всегда совпадает с русской: <i>sich erholen</i> — отдыхать, <i>sich beeilen</i> — спешить, <i>sich setzen</i> — садиться (но и русское «садиться» возвратное),
    <i>sich interessieren für</i> — интересоваться; и наоборот: <i>lernen</i> — учиться, <i>beginnen</i> — начинаться, <i>lachen</i> — смеяться (без sich!).</p>
</div>
<p><b>Место sich</b>: сразу после спрягаемого глагола, но после местоимения-подлежащего при инверсии: <i>Heute ziehe ich <b>mich</b> warm an. Heute zieht <b>sich</b> mein Bruder warm an</i> (sich может стоять и перед существительным-подлежащим).</p>

<h3 class="sub">2. Perfekt: образование</h3>
<p>Perfekt = <b>haben / sein</b> (на 2-м месте) + <b>Partizip II</b> (в конце — рамка). Это основное прошедшее время устной речи:
  по-русски «я сделал / делал», по-английски и <i>I did</i>, и <i>I have done</i>.</p>
<table class="rule small">
  <thead><tr><th>тип</th><th>Partizip II</th><th>примеры</th></tr></thead>
  <tbody>
    <tr><th>слабые</th><td><b>ge-</b>…<b>-(e)t</b></td><td>machen → gemacht, arbeiten → gearbeitet, kaufen → gekauft</td></tr>
    <tr><th>сильные</th><td><b>ge-</b>…<b>-en</b> (часто меняется корень)</td><td>schreiben → geschrieben, finden → gefunden, sehen → gesehen</td></tr>
    <tr><th>смешанные</th><td>ge-…-t + смена корня</td><td>bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst</td></tr>
    <tr><th>отделяемая приставка</th><td>ge — внутри</td><td>aufstehen → auf<b>ge</b>standen, einkaufen → ein<b>ge</b>kauft</td></tr>
    <tr><th>неотделяемая приставка</th><td><b>без ge-</b></td><td>besuchen → besucht, verstehen → verstanden, erzählen → erzählt</td></tr>
    <tr><th>на -ieren</th><td><b>без ge-</b></td><td>studieren → studiert, telefonieren → telefoniert</td></tr>
  </tbody>
</table>

<h3 class="sub">3. haben или sein?</h3>
<p>Большинство — с <b>haben</b>. С <b>sein</b>:</p>
<ul>
  <li>движение из точки в точку без прямого дополнения: <i>gehen, fahren, fliegen, kommen, laufen, reisen, aufstehen</i>;</li>
  <li>смена состояния: <i>aufwachen, einschlafen, werden, sterben, wachsen</i>;</li>
  <li>а также <i>sein, bleiben, passieren / geschehen, begegnen, gelingen</i>.</li>
</ul>
<p><i>Ich <b>bin</b> nach Berlin gefahren</i>, но <i>Ich <b>habe</b> das Auto in die Garage gefahren</i> (есть прямое дополнение — haben).
  Возвратные — всегда с haben: <i>Ich <b>habe</b> mich gut erholt</i>.</p>
<p class="cmp">Порядок: <i>Gestern <b>bin</b> ich um sieben <b>aufgestanden</b></i>. В вопросе: <i><b>Hast</b> du gut <b>geschlafen</b>?</i></p>

<h3 class="sub">4. Perfekt или Präteritum?</h3>
<p>В разговоре — Perfekt почти для всех глаголов. Präteritum в устной речи — только у <i>sein (war), haben (hatte)</i>, модальных (konnte, musste) и
  нескольких частых (es gab, ich dachte, ich wusste). В письменных рассказах и книгах — Präteritum (урок 9).</p>

<h3 class="sub">5. Субстантивация инфинитива</h3>
<p>Любой инфинитив можно сделать существительным среднего рода: <i>das Lesen</i> (чтение), <i>das Essen</i> (еда), <i>das Aufstehen</i> (подъём).
  Частые конструкции: <b>beim</b> + Inf (во время), <b>zum</b> + Inf (для), <i>Beim Frühstück lese ich Zeitung. Ich brauche Ruhe zum Arbeiten. Das Rauchen ist hier verboten.</i></p>
`,

  words: [
    { group: 'Распорядок дня', items: [
      ['aufwachen (ist aufgewacht)', 'просыпаться', 'Heute bin ich früh aufgewacht.', 'Сегодня я рано проснулся.'],
      ['aufstehen (ist aufgestanden)', 'вставать', 'Am Sonntag stehe ich spät auf.', 'В воскресенье я встаю поздно.'],
      ['sich waschen (wäscht)', 'умываться', 'Er wäscht sich mit kaltem Wasser.', 'Он умывается холодной водой.'],
      ['sich die Zähne putzen', 'чистить зубы', 'Hast du dir die Zähne geputzt?', 'Ты почистил зубы?'],
      ['sich anziehen ↔ sich ausziehen', 'одеваться ↔ раздеваться', 'Zieh dich warm an!', 'Оденься тепло!'],
      ['sich rasieren', 'бриться', 'Er rasiert sich jeden Morgen.', 'Он бреется каждое утро.'],
      ['frühstücken', 'завтракать', 'Wir haben auf dem Balkon gefrühstückt.', 'Мы завтракали на балконе.'],
      ['sich beeilen', 'торопиться', 'Beeil dich, der Bus kommt!', 'Поторопись, автобус идёт!'],
      ['einkaufen (hat eingekauft)', 'делать покупки', 'Ich habe für das Wochenende eingekauft.', 'Я закупился на выходные.'],
      ['kochen', 'готовить', 'Heute koche ich für alle.', 'Сегодня я готовлю для всех.'],
      ['sich ausruhen', 'отдыхать (передохнуть)', 'Nach der Arbeit ruhe ich mich aus.', 'После работы я отдыхаю.'],
      ['einschlafen (ist eingeschlafen)', 'засыпать', 'Ich bin vor dem Fernseher eingeschlafen.', 'Я уснул перед телевизором.'],
      ['ins Bett gehen', 'ложиться спать', 'Gestern bin ich um elf ins Bett gegangen.', 'Вчера я лёг в одиннадцать.'],
    ]},
    { group: 'Свободное время', items: [
      ['der freie Tag', 'выходной день', 'Morgen habe ich einen freien Tag.', 'Завтра у меня выходной.'],
      ['das Wochenende, die Wochenenden', 'выходные', 'Was hast du am Wochenende gemacht?', 'Что ты делал на выходных?'],
      ['sich erholen', 'отдыхать, восстанавливаться', 'Ich habe mich gut erholt.', 'Я хорошо отдохнул.'],
      ['sich treffen (trifft)', 'встречаться', 'Wir haben uns im Café getroffen.', 'Мы встретились в кафе.'],
      ['sich unterhalten', 'беседовать', 'Wir haben uns lange unterhalten.', 'Мы долго беседовали.'],
      ['spazieren gehen', 'гулять', 'Wir sind im Park spazieren gegangen.', 'Мы гуляли в парке.'],
      ['fernsehen (sieht fern)', 'смотреть телевизор', 'Abends sehe ich selten fern.', 'По вечерам я редко смотрю телевизор.'],
      ['sich langweilen', 'скучать (от безделья)', 'Ich langweile mich nie.', 'Мне никогда не бывает скучно.'],
      ['sich freuen auf + A', 'с нетерпением ждать', 'Ich freue mich auf das Wochenende.', 'Жду не дождусь выходных.'],
      ['sich interessieren für + A', 'интересоваться', 'Er interessiert sich für Fußball.', 'Он интересуется футболом.'],
      ['das Lesen / das Kochen', 'чтение / готовка', 'Beim Kochen höre ich Musik.', 'Когда готовлю, слушаю музыку.'],
    ]},
    { group: 'Время', items: [
      ['gestern / vorgestern', 'вчера / позавчера', 'Gestern war ich zu Hause.', 'Вчера я был дома.'],
      ['früh ↔ spät', 'рано ↔ поздно', 'Ich bin spät nach Hause gekommen.', 'Я поздно пришёл домой.'],
      ['morgens / abends', 'по утрам / по вечерам', 'Morgens trinke ich Kaffee.', 'По утрам я пью кофе.'],
      ['zuerst – dann – danach – zum Schluss', 'сначала – потом – после этого – в конце', 'Zuerst habe ich gefrühstückt, dann bin ich joggen gegangen.', 'Сначала я позавтракал, потом пошёл на пробежку.'],
      ['den ganzen Tag', 'весь день', 'Ich habe den ganzen Tag geschlafen.', 'Я весь день спал.'],
    ]},
  ],

  text: {
    title: 'Peters freier Tag',
    paras: [
      ['Am Mittwoch hatte Peter endlich einen freien Tag. Er ist nicht um sechs aufgestanden wie sonst, sondern erst um neun. Er hat sich geduscht, sich nicht rasiert und in Ruhe gefrühstückt.',
        'В среду у Петера наконец был выходной. Он встал не в шесть, как обычно, а только в девять. Принял душ, не стал бриться и спокойно позавтракал.'],
      ['Beim Frühstück hat er die Zeitung gelesen – nicht auf dem Handy, sondern auf Papier. Dann hat er seine Schwester angerufen. Sie haben sich fast eine Stunde unterhalten.',
        'За завтраком он читал газету — не в телефоне, а бумажную. Потом позвонил сестре. Они проболтали почти час.'],
      ['Mittags ist Peter in die Stadt gefahren. Er hat sich ein neues Hemd gekauft und ist durch die Altstadt spaziert. Im Café am Markt hat er zufällig einen alten Schulfreund getroffen.',
        'Днём Петер поехал в город. Он купил себе новую рубашку и погулял по старому городу. В кафе на рынке он случайно встретил старого школьного друга.'],
      ['Am Abend hat Peter gekocht – zum ersten Mal seit Wochen. Das Kochen hat ihm Spaß gemacht, das Essen war … nicht schlecht. Danach hat er sich aufs Sofa gelegt und ist beim Fernsehen eingeschlafen.',
        'Вечером Петер готовил — впервые за несколько недель. Готовить ему понравилось, еда получилась… неплохой. После этого он улёгся на диван и уснул перед телевизором.'],
      ['Um Mitternacht ist er aufgewacht und hat sich gefragt: „Was habe ich heute eigentlich gemacht?“ Nicht viel – und genau das war perfekt.',
        'В полночь он проснулся и спросил себя: «А что я, собственно, сегодня сделал?» Немного — и именно это было идеально.'],
    ],
    notes: [
      ['wie sonst', 'как обычно'],
      ['nicht …, sondern …', 'не …, а …'],
      ['zufällig', 'случайно'],
      ['Spaß machen + D', 'доставлять удовольствие: Das macht mir Spaß.'],
      ['zum ersten Mal', 'впервые'],
      ['sich fragen', 'спрашивать себя, задаваться вопросом'],
    ],
  },

  dialogues: [
    { title: 'Как прошли выходные?', lines: [
      ['Lena', 'Hallo Max! Wie war dein Wochenende?', 'Привет, Макс! Как прошли выходные?'],
      ['Max', 'Super! Am Samstag sind wir in die Berge gefahren und gewandert.', 'Отлично! В субботу мы поехали в горы и ходили в поход.'],
      ['Lena', 'Wie schön! Wart ihr lange unterwegs?', 'Как здорово! Долго были в пути?'],
      ['Max', 'Sechs Stunden. Am Abend bin ich sofort eingeschlafen. Und du, was hast du gemacht?', 'Шесть часов. Вечером я сразу уснул. А ты что делала?'],
      ['Lena', 'Nichts Besonderes. Ich habe mich ausgeruht, ein Buch gelesen und meine Eltern besucht.', 'Ничего особенного. Отдыхала, читала книгу и навещала родителей.'],
      ['Max', 'Klingt auch gut. Hast du dich erholt?', 'Тоже звучит неплохо. Отдохнула?'],
      ['Lena', 'Ja, total. Aber heute bin ich schon wieder um sechs aufgestanden.', 'Да, полностью. Но сегодня я уже снова встала в шесть.'],
    ]},
  ],

  sets: [
    { id: 'sich', type: 'choice', title: 'Возвратное местоимение',
      items: [
        { q: 'Ich wasche ___ jeden Morgen kalt.', opts: ['mich', 'mir', 'sich'], a: 'mich' },
        { q: 'Ich wasche ___ die Hände.', opts: ['mir', 'mich', 'sich'], a: 'mir' },
        { q: 'Beeil ___!', opts: ['dich', 'dir', 'sich'], a: 'dich' },
        { q: 'Er hat ___ ein neues Auto gekauft.', opts: ['sich', 'ihm', 'ihn'], a: 'sich' },
        { q: 'Wir treffen ___ um acht.', opts: ['uns', 'sich', 'unser'], a: 'uns' },
        { q: 'Zieht ___ warm an, Kinder!', opts: ['euch', 'sich', 'dich'], a: 'euch' },
        { q: 'Hast du ___ die Zähne geputzt?', opts: ['dir', 'dich', 'sich'], a: 'dir' },
        { q: 'Interessieren Sie ___ für Kunst?', opts: ['sich', 'Sie', 'Ihnen'], a: 'sich' },
      ] },
    { id: 'part', type: 'choice', title: 'Partizip II',
      items: [
        { q: 'machen → ___', opts: ['gemacht', 'gemachen', 'macht'], a: 'gemacht' },
        { q: 'schreiben → ___', opts: ['geschreibt', 'geschrieben', 'geschrieb'], a: 'geschrieben' },
        { q: 'aufstehen → ___', opts: ['geaufstanden', 'aufgestanden', 'aufgesteht'], a: 'aufgestanden' },
        { q: 'besuchen → ___', opts: ['gebesucht', 'besucht', 'besuchen'], a: 'besucht' },
        { q: 'studieren → ___', opts: ['gestudiert', 'studiert', 'studieren'], a: 'studiert' },
        { q: 'einkaufen → ___', opts: ['eingekauft', 'geeinkauft', 'einkauft'], a: 'eingekauft' },
        { q: 'bringen → ___', opts: ['gebringt', 'gebracht', 'gebrungen'], a: 'gebracht' },
        { q: 'verstehen → ___', opts: ['verstanden', 'geverstanden', 'versteht'], a: 'verstanden' },
        { q: 'arbeiten → ___', opts: ['gearbeitet', 'gearbeit', 'arbeitet'], a: 'gearbeitet' },
        { q: 'trinken → ___', opts: ['getrinkt', 'getrunken', 'getranken'], a: 'getrunken' },
      ] },
    { id: 'aux', type: 'choice', opts: ['habe', 'bin'], title: 'haben или sein',
      items: [
        { q: 'Ich ___ um sieben aufgestanden.', a: 'bin' },
        { q: 'Ich ___ lange geschlafen.', a: 'habe' },
        { q: 'Ich ___ nach Hamburg geflogen.', a: 'bin' },
        { q: 'Ich ___ mich gut erholt.', a: 'habe' },
        { q: 'Ich ___ zu Hause geblieben.', a: 'bin' },
        { q: 'Ich ___ meine Oma besucht.', a: 'habe' },
        { q: 'Ich ___ vor dem Fernseher eingeschlafen.', a: 'bin' },
        { q: 'Ich ___ das Auto in die Garage gefahren.', a: 'habe', note: 'Есть прямое дополнение (das Auto) → haben.' },
        { q: 'Ich ___ krank geworden.', a: 'bin' },
        { q: 'Ich ___ den ganzen Tag gearbeitet.', a: 'habe' },
      ] },
    { id: 'order', type: 'order', title: 'Рамка в Perfekt',
      items: [
        { words: ['Gestern', 'bin', 'ich', 'früh', 'aufgestanden'], a: 'Gestern bin ich früh aufgestanden' },
        { words: ['Hast', 'du', 'gut', 'geschlafen'], a: 'Hast du gut geschlafen' },
        { words: ['Wir', 'haben', 'uns', 'im Café', 'getroffen'], a: 'Wir haben uns im Café getroffen' },
        { words: ['Am Abend', 'hat', 'er', 'für alle', 'gekocht'], a: 'Am Abend hat er für alle gekocht' },
        { words: ['Wann', 'bist', 'du', 'nach Hause', 'gekommen'], a: 'Wann bist du nach Hause gekommen' },
        { words: ['Ich', 'habe', 'mir', 'ein neues Hemd', 'gekauft'], a: 'Ich habe mir ein neues Hemd gekauft' },
      ] },
  ],

  sentences: [
    ['Вчера я встал в семь.', 'Gestern bin ich um sieben aufgestanden.'],
    ['Ты хорошо спал?', 'Hast du gut geschlafen?'],
    ['Я умылся и почистил зубы.', 'Ich habe mich gewaschen und mir die Zähne geputzt.'],
    ['Поторопись, мы опаздываем!', 'Beeil dich, wir kommen zu spät!'],
    ['Что ты делал на выходных?', 'Was hast du am Wochenende gemacht?'],
    ['Мы поехали за город и гуляли в лесу.', 'Wir sind aufs Land gefahren und im Wald spazieren gegangen.'],
    ['Я хорошо отдохнул.', 'Ich habe mich gut erholt.'],
    ['Мы встретились в кафе и долго беседовали.', 'Wir haben uns im Café getroffen und lange unterhalten.'],
    ['Он купил себе новую машину.', 'Er hat sich ein neues Auto gekauft.'],
    ['Я уснул перед телевизором.', 'Ich bin vor dem Fernseher eingeschlafen.'],
    ['Она осталась дома, потому что заболела.', 'Sie ist zu Hause geblieben, denn sie ist krank geworden.'],
    ['Он учился в Мюнхене.', 'Er hat in München studiert.'],
    ['Когда я готовлю, я слушаю музыку.', 'Beim Kochen höre ich Musik.'],
    ['Курить здесь запрещено.', 'Das Rauchen ist hier verboten.'],
    ['Я интересуюсь историей.', 'Ich interessiere mich für Geschichte.'],
    ['Жду не дождусь выходных.', 'Ich freue mich auf das Wochenende.'],
    ['Мне никогда не бывает скучно.', 'Ich langweile mich nie.'],
    ['Сначала я позавтракал, потом поехал в город.', 'Zuerst habe ich gefrühstückt, dann bin ich in die Stadt gefahren.'],
  ],
});
