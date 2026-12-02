/* Урок 15 · по книге: урок XVI (Im Theater). */
COURSE.lesson({
  id: 'L15',
  num: 15,
  title: 'Придаточные времени',
  intro: 'als, wenn, während, bevor, bis, seit(dem), sobald, solange — когда какой союз. Приставки hin- и her- (направление от и к говорящему). Тема: театр, кино, культура.',

  grammar: `
<h3 class="sub">1. Союзы времени</h3>
<table class="rule small">
  <thead><tr><th>союз</th><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>als</th><td>когда — <b>однократно в прошлом</b></td><td><b>Als</b> ich das erste Mal in Wien war, ging ich in die Oper.</td></tr>
    <tr><th>wenn</th><td>когда — <b>повторяется</b> (всегда, когда) или в настоящем/будущем</td><td>(Immer) <b>wenn</b> ich in Wien bin, gehe ich in die Oper.</td></tr>
    <tr><th>während</th><td>пока, в то время как (одновременно)</td><td><b>Während</b> der Film lief, schlief er ein.</td></tr>
    <tr><th>bevor / ehe</th><td>прежде чем, перед тем как</td><td><b>Bevor</b> die Vorstellung beginnt, schalten Sie das Handy aus.</td></tr>
    <tr><th>bis</th><td>(до тех пор) пока не</td><td>Warte, <b>bis</b> der Vorhang aufgeht.</td></tr>
    <tr><th>seit / seitdem</th><td>с тех пор как</td><td><b>Seitdem</b> ich in Berlin wohne, gehe ich oft ins Theater.</td></tr>
    <tr><th>sobald</th><td>как только</td><td><b>Sobald</b> das Licht ausgeht, wird es still.</td></tr>
    <tr><th>solange</th><td>пока (всё то время, что)</td><td><b>Solange</b> der Film läuft, darf man nicht sprechen.</td></tr>
    <tr><th>nachdem</th><td>после того как</td><td>→ урок 16 (с Plusquamperfekt)</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p><b>als vs wenn</b> — главная ошибка. Одно событие в прошлом → <b>als</b>. Повторяющееся в прошлом (каждый раз, когда) → <b>wenn</b>. Настоящее/будущее → <b>wenn</b>.</p>
  <p><b>bis</b> по-русски часто с «не»: «подожди, пока он <u>не</u> придёт» = <i>Warte, bis er kommt</i> (без nicht!).</p>
  <p><b>während</b>: союз (+ придаточное) и предлог (+ Genitiv): <i>während der Pause</i>. Ещё — противопоставление «тогда как»: <i>Er liebt Kino, während sie Theater mag.</i></p>
</div>
<p class="cmp">Предлоги vs союзы: <i>vor dem Film</i> (предлог) / <i>bevor der Film beginnt</i> (союз); <i>nach dem Film</i> / <i>nachdem der Film zu Ende war</i>; <i>seit dem Sommer</i> / <i>seit(dem) ich hier wohne</i>.</p>

<h3 class="sub">2. Вопросительные слова времени</h3>
<p><i>Wann?</i> — когда? <i>Seit wann?</i> — с каких пор? <i>Bis wann?</i> — до какого времени? <i>Wie lange?</i> — как долго? <i>Wie oft?</i> — как часто?</p>

<h3 class="sub">3. hin- и her-</h3>
<p><b>hin</b> — движение <b>от</b> говорящего («туда»), <b>her</b> — движение <b>к</b> говорящему («сюда»):
  <i>Komm <b>her</b>! — Иди сюда! Geh <b>hin</b>! — Иди туда!</i> Вопросы: <i><b>Wohin</b> gehst du?</i> (куда) — <i><b>Woher</b> kommst du?</i> (откуда).</p>
<p>В сочетании с предлогами — точное направление: <i>herein / hinein</i> (внутрь), <i>heraus / hinaus</i> (наружу), <i>herauf / hinauf</i> (наверх), <i>herunter / hinunter</i> (вниз).
  <i>Kommen Sie <b>herein</b>!</i> — Входите! (говорящий внутри). <i>Er ging <b>hinaus</b>.</i> — Он вышел (наружу, от нас).
  В разговоре оба сокращаются до <b>r-</b>: <i>rein, raus, rauf, runter</i>.</p>
`,

  words: [
    { group: 'Театр и кино', items: [
      ['das Theater, die Theater', 'театр', 'Wir gehen heute ins Theater.', 'Сегодня мы идём в театр.'],
      ['die Oper, die Opern', 'опера', 'Die Oper dauert vier Stunden.', 'Опера длится четыре часа.'],
      ['das Stück, die Stücke', 'пьеса', 'Das Stück ist von Brecht.', 'Пьеса Брехта.'],
      ['die Vorstellung, die Vorstellungen', 'спектакль, сеанс', 'Die Vorstellung beginnt um 19:30.', 'Спектакль начинается в 19:30.'],
      ['die Aufführung, die Aufführungen', 'постановка, исполнение', 'Die Aufführung war ausverkauft.', 'Все билеты на спектакль проданы.'],
      ['die Bühne, die Bühnen', 'сцена', 'Auf der Bühne stehen nur zwei Schauspieler.', 'На сцене всего два актёра.'],
      ['der Schauspieler / die Schauspielerin', 'актёр / актриса', 'Die Schauspielerin spielt wunderbar.', 'Актриса играет чудесно.'],
      ['die Rolle, die Rollen', 'роль', 'Er spielt die Hauptrolle.', 'Он играет главную роль.'],
      ['der Vorhang, die Vorhänge', 'занавес', 'Der Vorhang geht auf.', 'Занавес поднимается.'],
      ['die Pause, die Pausen', 'антракт, перерыв', 'In der Pause trinken wir Sekt.', 'В антракте пьём игристое.'],
      ['der Platz, die Plätze', 'место', 'Wir haben Plätze in der ersten Reihe.', 'У нас места в первом ряду.'],
      ['die Eintrittskarte, die Eintrittskarten', 'входной билет', 'Die Eintrittskarten sind teuer.', 'Билеты дорогие.'],
      ['ausverkauft', 'распродан (о билетах)', 'Das Konzert ist leider ausverkauft.', 'На концерт, к сожалению, билетов нет.'],
      ['das Kino, die Kinos', 'кино(театр)', 'Was läuft heute im Kino?', 'Что сегодня идёт в кино?'],
      ['der Film, die Filme', 'фильм', 'Der Film läuft seit einer Woche.', 'Фильм идёт уже неделю.'],
      ['laufen (läuft)', 'идти (о фильме)', 'Der Film läuft im Original mit Untertiteln.', 'Фильм идёт в оригинале с субтитрами.'],
      ['der Beifall / klatschen', 'аплодисменты / хлопать', 'Am Ende klatschten alle.', 'В конце все аплодировали.'],
      ['die Ausstellung, die Ausstellungen', 'выставка', 'Die Ausstellung ist bis Mai zu sehen.', 'Выставку можно посмотреть до мая.'],
    ]},
    { group: 'Впечатления', items: [
      ['beeindruckend', 'впечатляющий', 'Die Musik war beeindruckend.', 'Музыка впечатляла.'],
      ['lustig ↔ traurig', 'смешной ↔ грустный', 'Der Film ist lustig und traurig zugleich.', 'Фильм одновременно смешной и грустный.'],
      ['der Eindruck, die Eindrücke', 'впечатление', 'Welchen Eindruck hat das Stück auf dich gemacht?', 'Какое впечатление произвела пьеса?'],
      ['enttäuscht', 'разочарован', 'Ich war vom Ende enttäuscht.', 'Я был разочарован концовкой.'],
      ['empfehlenswert', 'стоящий, рекомендуемый', 'Der Film ist sehr empfehlenswert.', 'Фильм очень рекомендую.'],
    ]},
    { group: 'Союзы и hin/her', items: [
      ['als / wenn', 'когда (один раз в прошлом / всегда, будущее)', 'Als ich klein war, ging ich oft ins Kino.', 'Когда я был маленьким, часто ходил в кино.'],
      ['während', 'пока, во время', 'Während des Films isst er Popcorn.', 'Во время фильма он ест попкорн.'],
      ['bevor', 'прежде чем', 'Bevor wir gehen, essen wir noch etwas.', 'Прежде чем уйти, мы ещё что-нибудь поедим.'],
      ['sobald', 'как только', 'Sobald ich zu Hause bin, rufe ich dich an.', 'Как только буду дома, позвоню тебе.'],
      ['seitdem', 'с тех пор как', 'Seitdem ich Kinder habe, gehe ich selten aus.', 'С тех пор как у меня дети, я редко выхожу.'],
      ['herein / hinaus', 'внутрь (сюда) / наружу (туда)', 'Kommen Sie herein!', 'Входите!'],
    ]},
  ],

  text: {
    title: 'Der erste Theaterabend',
    paras: [
      ['Als Daniel zum ersten Mal ins Theater ging, war er dreißig Jahre alt. Bis dahin hatte er Theater für langweilig gehalten. Aber seine Freundin Eva hatte zwei Karten für „Faust“ geschenkt bekommen.',
        'Когда Даниэль впервые пошёл в театр, ему было тридцать. До этого он считал театр скучным. Но его подруге Еве подарили два билета на «Фауста».'],
      ['Bevor die Vorstellung begann, tranken sie im Foyer ein Glas Sekt. Sobald es klingelte, gingen alle hinein. Ihre Plätze waren in der fünften Reihe – fast direkt vor der Bühne.',
        'Перед началом спектакля они выпили в фойе по бокалу игристого. Как только прозвенел звонок, все вошли в зал. Их места были в пятом ряду — почти прямо перед сценой.'],
      ['Während der ersten halben Stunde verstand Daniel fast nichts. Die Sprache war alt, die Bühne fast leer. Aber dann kam Mephisto auf die Bühne, und Daniel konnte nicht mehr wegsehen, bis der Vorhang fiel.',
        'В первые полчаса Даниэль почти ничего не понимал. Язык старинный, сцена почти пустая. Но потом на сцену вышел Мефистофель, и Даниэль уже не мог отвести глаз, пока не упал занавес.'],
      ['In der Pause diskutierten sie so laut, dass sich ein älteres Paar umdrehte. „Wenn Sie Fragen zum Text haben“, sagte die Dame lächelnd, „ich bin Deutschlehrerin.“',
        'В антракте они спорили так громко, что пожилая пара обернулась. «Если у вас есть вопросы по тексту, — с улыбкой сказала дама, — я учительница немецкого».'],
      ['Seitdem geht Daniel jeden Monat ins Theater. Und wenn ein Stück ausverkauft ist, wartet er an der Abendkasse, bis jemand eine Karte zurückgibt.',
        'С тех пор Даниэль ходит в театр каждый месяц. А если билеты распроданы, он ждёт у вечерней кассы, пока кто-нибудь не сдаст билет.'],
    ],
    notes: [
      ['halten + A für + A', 'считать кого-то/что-то кем-то/чем-то'],
      ['geschenkt bekommen', 'получить в подарок'],
      ['wegsehen', 'отводить взгляд'],
      ['sich umdrehen', 'оборачиваться'],
      ['die Abendkasse', 'касса, открытая перед спектаклем'],
    ],
  },

  dialogues: [
    { title: 'Идём в кино?', lines: [
      ['Jana', 'Hast du Lust, heute Abend ins Kino zu gehen?', 'Хочешь сегодня вечером в кино?'],
      ['Felix', 'Klar! Was läuft denn?', 'Конечно! А что идёт?'],
      ['Jana', 'Der neue Film von Fatih Akin. Er soll sehr gut sein.', 'Новый фильм Фатиха Акина. Говорят, очень хороший.'],
      ['Felix', 'Um wie viel Uhr?', 'Во сколько?'],
      ['Jana', 'Um 20:15. Bevor wir reingehen, können wir noch etwas essen.', 'В 20:15. Перед тем как зайти, можем ещё перекусить.'],
      ['Felix', 'Gute Idee. Sobald ich mit der Arbeit fertig bin, komme ich zu dir.', 'Хорошая идея. Как только закончу работу, приду к тебе.'],
      ['Jana', 'Und kauf die Karten online, sonst sind sie ausverkauft.', 'И купи билеты онлайн, а то раскупят.'],
      ['Felix', 'Mache ich. Ich nehme Plätze in der Mitte – nicht wieder ganz vorne wie letztes Mal!', 'Сделаю. Возьму места в центре — не как в прошлый раз, в самом первом ряду!'],
    ]},
  ],

  sets: [
    { id: 'alswenn', type: 'choice', opts: ['als', 'wenn'], title: 'als или wenn?',
      items: [
        { q: '___ ich ein Kind war, wohnten wir in Kiew.', a: 'als' },
        { q: 'Immer ___ ich in Wien bin, gehe ich in die Oper.', a: 'wenn' },
        { q: '___ der Film zu Ende war, klatschten alle.', a: 'als' },
        { q: '___ du morgen Zeit hast, gehen wir ins Kino.', a: 'wenn' },
        { q: 'Jedes Mal, ___ er kam, brachte er Blumen mit.', a: 'wenn' },
        { q: '___ ich gestern nach Hause kam, war niemand da.', a: 'als' },
        { q: '___ ich nervös bin, kann ich nicht schlafen.', a: 'wenn' },
      ] },
    { id: 'temp', type: 'choice', opts: ['während', 'bevor', 'bis', 'seitdem', 'sobald'], title: 'Союзы времени',
      items: [
        { q: '___ die Vorstellung beginnt, schalten Sie bitte das Handy aus.', a: 'bevor' },
        { q: 'Warte hier, ___ ich zurückkomme.', a: 'bis' },
        { q: '___ der Film lief, schlief er ein.', a: 'während' },
        { q: '___ ich in Berlin wohne, gehe ich oft ins Theater.', a: 'seitdem' },
        { q: '___ ich zu Hause bin, rufe ich dich an.', a: 'sobald' },
        { q: 'Wir bleiben, ___ der Vorhang fällt.', a: 'bis' },
      ] },
    { id: 'hinher', type: 'choice', title: 'hin или her?',
      items: [
        { q: 'Komm ___! Ich will dir etwas zeigen.', opts: ['her', 'hin'], a: 'her' },
        { q: 'Kommen Sie ___!', hint: 'входите (я внутри)', opts: ['herein', 'hinein'], a: 'herein' },
        { q: '___ kommst du? — Aus Leipzig.', opts: ['Woher', 'Wohin'], a: 'Woher' },
        { q: '___ fährst du im Sommer?', opts: ['Wohin', 'Woher'], a: 'Wohin' },
        { q: 'Er ging aus dem Zimmer ___.', hint: 'вышел (от нас)', opts: ['hinaus', 'heraus'], a: 'hinaus' },
        { q: 'Komm sofort ___!', hint: 'спускайся (я внизу)', opts: ['herunter', 'hinunter'], a: 'herunter' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок слов',
      items: [
        { words: ['Als', 'ich', 'nach Hause', 'kam,', 'war', 'es', 'schon', 'dunkel'], a: 'Als ich nach Hause kam, war es schon dunkel' },
        { words: ['Bevor', 'wir', 'gehen,', 'essen', 'wir', 'noch', 'etwas'], a: 'Bevor wir gehen, essen wir noch etwas' },
        { words: ['Ich', 'warte,', 'bis', 'du', 'fertig', 'bist'], a: 'Ich warte, bis du fertig bist' },
        { words: ['Sobald', 'das Licht', 'ausgeht,', 'wird', 'es', 'still'], a: 'Sobald das Licht ausgeht, wird es still' },
      ] },
  ],

  sentences: [
    ['Когда я впервые был в Вене, я пошёл в оперу.', 'Als ich das erste Mal in Wien war, ging ich in die Oper.'],
    ['Каждый раз, когда я в Берлине, я хожу в театр.', 'Immer wenn ich in Berlin bin, gehe ich ins Theater.'],
    ['Пока шёл фильм, он уснул.', 'Während der Film lief, schlief er ein.'],
    ['Прежде чем начнётся спектакль, выключите телефон.', 'Bevor die Vorstellung beginnt, schalten Sie das Handy aus.'],
    ['Подожди, пока я не вернусь.', 'Warte, bis ich zurückkomme.'],
    ['С тех пор как я живу здесь, я часто хожу в кино.', 'Seitdem ich hier wohne, gehe ich oft ins Kino.'],
    ['Как только я буду дома, я тебе позвоню.', 'Sobald ich zu Hause bin, rufe ich dich an.'],
    ['Что сегодня идёт в кино?', 'Was läuft heute im Kino?'],
    ['Все билеты на концерт распроданы.', 'Das Konzert ist ausverkauft.'],
    ['У нас места в пятом ряду.', 'Wir haben Plätze in der fünften Reihe.'],
    ['Он играет главную роль.', 'Er spielt die Hauptrolle.'],
    ['В антракте мы выпили по бокалу вина.', 'In der Pause haben wir ein Glas Wein getrunken.'],
    ['Фильм идёт в оригинале с субтитрами.', 'Der Film läuft im Original mit Untertiteln.'],
    ['Входите!', 'Kommen Sie herein!'],
    ['Иди сюда!', 'Komm her!'],
    ['Откуда ты? — Из Лейпцига.', 'Woher kommst du? Aus Leipzig.'],
    ['Я считал театр скучным.', 'Ich habe Theater für langweilig gehalten.'],
    ['Выставку можно посмотреть до мая.', 'Die Ausstellung ist bis Mai zu sehen.'],
  ],
});
