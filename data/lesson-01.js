/* Урок 1 · по книге: уроки I–II. Words: [german, russian, example, example translation]. */
COURSE.lesson({
  id: 'L01',
  num: 1,
  title: 'Глагол, артикль, порядок слов',
  intro: 'Фундамент за один урок: спряжение в Präsens, sein и haben, род и артикль, множественное число, аккузатив, kein/nicht и главное правило немецкого предложения — глагол на втором месте.',

  grammar: `
<h3 class="sub">1. Präsens: окончания</h3>
<p>В отличие от английского (где меняется только <i>he works</i>), немецкий глагол спрягается почти как русский —
  у каждого лица своё окончание. Основа = инфинитив без <b>-en</b>.</p>
<table class="rule small">
  <thead><tr><th></th><th>lernen</th><th>arbeiten</th><th>heißen</th><th>sprechen <small>(e→i)</small></th></tr></thead>
  <tbody>
    <tr><th>ich</th><td>lern<b>e</b></td><td>arbeit<b>e</b></td><td>heiß<b>e</b></td><td>sprech<b>e</b></td></tr>
    <tr><th>du</th><td>lern<b>st</b></td><td>arbeit<b>est</b></td><td>heiß<b>t</b></td><td>spr<b>i</b>ch<b>st</b></td></tr>
    <tr><th>er/sie/es</th><td>lern<b>t</b></td><td>arbeit<b>et</b></td><td>heiß<b>t</b></td><td>spr<b>i</b>ch<b>t</b></td></tr>
    <tr><th>wir</th><td>lern<b>en</b></td><td>arbeit<b>en</b></td><td>heiß<b>en</b></td><td>sprech<b>en</b></td></tr>
    <tr><th>ihr</th><td>lern<b>t</b></td><td>arbeit<b>et</b></td><td>heiß<b>t</b></td><td>sprech<b>t</b></td></tr>
    <tr><th>sie/Sie</th><td>lern<b>en</b></td><td>arbeit<b>en</b></td><td>heiß<b>en</b></td><td>sprech<b>en</b></td></tr>
  </tbody>
</table>
<div class="tip">
  <p><b>-t/-d/-chn/-ffn в основе</b> → соединительное <b>-e-</b>: du arbeit<b>e</b>st, er find<b>e</b>t, es bedeut<b>e</b>t, du antwort<b>e</b>st.</p>
  <p><b>-s/-ß/-z/-x в основе</b> → у du только <b>-t</b>: du heißt, du tanzt, du liest.</p>
  <p><b>Сильные глаголы</b> меняют корневую гласную только у <i>du</i> и <i>er</i>: e→i (sprechen — spricht), e→ie (lesen — liest),
    a→ä (fahren — fährt). Подробно — в уроке 2, но самые частые уже здесь.</p>
</div>
<p class="cmp">Präsens = и Present Simple, и Present Continuous: <i>Ich lerne</i> — «I learn» и «I am learning».
  И часто — будущее: <i>Morgen fahre ich nach Berlin</i> — «Завтра я еду в Берлин».</p>

<h3 class="sub">2. sein и haben</h3>
<table class="rule small">
  <thead><tr><th></th><th>sein</th><th>haben</th><th></th><th>sein</th><th>haben</th></tr></thead>
  <tbody>
    <tr><th>ich</th><td>bin</td><td>habe</td><th>wir</th><td>sind</td><td>haben</td></tr>
    <tr><th>du</th><td>bist</td><td>hast</td><th>ihr</th><td>seid</td><td>habt</td></tr>
    <tr><th>er/sie/es</th><td>ist</td><td>hat</td><th>sie/Sie</th><td>sind</td><td>haben</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p>В русском связку «есть» опускают, в немецком — <b>никогда</b>: «Я врач» → <i>Ich <b>bin</b> Arzt</i>.
    Профессия, национальность, роль — <b>без артикля</b> (в отличие от английского <i>I am <u>an</u> engineer</i>).</p>
  <p>Возраст — через sein (<i>Ich bin 34</i>), голод/жажда/время — через haben (<i>Ich habe Hunger / Zeit</i>).</p>
</div>

<h3 class="sub">3. Род и артикль</h3>
<p>Три рода, как в русском, но род немецкого слова с русским совпадает лишь случайно
  (<i>der Tisch</i> — стол, но <i>die Zeitung</i> — газета, <i>das Mädchen</i> — девочка!). Учи каждое слово с артиклем.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody>
    <tr><th>определённый</th><td>der</td><td>die</td><td>das</td><td>die</td></tr>
    <tr><th>неопределённый</th><td>ein</td><td>eine</td><td>ein</td><td>—</td></tr>
    <tr><th>отрицательный</th><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr>
  </tbody>
</table>
<div class="tip">
  <p><b>Подсказки по форме слова</b> (надёжны на 90–100%):</p>
  <p><b>die</b>: -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik, -ur, большинство на -e (die Frage) ·
    <b>das</b>: -chen, -lein, -um, -ment, -nis (чаще), Ge-…, инфинитив (das Essen) ·
    <b>der</b>: -er (деятель), -ling, -ismus, -or, дни, месяцы, времена года, стороны света.</p>
</div>
<p><b>Употребление</b> — в целом как в английском: <i>ein</i> = a (новое, одно из многих), <i>der</i> = the (известное, единственное).
  Без артикля: профессии и национальности после sein/werden/als, языки (<i>Ich lerne Deutsch</i>), неисчисляемое в общем смысле
  (<i>Ich trinke Kaffee</i>), имена.</p>

<h3 class="sub">4. Множественное число</h3>
<p>Пять основных типов. Артикль во мн. ч. всегда <b>die</b>.</p>
<table class="rule small">
  <thead><tr><th>тип</th><th>кто чаще</th><th>примеры</th></tr></thead>
  <tbody>
    <tr><th>-(e)n</th><td>почти все ж. р., n-склонение</td><td>die Frage → Frage<b>n</b>, die Übung → Übung<b>en</b>, der Student → Student<b>en</b></td></tr>
    <tr><th>-e / ¨-e</th><td>многие м. р., односложные</td><td>der Kurs → Kurs<b>e</b>, der Satz → S<b>ä</b>tz<b>e</b>, die Stadt → St<b>ä</b>dt<b>e</b></td></tr>
    <tr><th>-er / ¨-er</th><td>многие ср. р.</td><td>das Kind → Kind<b>er</b>, das Buch → B<b>ü</b>ch<b>er</b>, das Wort → W<b>ö</b>rt<b>er</b></td></tr>
    <tr><th>— / ¨</th><td>м. и ср. р. на -er, -el, -en, -chen</td><td>der Lehrer → Lehrer, das Mädchen → Mädchen, der Bruder → Br<b>ü</b>der</td></tr>
    <tr><th>-s</th><td>заимствования, слова на гласную</td><td>das Auto → Auto<b>s</b>, das Hotel → Hotel<b>s</b></td></tr>
  </tbody>
</table>

<h3 class="sub">5. Аккузатив (винительный падеж)</h3>
<p>Прямое дополнение (кого? что?). Хорошая новость: меняется <b>только мужской род</b>.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody>
    <tr><th>Nominativ</th><td>der / ein / kein</td><td>die / eine</td><td>das / ein</td><td>die / keine</td></tr>
    <tr><th>Akkusativ</th><td><b>den / einen / keinen</b></td><td>die / eine</td><td>das / ein</td><td>die / keine</td></tr>
  </tbody>
</table>
<p>Местоимения: ich → <b>mich</b>, du → <b>dich</b>, er → <b>ihn</b>, sie → sie, es → es, wir → <b>uns</b>, ihr → <b>euch</b>, sie/Sie → sie/Sie.</p>
<div class="tip warn">
  <p><b>n-склонение</b>: часть существительных м. р. (одушевлённые на -e, -ent, -ant, -ist и др.) получает <b>-(e)n</b> во всех падежах, кроме именительного:
    der Student → den Student<b>en</b>, der Kollege → den Kolleg<b>en</b>, der Mensch → den Mensch<b>en</b>, der Herr → den Herr<b>n</b>.</p>
  <p>Глагольное управление не совпадает с русским: <i>fragen</i> + A (спрашивать <u>кого</u> — совпадает), но <i>helfen</i> + D (помогать <u>кому</u>),
    <i>antworten</i> + D. Такие глаголы собраны в отдельном разделе <a href="rektion.html">«Управление»</a>.</p>
</div>

<h3 class="sub">6. Отрицание: kein или nicht</h3>
<p><b>kein</b> = «не + ein» — отрицает существительное с неопределённым артиклем или без артикля:
  <i>Ich habe ein Auto → Ich habe <b>kein</b> Auto. Ich habe Zeit → Ich habe <b>keine</b> Zeit.</i>
  Всё остальное отрицает <b>nicht</b>.</p>
<p><b>Место nicht</b>: при отрицании всего предложения — в конце или перед «второй частью» сказуемого
  (прилагательным, предложной группой места/направления, отделяемой приставкой, инфинитивом):
  <i>Ich verstehe die Frage <b>nicht</b>. Der Text ist <b>nicht</b> schwer. Er kommt <b>nicht</b> aus Wien.</i>
  При отрицании конкретного слова — перед ним: <i>Nicht <b>ich</b> habe das gesagt.</i></p>
<div class="tip">
  <p><b>doch</b> — «да» в ответ на отрицательный вопрос: <i>Arbeitest du nicht? — <b>Doch</b>!</i> (Нет, работаю!). Как французское <i>si</i>; в английском аналога нет.</p>
</div>

<h3 class="sub">7. Порядок слов</h3>
<p>Главное правило: в повествовательном предложении спрягаемый глагол стоит <b>на втором месте</b>.
  На первое можно поставить что угодно — но тогда подлежащее уходит <b>за глагол</b> (инверсия).
  По-английски так нельзя (<i>Today I work</i>), а по-немецки обязательно:</p>
<table class="rule small">
  <thead><tr><th>1</th><th>2 (глагол)</th><th>3</th><th>…</th></tr></thead>
  <tbody>
    <tr><td>Ich</td><td><b>lerne</b></td><td>heute</td><td>Deutsch.</td></tr>
    <tr><td>Heute</td><td><b>lerne</b></td><td>ich</td><td>Deutsch.</td></tr>
    <tr><td>Deutsch</td><td><b>lerne</b></td><td>ich</td><td>heute. <small>(акцент на «немецкий»)</small></td></tr>
    <tr><td>Was</td><td><b>lernst</b></td><td>du</td><td>heute?</td></tr>
  </tbody>
</table>
<p><b>Глагол на первом месте</b>: вопрос без вопросительного слова (<i><b>Sprechen</b> Sie Englisch?</i>) и повелительное предложение
  (<i><b>Lesen</b> Sie bitte!</i>).</p>
<p><b>Императив</b>: Sie-форма = инфинитив + Sie (<i>Kommen Sie!</i>); du-форма = основа без -st (<i>Komm! Lies! Sprich!</i> — с e→i, но без умлаута: <i>Fahr!</i>);
  ihr-форма = как в Präsens без ihr (<i>Kommt!</i>). sein: <i>Sei! Seid! Seien Sie!</i></p>
<p><b>Союзы на «нулевой позиции»</b> — und, aber, oder, denn, sondern — не занимают места, порядок не меняется:
  <i>…, <b>aber</b> ich <b>habe</b> keine Zeit.</i></p>

<div class="examples">
  <p class="ex"><span class="de">Im Büro sprechen wir meistens Englisch.</span> <span class="ru">— В офисе мы в основном говорим по-английски.</span></p>
  <p class="ex"><span class="de">Die Artikel vergesse ich oft.</span> <span class="ru">— Артикли я часто забываю.</span></p>
  <p class="ex"><span class="de">Haben Sie heute Zeit? — Nein, heute habe ich keine Zeit.</span> <span class="ru">— У вас сегодня есть время? — Нет, сегодня у меня нет времени.</span></p>
</div>
  
`,

  words: [
    { group: 'Учёба и языки', items: [
      ['die Sprache, die Sprachen', 'язык', 'Wie viele Sprachen sprichst du?', 'Сколько языков ты знаешь?'],
      ['die Fremdsprache, die Fremdsprachen', 'иностранный язык', 'Ich lerne zwei Fremdsprachen.', 'Я учу два иностранных языка.'],
      ['die Muttersprache', 'родной язык', 'Meine Muttersprache ist Russisch.', 'Мой родной язык — русский.'],
      ['das Wort, die Wörter', 'слово', 'Dieses Wort kenne ich nicht.', 'Этого слова я не знаю.'],
      ['der Satz, die Sätze', 'предложение', 'Bilden Sie einen Satz!', 'Составьте предложение!'],
      ['die Frage, die Fragen', 'вопрос', 'Ich habe eine Frage.', 'У меня есть вопрос.'],
      ['die Antwort, die Antworten', 'ответ', 'Die Antwort ist richtig.', 'Ответ правильный.'],
      ['die Übung, die Übungen', 'упражнение', 'Die Übung ist nicht schwer.', 'Упражнение несложное.'],
      ['die Regel, die Regeln', 'правило', 'Die Regel ist einfach.', 'Правило простое.'],
      ['die Aussprache', 'произношение', 'Seine Aussprache ist sehr gut.', 'У него очень хорошее произношение.'],
      ['das Wörterbuch, die Wörterbücher', 'словарь', 'Ich übersetze ohne Wörterbuch.', 'Я перевожу без словаря.'],
      ['der Kurs, die Kurse', 'курс, курсы', 'Der Kurs beginnt um sieben.', 'Курс начинается в семь.'],
      ['die Hausaufgabe, die Hausaufgaben', 'домашнее задание', 'Wir machen die Hausaufgaben zusammen.', 'Мы делаем домашнее задание вместе.'],
      ['der Lehrer, die Lehrer', 'учитель, преподаватель', 'Der Lehrer erklärt die Regel.', 'Учитель объясняет правило.'],
      ['die Lehrerin, die Lehrerinnen', 'учительница', 'Unsere Lehrerin kommt aus Wien.', 'Наша учительница из Вены.'],
      ['der Student, die Studenten', 'студент (n-склонение: den Studenten)', 'Ich kenne den Studenten.', 'Я знаю этого студента.'],
      ['der Kollege, die Kollegen', 'коллега (n-склонение: den Kollegen)', 'Ich frage den Kollegen.', 'Я спрашиваю коллегу.'],
    ]},
    { group: 'Глаголы', items: [
      ['lernen', 'учить, изучать', 'Ich lerne Deutsch.', 'Я учу немецкий.'],
      ['studieren', 'учиться (в вузе), изучать', 'Sie studiert Medizin in Leipzig.', 'Она изучает медицину в Лейпциге.'],
      ['verstehen', 'понимать', 'Verstehen Sie mich?', 'Вы меня понимаете?'],
      ['übersetzen', 'переводить (без ge-: hat übersetzt)', 'Er übersetzt den Text.', 'Он переводит текст.'],
      ['wiederholen', 'повторять (без ge-)', 'Wiederholen Sie bitte!', 'Повторите, пожалуйста!'],
      ['bedeuten', 'означать (es bedeutet)', 'Was bedeutet das Wort?', 'Что значит это слово?'],
      ['erklären', 'объяснять', 'Kannst du mir das erklären?', 'Можешь мне это объяснить?'],
      ['arbeiten', 'работать (du arbeitest, er arbeitet)', 'Arbeitest du heute?', 'Ты сегодня работаешь?'],
      ['wohnen', 'жить, проживать', 'Wir wohnen in Berlin.', 'Мы живём в Берлине.'],
      ['heißen', 'зваться (du heißt)', 'Wie heißt du?', 'Как тебя зовут?'],
      ['kennen', 'знать (быть знакомым)', 'Kennst du den Mann?', 'Ты знаешь этого мужчину?'],
      ['brauchen', 'нуждаться, нужно', 'Ich brauche ein Wörterbuch.', 'Мне нужен словарь.'],
      ['stellen (eine Frage)', 'задавать (вопрос)', 'Darf ich eine Frage stellen?', 'Можно задать вопрос?'],
    ]},
    { group: 'Наречия и прилагательные', items: [
      ['schwer ↔ leicht', 'трудный ↔ лёгкий', 'Deutsch ist nicht so schwer.', 'Немецкий не такой уж трудный.'],
      ['richtig ↔ falsch', 'правильно ↔ неправильно', 'Das ist leider falsch.', 'Это, к сожалению, неправильно.'],
      ['langsam ↔ schnell', 'медленно ↔ быстро', 'Sprechen Sie bitte langsamer!', 'Говорите, пожалуйста, медленнее!'],
      ['laut ↔ leise', 'громко ↔ тихо', 'Lesen Sie bitte laut!', 'Читайте, пожалуйста, вслух!'],
      ['schon ↔ noch nicht', 'уже ↔ ещё не', 'Ich verstehe das noch nicht.', 'Я этого ещё не понимаю.'],
      ['oft · manchmal · nie', 'часто · иногда · никогда', 'Ich spreche oft Deutsch.', 'Я часто говорю по-немецки.'],
      ['gern', 'охотно (с глаголом = любить делать)', 'Ich lese gern.', 'Я люблю читать.'],
      ['zusammen', 'вместе', 'Wir lernen zusammen.', 'Мы учимся вместе.'],
      ['wieder · noch einmal', 'снова · ещё раз', 'Lies den Satz noch einmal!', 'Прочитай предложение ещё раз!'],
      ['fleißig', 'прилежный, старательный', 'Sie ist sehr fleißig.', 'Она очень старательная.'],
    ]},
    { group: 'Фразы', items: [
      ['Wie bitte?', 'Простите, что? (переспросить)', '', ''],
      ['Wie sagt man … auf Deutsch?', 'Как сказать … по-немецки?', 'Wie sagt man «спасибо» auf Deutsch?', ''],
      ['Woher kommen Sie?', 'Откуда вы?', 'Ich komme aus Kiew.', 'Я из Киева.'],
      ['Was sind Sie von Beruf?', 'Кем вы работаете?', 'Ich bin Ingenieur.', 'Я инженер.'],
      ['Wie lange lernen Sie schon Deutsch?', 'Как долго вы уже учите немецкий?', 'Seit drei Monaten.', 'Три месяца.'],
      ['Das macht nichts.', 'Ничего страшного.', '', ''],
    ]},
  ],

  text: {
    title: 'Im Abendkurs',
    paras: [
      ['Es ist Dienstag, halb sieben. Im Raum 12 sitzen schon acht Erwachsene. Sie sind Ärzte, Ingenieure, Studenten. Sie alle lernen Deutsch, aber nicht zum ersten Mal.',
        'Вторник, половина седьмого. В аудитории 12 уже сидят восемь взрослых. Это врачи, инженеры, студенты. Все они учат немецкий, но не в первый раз.'],
      ['Die Lehrerin heißt Frau Becker. Sie kommt aus Hamburg und spricht sehr deutlich. „Guten Abend! Heute wiederholen wir den Präsens. Wer beginnt?“',
        'Преподавательницу зовут фрау Беккер. Она из Гамбурга и говорит очень чётко. «Добрый вечер! Сегодня повторяем настоящее время. Кто начнёт?»'],
      ['Igor ist Programmierer. Er hat wenig Zeit, aber er lernt jeden Tag zwanzig Minuten, meistens in der U-Bahn. Grammatik findet er nicht schwer, aber die Artikel vergisst er oft.',
        'Игорь программист. У него мало времени, но он занимается каждый день по двадцать минут, чаще всего в метро. Грамматику он не считает трудной, но артикли часто забывает.'],
      ['Neben Igor sitzt Marina. Sie arbeitet als Ärztin und braucht Deutsch für die Arbeit. Ihre Aussprache ist gut, aber sie spricht noch langsam.',
        'Рядом с Игорем сидит Марина. Она работает врачом, и немецкий нужен ей для работы. Произношение у неё хорошее, но говорит она пока медленно.'],
      ['Frau Becker stellt eine Frage: „Igor, was machst du am Wochenende?“ – „Am Wochenende arbeite ich nicht. Ich lese, ich koche und ich wiederhole die Wörter.“ – „Sehr gut! Und die Artikel?“ – „Die Artikel … wiederhole ich auch.“ Alle lachen.',
        'Фрау Беккер задаёт вопрос: «Игорь, что ты делаешь на выходных?» — «На выходных я не работаю. Я читаю, готовлю и повторяю слова». — «Очень хорошо! А артикли?» — «Артикли… тоже повторяю». Все смеются.'],
      ['Nach dem Kurs gehen Igor und Marina zusammen zur U-Bahn. „Verstehst du den Akkusativ?“, fragt Marina. „Ja, das ist einfach: Nur der Artikel der wird den. Alles andere bleibt.“',
        'После занятия Игорь и Марина вместе идут к метро. «Ты понимаешь аккузатив?» — спрашивает Марина. «Да, это просто: меняется только der на den. Всё остальное остаётся».'],
    ],
    notes: [
      ['halb sieben', 'половина седьмого (= 6:30, не 7:30!)'],
      ['nicht zum ersten Mal', 'не в первый раз'],
      ['Er findet Grammatik nicht schwer', 'он не считает грамматику трудной (finden = считать, находить)'],
      ['als Ärztin arbeiten', 'работать врачом (als + профессия без артикля)'],
      ['Die Artikel wiederhole ich auch.', 'дополнение на первом месте → глагол всё равно второй, подлежащее после него'],
    ],
  },

  dialogues: [
    { title: 'Знакомство в перерыве', lines: [
      ['Marina', 'Hallo, ich bin Marina. Und wie heißt du?', 'Привет, я Марина. А тебя как зовут?'],
      ['Igor', 'Ich heiße Igor. Bist du neu im Kurs?', 'Меня зовут Игорь. Ты новенькая в группе?'],
      ['Marina', 'Ja, heute ist mein erster Abend. Woher kommst du?', 'Да, сегодня мой первый вечер. Откуда ты?'],
      ['Igor', 'Aus Charkiw. Aber ich wohne schon drei Jahre hier. Und du?', 'Из Харькова. Но я живу здесь уже три года. А ты?'],
      ['Marina', 'Ich komme aus Riga. Was bist du von Beruf?', 'Я из Риги. Кем ты работаешь?'],
      ['Igor', 'Ich bin Programmierer. Im Büro sprechen wir meistens Englisch, deshalb ist mein Deutsch nicht so gut.', 'Я программист. В офисе мы в основном говорим по-английски, поэтому мой немецкий не очень.'],
      ['Marina', 'Das macht nichts. Du sprichst doch gut!', 'Ничего страшного. Ты же хорошо говоришь!'],
      ['Igor', 'Danke! Brauchst du Deutsch für die Arbeit?', 'Спасибо! Тебе нужен немецкий для работы?'],
      ['Marina', 'Ja, ich bin Ärztin. Ohne Deutsch habe ich keine Chance.', 'Да, я врач. Без немецкого у меня нет шансов.'],
    ]},
  ],

  sets: [
    { id: 'end', type: 'choice', title: 'Окончания глаголов в Präsens',
      help: 'Основа на -t/-d → вставляем -e-: du arbeit<b>e</b>st. Основа на -s/-ß/-z → du heißt (не heißst).',
      items: [
        { q: 'Du ___ heute lange.', hint: 'arbeiten', opts: ['arbeitst', 'arbeitest', 'arbeitet'], a: 'arbeitest' },
        { q: 'Er ___ Thomas.', hint: 'heißen', opts: ['heißt', 'heißst', 'heißet'], a: 'heißt' },
        { q: 'Ihr ___ schon gut Deutsch.', hint: 'sprechen', opts: ['sprecht', 'spricht', 'sprechen'], a: 'sprecht' },
        { q: 'Sie (она) ___ immer richtig.', hint: 'antworten', opts: ['antwortt', 'antwortet', 'antworten'], a: 'antwortet' },
        { q: 'Du ___ sehr gut Deutsch.', hint: 'sprechen', opts: ['sprechst', 'sprichst', 'spricht'], a: 'sprichst' },
        { q: 'Er ___ die Zeitung.', hint: 'lesen', opts: ['lest', 'liest', 'leset'], a: 'liest' },
        { q: 'Was ___ das Wort?', hint: 'bedeuten', opts: ['bedeutet', 'bedeutt', 'bedeuten'], a: 'bedeutet' },
        { q: 'Wir ___ den Text ohne Wörterbuch.', hint: 'übersetzen', opts: ['übersetzen', 'übersetzt', 'übersetzten'], a: 'übersetzen' },
        { q: 'Du ___ den Mann?', hint: 'kennen', opts: ['kennst', 'kennest', 'kennt'], a: 'kennst' },
        { q: 'Sie (вы) ___ in Wien?', hint: 'wohnen', opts: ['wohnt', 'wohnen', 'wohnst'], a: 'wohnen' },
      ] },
    { id: 'sein', type: 'choice', title: 'sein или haben',
      items: [
        { q: 'Wir ___ Kollegen.', opts: ['sind', 'haben', 'seid'], a: 'sind' },
        { q: '___ du heute Zeit?', opts: ['Hast', 'Bist', 'Habst'], a: 'Hast' },
        { q: 'Ihr ___ sehr fleißig.', opts: ['seid', 'sind', 'habt'], a: 'seid' },
        { q: 'Er ___ keine Fragen.', opts: ['hat', 'habt', 'ist'], a: 'hat' },
        { q: 'Ich ___ Ingenieur von Beruf.', opts: ['bin', 'habe', 'ist'], a: 'bin' },
        { q: 'Wie alt ___ du?', note: 'Возраст — через sein: Ich bin 34 Jahre alt (не «habe»).', opts: ['bist', 'hast', 'ist'], a: 'bist' },
        { q: 'Mein Bruder ___ Hunger.', note: 'Голод, жажда — через haben: Hunger/Durst haben.', opts: ['hat', 'ist', 'habt'], a: 'hat' },
      ] },
    { id: 'gen', type: 'choice', opts: ['der', 'die', 'das'], title: 'Род по суффиксу',
      help: 'die: -ung, -heit, -keit, -schaft, -ion, -tät, -ie · das: -chen, -lein, -um, -ment, инфинитив · der: -er (деятель), -ling, -ismus, дни, месяцы.',
      items: [
        { q: '___ Übung', a: 'die' }, { q: '___ Mädchen', a: 'das' }, { q: '___ Zeitung', a: 'die' },
        { q: '___ Lehrer', a: 'der' }, { q: '___ Freiheit', a: 'die' }, { q: '___ Studium', a: 'das' },
        { q: '___ Montag', a: 'der' }, { q: '___ Universität', a: 'die' }, { q: '___ Lehrling', a: 'der' },
        { q: '___ Information', a: 'die' }, { q: '___ Essen', a: 'das' }, { q: '___ Dokument', a: 'das' },
        { q: '___ Freundschaft', a: 'die' }, { q: '___ Optimismus', a: 'der' }, { q: '___ Möglichkeit', a: 'die' },
      ] },
    { id: 'pl', type: 'choice', title: 'Множественное число',
      help: 'Запоминай существительное сразу с мн. числом — правила только помогают угадать.',
      items: [
        { q: 'das Buch → die ___', opts: ['Bücher', 'Buchen', 'Büche'], a: 'Bücher' },
        { q: 'der Satz → die ___', opts: ['Satze', 'Sätze', 'Sätzen'], a: 'Sätze' },
        { q: 'die Frage → die ___', opts: ['Fragen', 'Frages', 'Fräge'], a: 'Fragen' },
        { q: 'das Wort → die ___', opts: ['Worte', 'Wörter', 'Worten'], a: 'Wörter', note: 'Worte — «слова» в смысле высказывания (schöne Worte), Wörter — отдельные слова.' },
        { q: 'der Lehrer → die ___', opts: ['Lehrer', 'Lehrern', 'Lehrers'], a: 'Lehrer' },
        { q: 'die Stadt → die ___', opts: ['Städte', 'Stadten', 'Städter'], a: 'Städte' },
        { q: 'das Auto → die ___', opts: ['Autos', 'Auten', 'Autoe'], a: 'Autos' },
        { q: 'die Lehrerin → die ___', opts: ['Lehrerinen', 'Lehrerinnen', 'Lehrerins'], a: 'Lehrerinnen' },
        { q: 'der Student → die ___', opts: ['Studente', 'Studenten', 'Studenter'], a: 'Studenten' },
        { q: 'der Bruder → die ___', opts: ['Brüder', 'Bruders', 'Brudern'], a: 'Brüder' },
      ] },
    { id: 'akk', type: 'choice', title: 'Аккузатив',
      help: 'Меняется только мужской род: der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>. n-склонение: den Student<b>en</b>, den Kolleg<b>en</b>.',
      items: [
        { q: 'Ich frage ___ Lehrer.', opts: ['der', 'den', 'dem'], a: 'den' },
        { q: 'Wir brauchen ___ Wörterbuch.', opts: ['ein', 'einen', 'eine'], a: 'ein' },
        { q: 'Kennst du den ___?', opts: ['Student', 'Studenten', 'Students'], a: 'Studenten' },
        { q: 'Sie hat ___ Bruder und eine Schwester.', opts: ['ein', 'einen', 'einer'], a: 'einen' },
        { q: 'Er übersetzt ___ Text.', opts: ['der', 'den', 'das'], a: 'den' },
        { q: 'Ich habe ___ Frage.', opts: ['eine', 'einen', 'ein'], a: 'eine' },
        { q: 'Wir besuchen ___ Kollegen.', opts: ['der', 'den', 'dem'], a: 'den' },
        { q: 'Ich verstehe ___ nicht.', hint: 'его (Satz)', opts: ['er', 'ihn', 'ihm'], a: 'ihn' },
        { q: 'Kennst du ___?', hint: 'меня', opts: ['mich', 'mir', 'ich'], a: 'mich' },
      ] },
    { id: 'neg', type: 'choice', opts: ['kein', 'keine', 'keinen', 'nicht'], title: 'kein или nicht',
      help: '<b>kein</b> — отрицает существительное с ein или без артикля. <b>nicht</b> — всё остальное (глагол, прилагательное, существительное с определённым артиклем, имя).',
      items: [
        { q: 'Ich habe ___ Auto.', a: 'kein' },
        { q: 'Ich verstehe die Regel ___.', a: 'nicht' },
        { q: 'Das ist ___ Wörterbuch, das ist ein Heft.', a: 'kein' },
        { q: 'Er kommt heute ___.', a: 'nicht' },
        { q: 'Wir haben ___ Zeit.', a: 'keine' },
        { q: 'Das ist ___ mein Buch.', a: 'nicht', note: 'Перед притяжательным местоимением — nicht.' },
        { q: 'Sie trinkt ___ Kaffee.', a: 'keinen' },
        { q: 'Der Text ist ___ schwer.', a: 'nicht' },
        { q: 'Ich bin ___ Lehrer, ich bin Student.', a: 'kein', note: 'Профессия без артикля → kein.' },
        { q: 'Das ist ___ Herr Müller.', a: 'nicht' },
      ] },
    { id: 'wo', type: 'order', title: 'Порядок слов',
      help: 'Глагол — на 2-м месте; если первым стоит не подлежащее — подлежащее идёт сразу после глагола. В вопросе без вопросительного слова и в императиве глагол первый.',
      items: [
        { words: ['Heute', 'lerne', 'ich', 'Deutsch'], a: 'Heute lerne ich Deutsch' },
        { words: ['Am Abend', 'wir', 'wiederholen', 'die Wörter'], a: 'Am Abend wiederholen wir die Wörter' },
        { words: ['Sprechen', 'Sie', 'Englisch'], a: 'Sprechen Sie Englisch' },
        { words: ['Woher', 'du', 'kommst'], a: 'Woher kommst du' },
        { words: ['Lesen', 'Sie', 'bitte', 'laut'], a: 'Lesen Sie bitte laut' },
        { words: ['Den Text', 'übersetze', 'ich', 'morgen'], a: 'Den Text übersetze ich morgen' },
        { words: ['Wie lange', 'Sie', 'lernen', 'schon', 'Deutsch'], a: 'Wie lange lernen Sie schon Deutsch' },
        { words: ['Im Büro', 'sprechen', 'wir', 'meistens', 'Englisch'], a: 'Im Büro sprechen wir meistens Englisch' },
      ] },
  ],

  /* [russian, german] — drives the block-building drill, the oral drill, cards and audio */
  sentences: [
    ['Сегодня мы работаем дома.', 'Heute arbeiten wir zu Hause.'],
    ['Ты говоришь по-английски?', 'Sprichst du Englisch?'],
    ['Что означает это слово?', 'Was bedeutet das Wort?'],
    ['У меня нет словаря.', 'Ich habe kein Wörterbuch.'],
    ['Я не понимаю вопрос.', 'Ich verstehe die Frage nicht.'],
    ['Говорите, пожалуйста, медленнее.', 'Sprechen Sie bitte langsamer.'],
    ['Откуда родом твоя учительница? — Она из Вены.', 'Woher kommt deine Lehrerin? Sie kommt aus Wien.'],
    ['Моя сестра — врач.', 'Meine Schwester ist Ärztin.'],
    ['Как это сказать по-немецки?', 'Wie sagt man das auf Deutsch?'],
    ['Мы повторяем слова каждый день.', 'Wir wiederholen die Wörter jeden Tag.'],
    ['Он переводит текст без словаря.', 'Er übersetzt den Text ohne Wörterbuch.'],
    ['Упражнение не трудное, оно лёгкое.', 'Die Übung ist nicht schwer, sie ist leicht.'],
    ['Ты не работаешь? — Нет, работаю!', 'Arbeitest du nicht? Doch, ich arbeite!'],
    ['Прочитай текст ещё раз!', 'Lies den Text noch einmal!'],
    ['Учитель задаёт вопрос, а студенты отвечают.', 'Der Lehrer stellt eine Frage, und die Studenten antworten.'],
    ['Я знаю этого студента.', 'Ich kenne den Studenten.'],
    ['Сколько тебе лет? — Мне тридцать четыре.', 'Wie alt bist du? Ich bin vierunddreißig.'],
    ['Благодарю тебя за помощь.', 'Ich danke dir für die Hilfe.'],
    ['Мы ждём учителя.', 'Wir warten auf den Lehrer.'],
    ['Грамматику я понимаю, но артикли часто забываю.', 'Die Grammatik verstehe ich, aber die Artikel vergesse ich oft.'],
    ['Мне нужен немецкий для работы.', 'Ich brauche Deutsch für die Arbeit.'],
    ['Он любит читать, но у него мало времени.', 'Er liest gern, aber er hat wenig Zeit.'],
  ],
});
