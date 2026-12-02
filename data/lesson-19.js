/* Урок 19 · по книге: урок XX (Ich komme zur rechten Zeit). */
COURSE.lesson({
  id: 'L19',
  num: 19,
  title: 'Причастия, indem',
  intro: 'Partizip I и II как определения (der wartende Kunde, das bestellte Essen), распространённое определение — «длинная цепочка» перед существительным, причастные обороты, indem (тем, что…), абсолютный аккузатив, приставки ent- и zer-. Тема: работа, офис, пунктуальность.',

  grammar: `
<h3 class="sub">1. Partizip I и Partizip II</h3>
<table class="rule small">
  <thead><tr><th></th><th>образование</th><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>Partizip I</th><td>инфинитив + <b>-d</b></td><td>активное, одновременное (= «-ущий/-ющий»)</td><td>lachen → lachen<b>d</b>: das lachende Kind — смеющийся ребёнок</td></tr>
    <tr><th>Partizip II</th><td>ge-…-t / ge-…-en</td><td>пассивное или завершённое (= «-нный», «-вший»)</td><td>das gekochte Ei — сваренное яйцо; der angekommene Zug — прибывший поезд</td></tr>
  </tbody>
</table>
<p>Перед существительным причастия склоняются как прилагательные: <i>ein wartend<b>er</b> Kunde, mit dem bestellt<b>en</b> Essen</i>.
  Часто становятся существительными: <i>der Reisende</i> (путешественник), <i>die Angestellte</i> (служащая), <i>der Vorgesetzte</i> (начальник).</p>
<p class="cmp">Partizip II непереходных глаголов с sein — активно и завершённо: <i>der gestern angekommene Gast</i> = «вчера приехавший гость».</p>

<h3 class="sub">2. Распространённое определение (erweitertes Attribut)</h3>
<p>Особенность письменного немецкого: всё, что относится к причастию, ставится <b>между артиклем и существительным</b>. По-русски это обычно причастный оборот после слова или придаточное:</p>
<div class="examples">
  <p class="ex"><span class="de">die vor zwei Jahren gebaute Brücke</span> <span class="ru">— мост, построенный два года назад</span></p>
  <p class="ex"><span class="de">der seit einer Stunde auf dich wartende Chef</span> <span class="ru">— начальник, который уже час тебя ждёт</span></p>
  <p class="ex"><span class="de">die von der Firma im letzten Jahr eingeführten Regeln</span> <span class="ru">— правила, введённые фирмой в прошлом году</span></p>
</div>
<p><b>Как читать</b>: артикль → найди существительное (с ним согласован артикль) → причастие перед ним → всё остальное между ними — его зависимые слова.
  Можно развернуть в относительное придаточное: <i>die Brücke, die vor zwei Jahren gebaut wurde</i>.</p>

<h3 class="sub">3. Причастные обороты</h3>
<p>Как русское деепричастие или причастный оборот, обычно в начале, отделяется запятой:
  <i><b>In Berlin angekommen</b>, rief er sofort seine Frau an.</i> — «Приехав в Берлин…»; <i><b>Laut lachend</b> kam sie ins Büro.</i> — «Громко смеясь…»</p>

<h3 class="sub">4. indem — «тем, что; путём»</h3>
<p><b>indem</b> + придаточное = способ действия: «как? каким образом?». Русское деепричастие («делая что-то»), англ. <i>by doing</i>:
  <i>Man lernt eine Sprache, <b>indem</b> man jeden Tag übt.</i> — «Язык учат, ежедневно упражняясь». Вопрос: <i>Wie? Wodurch?</i></p>
<p class="cmp">Синоним: <b>dadurch, dass</b>: <i>Er hat Zeit gespart, dadurch dass er mit dem Rad fuhr.</i></p>

<h3 class="sub">5. Абсолютный аккузатив</h3>
<p>Книжный оборот: существительное в Akk + причастие/прилагательное/предлог, описывает сопутствующее состояние:
  <i><b>Den Kopf gesenkt</b>, ging er aus dem Zimmer.</i> — «Опустив голову, он вышел из комнаты». <i><b>Die Tasche in der Hand</b>, wartete sie an der Tür.</i></p>

<h3 class="sub">6. Приставки ent- и zer-</h3>
<p><b>ent-</b> (неотделяемая): удаление, отделение, начало — <i>entfernen</i> (удалять), <i>entlassen</i> (увольнять), <i>entkommen</i> (ускользнуть), <i>entdecken</i> (открывать), <i>entstehen</i> (возникать), <i>entwickeln</i>.
  <b>zer-</b>: разрушение на части — <i>zerbrechen</i> (разбить), <i>zerreißen</i> (разорвать), <i>zerstören</i> (разрушить), <i>zerschneiden</i>.</p>
`,

  words: [
    { group: 'Работа и офис', items: [
      ['die Firma, die Firmen', 'фирма', 'Ich arbeite bei einer kleinen Firma.', 'Я работаю в маленькой фирме.'],
      ['der Angestellte / die Angestellte', 'служащий / служащая', 'Die Firma hat fünfzig Angestellte.', 'В фирме пятьдесят сотрудников.'],
      ['der / die Vorgesetzte', 'начальник, руководитель', 'Mein Vorgesetzter ist sehr streng.', 'Мой начальник очень строгий.'],
      ['der Kollege / die Kollegin', 'коллега', 'Meine Kollegen sind nett.', 'Мои коллеги приятные.'],
      ['die Besprechung, die Besprechungen', 'совещание', 'Die Besprechung beginnt um neun.', 'Совещание начинается в девять.'],
      ['der Termin, die Termine', 'встреча, срок', 'Ich habe heute drei Termine.', 'У меня сегодня три встречи.'],
      ['die Frist, die Fristen', 'срок (крайний)', 'Die Frist endet am Freitag.', 'Срок истекает в пятницу.'],
      ['pünktlich / die Pünktlichkeit', 'пунктуальный / пунктуальность', 'In Deutschland ist Pünktlichkeit wichtig.', 'В Германии пунктуальность важна.'],
      ['sich verspäten', 'опаздывать', 'Entschuldigung, ich habe mich verspätet.', 'Извините, я опоздал.'],
      ['die Überstunden (Pl.)', 'сверхурочные', 'Diese Woche habe ich viele Überstunden gemacht.', 'На этой неделе у меня было много сверхурочных.'],
      ['das Gehalt, die Gehälter', 'зарплата', 'Das Gehalt kommt am Monatsende.', 'Зарплата приходит в конце месяца.'],
      ['die Aufgabe, die Aufgaben', 'задача', 'Das ist eine schwierige Aufgabe.', 'Это сложная задача.'],
      ['erledigen', 'выполнять, улаживать', 'Ich habe alles erledigt.', 'Я всё сделал.'],
      ['entlassen (entlässt)', 'увольнять', 'Die Firma hat zehn Mitarbeiter entlassen.', 'Фирма уволила десять сотрудников.'],
      ['einführen', 'вводить', 'Die Firma hat neue Regeln eingeführt.', 'Фирма ввела новые правила.'],
      ['das Homeoffice', 'удалённая работа', 'Zweimal pro Woche arbeite ich im Homeoffice.', 'Два раза в неделю я работаю из дома.'],
      ['der Feierabend', 'конец рабочего дня', 'Endlich Feierabend!', 'Наконец-то конец рабочего дня!'],
    ]},
    { group: 'Причастия как прилагательные', items: [
      ['wartend', 'ожидающий', 'Die wartenden Kunden wurden ungeduldig.', 'Ожидающие клиенты стали нетерпеливы.'],
      ['folgend', 'следующий', 'Im folgenden Text …', 'В следующем тексте…'],
      ['dringend', 'срочный', 'Ich habe eine dringende Frage.', 'У меня срочный вопрос.'],
      ['spannend', 'захватывающий', 'Das ist ein spannendes Projekt.', 'Это захватывающий проект.'],
      ['geschlossen / geöffnet', 'закрытый / открытый', 'Die Tür war geschlossen.', 'Дверь была закрыта.'],
      ['verheiratet', 'женатый, замужняя', 'Mein Chef ist verheiratet.', 'Мой начальник женат.'],
      ['erfahren', 'опытный', 'Wir suchen einen erfahrenen Mitarbeiter.', 'Мы ищем опытного сотрудника.'],
    ]},
    { group: 'Глаголы с ent- и zer-', items: [
      ['entdecken', 'открывать, обнаруживать', 'Ich habe einen Fehler entdeckt.', 'Я обнаружил ошибку.'],
      ['entfernen', 'удалять', 'Bitte entfernen Sie die alte Datei.', 'Удалите, пожалуйста, старый файл.'],
      ['entstehen (ist entstanden)', 'возникать', 'Wie ist das Problem entstanden?', 'Как возникла проблема?'],
      ['entwickeln', 'разрабатывать, развивать', 'Wir entwickeln eine neue App.', 'Мы разрабатываем новое приложение.'],
      ['zerbrechen (ist zerbrochen)', 'разбиться', 'Die Tasse ist zerbrochen.', 'Чашка разбилась.'],
      ['zerstören', 'разрушать', 'Der Sturm hat das Dach zerstört.', 'Буря разрушила крышу.'],
    ]},
  ],

  text: {
    title: 'Pünktlich wie die Deutschen?',
    paras: [
      ['„Fünf Minuten vor der Zeit ist die deutsche Pünktlichkeit“ – diesen Satz hörte Andrej an seinem ersten Arbeitstag gleich zweimal. Die für neun Uhr geplante Besprechung begann um 8:58.',
        '«Пять минут до назначенного времени — вот немецкая пунктуальность» — эту фразу Андрей в первый рабочий день услышал сразу дважды. Совещание, запланированное на девять, началось в 8:58.'],
      ['Andrej, der aus einer Firma mit sehr flexiblen Arbeitszeiten kam, war überrascht. Doch er lernte schnell, indem er seine Kollegen beobachtete. Wer sich verspätete, schrieb vorher eine kurze Nachricht – selbst bei zwei Minuten.',
        'Андрей, пришедший из фирмы с очень гибким графиком, был удивлён. Но он быстро учился, наблюдая за коллегами. Кто опаздывал, заранее писал короткое сообщение — даже если речь шла о двух минутах.'],
      ['Die von der Chefin eingeführte Regel war einfach: Termine beginnen pünktlich und enden pünktlich. „Wer pünktlich anfängt, kann pünktlich Feierabend machen“, erklärte sie. Tatsächlich machte im Büro kaum jemand Überstunden.',
        'Правило, введённое начальницей, было простым: встречи начинаются и заканчиваются вовремя. «Кто начинает вовремя, тот вовремя уходит домой», — объясняла она. И действительно, сверхурочно в офисе почти никто не работал.'],
      ['Nur einmal kam Andrej zu spät: Die S-Bahn war wegen eines Signalfehlers stehen geblieben. Den Kopf gesenkt, betrat er den Raum. Die Chefin lächelte: „Die S-Bahn? Dann sind Sie entschuldigt. Die Bahn ist das Einzige, was hier nicht pünktlich ist.“',
        'Только однажды Андрей опоздал: электричка встала из-за неисправности сигнала. Опустив голову, он вошёл в комнату. Начальница улыбнулась: «Электричка? Тогда вы прощены. Железная дорога — единственное, что здесь непунктуально».'],
    ],
    notes: [
      ['beobachten', 'наблюдать'],
      ['tatsächlich', 'действительно'],
      ['kaum jemand', 'почти никто'],
      ['betreten', 'входить (в помещение)'],
      ['entschuldigt sein', 'быть прощённым, извинённым'],
    ],
  },

  dialogues: [
    { title: 'Опаздываю на встречу', lines: [
      ['Andrej', 'Hallo Frau Weber, hier ist Andrej. Es tut mir leid, ich verspäte mich um etwa zehn Minuten.', 'Здравствуйте, фрау Вебер, это Андрей. Простите, я опоздаю примерно на десять минут.'],
      ['Frau Weber', 'Danke für Ihren Anruf. Was ist passiert?', 'Спасибо, что позвонили. Что случилось?'],
      ['Andrej', 'Die S-Bahn steht seit einer Viertelstunde im Tunnel.', 'Электричка уже четверть часа стоит в тоннеле.'],
      ['Frau Weber', 'Kein Problem. Wir fangen mit dem ersten Punkt an, Ihr Thema kommt später.', 'Без проблем. Начнём с первого пункта, ваша тема будет позже.'],
      ['Andrej', 'Vielen Dank! Ich schicke Ihnen die vorbereitete Präsentation gleich per E-Mail.', 'Большое спасибо! Я сейчас пришлю вам подготовленную презентацию по почте.'],
      ['Frau Weber', 'Sehr gut. Bis gleich!', 'Отлично. До скорого!'],
    ]},
  ],

  sets: [
    { id: 'p1p2', type: 'choice', title: 'Partizip I или Partizip II?',
      items: [
        { q: 'das ___ Kind', hint: 'смеющийся', opts: ['lachende', 'gelachte'], a: 'lachende' },
        { q: 'das ___ Ei', hint: 'сваренное', opts: ['gekochte', 'kochende'], a: 'gekochte' },
        { q: 'die ___ Kunden', hint: 'ожидающие', opts: ['wartenden', 'gewarteten'], a: 'wartenden' },
        { q: 'die ___ Präsentation', hint: 'подготовленная', opts: ['vorbereitete', 'vorbereitende'], a: 'vorbereitete' },
        { q: 'das ___ Wasser', hint: 'кипящая', opts: ['kochende', 'gekochte'], a: 'kochende' },
        { q: 'der gestern ___ Gast', hint: 'приехавший', opts: ['angekommene', 'ankommende'], a: 'angekommene' },
        { q: 'eine ___ Frage', hint: 'срочный', opts: ['dringende', 'gedrungene'], a: 'dringende' },
      ] },
    { id: 'attr', type: 'choice', title: 'Распространённое определение = …',
      items: [
        { q: 'die vor zwei Jahren gebaute Brücke = die Brücke, ___', opts: ['die vor zwei Jahren gebaut wurde', 'die vor zwei Jahren baute', 'die vor zwei Jahren gebaut hat'], a: 'die vor zwei Jahren gebaut wurde' },
        { q: 'der auf dich wartende Chef = der Chef, ___', opts: ['der auf dich wartet', 'der auf dich gewartet wird', 'den du wartest'], a: 'der auf dich wartet' },
        { q: 'die von der Firma eingeführten Regeln = die Regeln, ___', opts: ['die von der Firma eingeführt wurden', 'die die Firma einführen', 'die eingeführt haben'], a: 'die von der Firma eingeführt wurden' },
        { q: 'die Firma, die neue Apps entwickelt = die ___ Firma', opts: ['neue Apps entwickelnde', 'neue Apps entwickelte', 'entwickelnde neue Apps'], a: 'neue Apps entwickelnde' },
      ] },
    { id: 'indem', type: 'choice', title: 'indem, damit или weil?',
      items: [
        { q: 'Man lernt eine Sprache, ___ man jeden Tag übt.', opts: ['indem', 'damit', 'weil'], a: 'indem' },
        { q: 'Er fährt Rad, ___ er fit bleibt.', opts: ['damit', 'indem', 'weil'], a: 'damit' },
        { q: 'Sie spart Zeit, ___ sie im Homeoffice arbeitet.', opts: ['indem', 'damit', 'ob'], a: 'indem' },
        { q: 'Er kam zu spät, ___ die S-Bahn stehen blieb.', opts: ['weil', 'indem', 'damit'], a: 'weil' },
      ] },
    { id: 'pref', type: 'choice', opts: ['ent-', 'zer-'], title: 'ent- или zer-?',
      items: [
        { q: '___decken (открывать, обнаруживать)', a: 'ent-' }, { q: '___brechen (разбить)', a: 'zer-' },
        { q: '___fernen (удалять)', a: 'ent-' }, { q: '___stören (разрушать)', a: 'zer-' },
        { q: '___lassen (увольнять)', a: 'ent-' }, { q: '___reißen (разорвать)', a: 'zer-' },
      ] },
  ],

  sentences: [
    ['Совещание, запланированное на девять, началось вовремя.', 'Die für neun Uhr geplante Besprechung begann pünktlich.'],
    ['Ожидающие клиенты стали нетерпеливыми.', 'Die wartenden Kunden wurden ungeduldig.'],
    ['Я пришлю вам подготовленную презентацию.', 'Ich schicke Ihnen die vorbereitete Präsentation.'],
    ['Мост, построенный два года назад, уже ремонтируют.', 'Die vor zwei Jahren gebaute Brücke wird schon repariert.'],
    ['Приехав в Берлин, он сразу позвонил жене.', 'In Berlin angekommen, rief er sofort seine Frau an.'],
    ['Язык учат, упражняясь каждый день.', 'Man lernt eine Sprache, indem man jeden Tag übt.'],
    ['Он экономит время, работая из дома.', 'Er spart Zeit, indem er im Homeoffice arbeitet.'],
    ['Извините, я опоздаю на десять минут.', 'Entschuldigung, ich verspäte mich um zehn Minuten.'],
    ['В Германии пунктуальность очень важна.', 'In Deutschland ist Pünktlichkeit sehr wichtig.'],
    ['На этой неделе у меня было много сверхурочных.', 'Diese Woche habe ich viele Überstunden gemacht.'],
    ['Я всё сделал, наконец конец рабочего дня!', 'Ich habe alles erledigt, endlich Feierabend!'],
    ['У меня срочный вопрос.', 'Ich habe eine dringende Frage.'],
    ['Мы ищем опытного сотрудника.', 'Wir suchen einen erfahrenen Mitarbeiter.'],
    ['Фирма уволила десять сотрудников.', 'Die Firma hat zehn Mitarbeiter entlassen.'],
    ['Я обнаружил ошибку в отчёте.', 'Ich habe einen Fehler im Bericht entdeckt.'],
    ['Чашка упала и разбилась.', 'Die Tasse ist heruntergefallen und zerbrochen.'],
    ['Срок истекает в пятницу.', 'Die Frist endet am Freitag.'],
    ['Мой начальник — опытный и справедливый человек.', 'Mein Vorgesetzter ist ein erfahrener und gerechter Mensch.'],
  ],
});
