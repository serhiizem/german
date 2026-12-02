/* Урок 18 · по книге: урок XIX (Eine Reise … Fortsetzung). */
COURSE.lesson({
  id: 'L18',
  num: 18,
  title: 'Конъюнктив II',
  intro: 'Сослагательное наклонение: würde + Inf, wäre, hätte, könnte, käme…; прошедшее (hätte gemacht, wäre gefahren); нереальные условия и желания, вежливые просьбы, советы. Суффиксы -haft, -sam. Тема: мечты, планы, «что было бы, если…».',

  grammar: `
<h3 class="sub">1. Что выражает Konjunktiv II</h3>
<p>Это русское «бы» и английские <i>would / were / could</i>: нереальность, желание, вежливость, совет.</p>
<table class="rule small">
  <tbody>
    <tr><th>нереальное условие</th><td>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich mehr reisen.</td><td>Если бы у меня было время, я бы больше путешествовал.</td></tr>
    <tr><th>нереальное желание</th><td>Wenn ich doch mehr Urlaub <b>hätte</b>! / <b>Hätte</b> ich nur mehr Urlaub!</td><td>Вот бы у меня было больше отпуска!</td></tr>
    <tr><th>вежливая просьба</th><td><b>Könnten</b> Sie mir helfen? <b>Würden</b> Sie bitte das Fenster schließen? Ich <b>hätte</b> gern einen Tee.</td><td>Не могли бы вы…?</td></tr>
    <tr><th>совет</th><td>Du <b>solltest</b> mehr schlafen. An deiner Stelle <b>würde</b> ich das nicht tun.</td><td>Тебе бы стоило… На твоём месте я бы…</td></tr>
    <tr><th>осторожное мнение</th><td>Ich <b>würde</b> sagen, … / Das <b>wäre</b> schön.</td><td>Я бы сказал…</td></tr>
  </tbody>
</table>

<h3 class="sub">2. Формы настоящего времени</h3>
<p><b>Большинство глаголов</b> — описательно: <b>würde</b> + инфинитив: <i>ich würde fahren, du würdest fahren, er würde fahren, wir würden fahren</i>.</p>
<p><b>Свои формы</b> (обязательно знать) — от основы Präteritum + умлаут + окончания -e, -est, -e, -en, -et, -en:</p>
<table class="rule small">
  <thead><tr><th>Inf</th><th>Prät.</th><th>Konj. II</th><th></th><th>Inf</th><th>Prät.</th><th>Konj. II</th></tr></thead>
  <tbody>
    <tr><td>sein</td><td>war</td><td><b>wäre</b></td><td></td><td>können</td><td>konnte</td><td><b>könnte</b></td></tr>
    <tr><td>haben</td><td>hatte</td><td><b>hätte</b></td><td></td><td>müssen</td><td>musste</td><td><b>müsste</b></td></tr>
    <tr><td>werden</td><td>wurde</td><td><b>würde</b></td><td></td><td>dürfen</td><td>durfte</td><td><b>dürfte</b></td></tr>
    <tr><td>wissen</td><td>wusste</td><td><b>wüsste</b></td><td></td><td>sollen / wollen</td><td>sollte / wollte</td><td><b>sollte / wollte</b> (без умлаута)</td></tr>
    <tr><td>kommen</td><td>kam</td><td><b>käme</b></td><td></td><td>gehen</td><td>ging</td><td><b>ginge</b></td></tr>
    <tr><td>geben</td><td>gab</td><td><b>gäbe</b> (es gäbe)</td><td></td><td>brauchen</td><td>brauchte</td><td><b>bräuchte</b></td></tr>
  </tbody>
</table>
<p class="cmp">Формы других сильных глаголов (<i>führe, läse, flöge</i>) звучат книжно — в речи используют <i>würde</i> + Inf.
  Слабые глаголы совпадают с Präteritum (<i>ich machte</i>), поэтому тоже — <i>würde machen</i>.</p>

<h3 class="sub">3. Прошедшее время: hätte / wäre + Partizip II</h3>
<p>О том, что <b>могло бы случиться, но не случилось</b>: <i>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich früher <b>gekommen</b>.</i> — «Если бы я это знал, я бы пришёл раньше».</p>
<p>С модальными — двойной инфинитив: <i>Du <b>hättest</b> mich anrufen <b>sollen</b>.</i> — «Тебе следовало мне позвонить». <i>Das <b>hätte</b> ich nie machen <b>können</b>.</i></p>
<div class="tip warn">
  <p>В русском «бы» одно на все времена; в немецком важно различать: <i>Wenn ich Zeit <b>hätte</b></i> (сейчас нет) vs <i>Wenn ich Zeit <b>gehabt hätte</b></i> (тогда не было).</p>
  <p><b>würde</b> в придаточном с wenn обычно не ставят, если есть своя форма: <i>Wenn ich reich <b>wäre</b></i>, а не <s>wenn ich reich sein würde</s>.</p>
</div>

<h3 class="sub">4. Суффиксы -haft и -sam</h3>
<p><b>-haft</b> — «имеющий свойство»: <i>fehlerhaft</i> (с ошибками), <i>dauerhaft</i> (длительный), <i>ernsthaft</i> (серьёзный), <i>zweifelhaft</i> (сомнительный), <i>märchenhaft</i> (сказочный).
  <b>-sam</b> — «склонный к»: <i>sparsam</i> (экономный), <i>langsam</i>, <i>einsam</i> (одинокий), <i>gemeinsam</i> (совместный), <i>aufmerksam</i> (внимательный), <i>wirksam</i> (действенный).</p>
`,

  words: [
    { group: 'Мечты и планы', items: [
      ['der Traum, die Träume', 'мечта; сон', 'Das ist mein Traum.', 'Это моя мечта.'],
      ['träumen von + D', 'мечтать о', 'Ich träume von einem Haus am Meer.', 'Я мечтаю о доме у моря.'],
      ['der Wunsch, die Wünsche', 'желание', 'Hast du einen Wunsch?', 'У тебя есть желание?'],
      ['die Weltreise, die Weltreisen', 'кругосветное путешествие', 'Wenn ich reich wäre, würde ich eine Weltreise machen.', 'Если бы я был богат, я бы поехал в кругосветку.'],
      ['im Lotto gewinnen', 'выиграть в лотерею', 'Was würdest du tun, wenn du im Lotto gewinnen würdest?', 'Что бы ты сделал, если бы выиграл в лотерею?'],
      ['reich ↔ arm', 'богатый ↔ бедный', 'Er ist nicht reich, aber glücklich.', 'Он не богат, но счастлив.'],
      ['das Abenteuer, die Abenteuer', 'приключение', 'Die Reise war ein echtes Abenteuer.', 'Поездка была настоящим приключением.'],
      ['die Möglichkeit, die Möglichkeiten', 'возможность', 'Wenn ich die Möglichkeit hätte, würde ich im Ausland leben.', 'Будь у меня возможность, я бы жил за границей.'],
      ['das Ausland', 'заграница', 'Sie hat ein Jahr im Ausland gelebt.', 'Она год прожила за границей.'],
      ['auswandern', 'эмигрировать', 'Würdest du auswandern?', 'Ты бы эмигрировал?'],
      ['die Stelle: an deiner Stelle', 'место: на твоём месте', 'An deiner Stelle würde ich das Angebot annehmen.', 'На твоём месте я бы принял предложение.'],
      ['der Rat / der Ratschlag', 'совет', 'Kannst du mir einen Rat geben?', 'Можешь дать мне совет?'],
      ['bereuen', 'сожалеть, раскаиваться', 'Ich bereue nichts.', 'Я ни о чём не жалею.'],
      ['ändern', 'менять', 'Wenn ich etwas ändern könnte, …', 'Если бы я мог что-то изменить…'],
      ['vorschlagen (schlägt vor)', 'предлагать', 'Ich würde vorschlagen, dass wir morgen fahren.', 'Я бы предложил поехать завтра.'],
    ]},
    { group: 'Вежливые фразы', items: [
      ['Könnten Sie …?', 'Не могли бы вы…?', 'Könnten Sie mir bitte helfen?', 'Не могли бы вы мне помочь?'],
      ['Würden Sie bitte …?', 'Будьте добры…', 'Würden Sie bitte das Fenster schließen?', 'Закройте, пожалуйста, окно.'],
      ['Ich hätte gern …', 'Я бы хотел…', 'Ich hätte gern ein Zimmer mit Balkon.', 'Я бы хотел номер с балконом.'],
      ['Wäre es möglich, …?', 'Было бы возможно…?', 'Wäre es möglich, später auszuchecken?', 'Можно ли выехать позже?'],
      ['Du solltest …', 'Тебе следовало бы…', 'Du solltest mehr schlafen.', 'Тебе бы побольше спать.'],
      ['Das wäre schön / nett.', 'Было бы здорово / мило.', 'Das wäre sehr nett von Ihnen.', 'Это было бы очень любезно с вашей стороны.'],
    ]},
    { group: 'Прилагательные', items: [
      ['sparsam', 'экономный', 'Wir müssen sparsam sein.', 'Нам нужно экономить.'],
      ['gemeinsam', 'совместный, вместе', 'Wir planen die Reise gemeinsam.', 'Мы планируем поездку вместе.'],
      ['einsam', 'одинокий', 'Im Ausland war sie oft einsam.', 'За границей ей часто было одиноко.'],
      ['ernsthaft', 'серьёзный', 'Denkst du ernsthaft darüber nach?', 'Ты серьёзно об этом думаешь?'],
      ['märchenhaft', 'сказочный', 'Die Landschaft war märchenhaft.', 'Пейзаж был сказочный.'],
    ]},
  ],

  text: {
    title: 'Was wäre, wenn …?',
    paras: [
      ['„Was würdest du machen, wenn du ein Jahr frei hättest?“ – diese Frage stellte Lena ihren Freunden an einem langen Abend. Die Antworten waren überraschend.',
        '«Что бы ты делал, если бы у тебя был свободный год?» — этот вопрос Лена задала друзьям одним долгим вечером. Ответы оказались неожиданными.'],
      ['Max musste nicht lange überlegen: „Ich würde mit dem Fahrrad von Berlin nach Peking fahren. Wenn ich jünger wäre, hätte ich das längst gemacht.“ – „Du bist 32!“, lachte Lena. „Eben“, sagte Max.',
        'Максу не пришлось долго думать: «Я бы поехал на велосипеде из Берлина в Пекин. Будь я помоложе, давно бы это сделал». — «Тебе 32!» — засмеялась Лена. «Вот именно», — сказал Макс.'],
      ['Sara war vorsichtiger: „Ich wüsste gar nicht, was ich tun sollte. Wahrscheinlich würde ich erst mal zwei Monate schlafen. Danach könnte ich vielleicht Spanisch lernen – in Spanien natürlich.“',
        'Сара была осторожнее: «Я бы даже не знала, что делать. Наверное, сначала два месяца спала бы. Потом, может, выучила бы испанский — в Испании, конечно».'],
      ['Nur Thomas schwieg. Schließlich sagte er: „Vor fünf Jahren hatte ich so ein Jahr. Ich hätte reisen können, aber ich bin zu Hause geblieben, weil ich Angst hatte. Wenn ich damals mutiger gewesen wäre, wäre mein Leben heute vielleicht anders.“',
        'Только Томас молчал. Наконец он сказал: «Пять лет назад у меня был такой год. Я мог бы путешествовать, но остался дома, потому что боялся. Будь я тогда смелее, моя жизнь сегодня, может, была бы другой».'],
      ['Es wurde still. Dann hob Lena ihr Glas: „Dann machen wir es jetzt – gemeinsam. Nicht ein Jahr, aber zwei Wochen. Wo würden wir hinfahren?“ Und diesmal hatte jeder sofort eine Antwort.',
        'Стало тихо. Потом Лена подняла бокал: «Тогда сделаем это сейчас — вместе. Не год, но две недели. Куда бы мы поехали?» И на этот раз у каждого сразу нашёлся ответ.'],
    ],
    notes: [
      ['längst', 'давно (уже)'],
      ['eben', 'вот именно'],
      ['erst mal', 'для начала, сначала'],
      ['mutig', 'смелый'],
    ],
  },

  dialogues: [
    { title: 'Совет другу', lines: [
      ['Anna', 'Ich habe ein Jobangebot aus Zürich bekommen. Was würdest du an meiner Stelle machen?', 'Я получила предложение о работе из Цюриха. Что бы ты сделал на моём месте?'],
      ['Ben', 'Ich würde es sofort annehmen! Das Gehalt wäre sicher viel höher.', 'Я бы сразу согласился! Зарплата наверняка была бы намного выше.'],
      ['Anna', 'Ja, aber dann wäre ich weit weg von meiner Familie.', 'Да, но тогда я была бы далеко от семьи.'],
      ['Ben', 'Zürich ist nicht so weit. Du könntest jedes Wochenende nach Hause fahren.', 'Цюрих не так уж далеко. Ты могла бы каждые выходные ездить домой.'],
      ['Anna', 'Hm. Und wenn es mir dort nicht gefallen würde?', 'Хм. А если бы мне там не понравилось?'],
      ['Ben', 'Dann kämst du einfach zurück. Aber du würdest es bereuen, wenn du es nicht versuchen würdest.', 'Тогда ты бы просто вернулась. Но ты бы пожалела, если бы не попробовала.'],
      ['Anna', 'Du hast recht. Ich sollte es wenigstens versuchen.', 'Ты прав. Мне стоит хотя бы попробовать.'],
    ]},
  ],

  sets: [
    { id: 'form', type: 'choice', title: 'Формы Konjunktiv II',
      items: [
        { q: 'Wenn ich Zeit ___, würde ich mehr reisen.', opts: ['hätte', 'habe', 'hatte'], a: 'hätte' },
        { q: 'Wenn ich reich ___, würde ich ein Haus kaufen.', opts: ['wäre', 'war', 'bin'], a: 'wäre' },
        { q: '___ Sie mir bitte helfen?', opts: ['Könnten', 'Konnten', 'Können'], a: ['Könnten', 'Können'], note: 'Können Sie…? — тоже вежливо, Könnten Sie…? — ещё вежливее.' },
        { q: 'Ich ___ gern einen Kaffee.', opts: ['hätte', 'hatte', 'würde'], a: 'hätte' },
        { q: 'Du ___ mehr schlafen.', hint: 'совет', opts: ['solltest', 'sollst', 'sollte'], a: 'solltest' },
        { q: 'Wenn er hier ___, wäre alles einfacher.', hint: 'kommen', opts: ['käme', 'kam', 'kommt'], a: 'käme' },
        { q: 'Ich ___ nicht, was ich sagen soll.', hint: 'wissen', opts: ['wüsste', 'wusste', 'weiß'], a: ['wüsste', 'weiß'] },
        { q: 'Wenn es keinen Stau ___, wären wir schon da.', hint: 'es gibt', opts: ['gäbe', 'gab', 'gibt'], a: 'gäbe' },
      ] },
    { id: 'past', type: 'choice', title: 'Настоящее или прошедшее?',
      items: [
        { q: 'Wenn ich das gewusst ___, wäre ich früher gekommen.', opts: ['hätte', 'wäre', 'würde'], a: 'hätte' },
        { q: 'Wenn wir den Zug nicht verpasst hätten, ___ wir pünktlich gewesen.', opts: ['wären', 'hätten', 'würden'], a: 'wären' },
        { q: 'Du hättest mich anrufen ___.', opts: ['sollen', 'gesollt', 'sollten'], a: 'sollen' },
        { q: 'Wenn ich jetzt Urlaub ___, würde ich ans Meer fahren.', opts: ['hätte', 'gehabt hätte', 'hatte'], a: 'hätte' },
        { q: 'Wenn du gestern gekommen ___, hättest du ihn getroffen.', opts: ['wärst', 'hättest', 'würdest'], a: 'wärst' },
      ] },
    { id: 'polite', type: 'choice', title: 'Как сказать вежливее?',
      items: [
        { q: 'Gib mir das Salz! → ___', opts: ['Könntest du mir bitte das Salz geben?', 'Du gibst mir das Salz.', 'Gibst du das Salz?'], a: 'Könntest du mir bitte das Salz geben?' },
        { q: 'Ich will ein Zimmer. → ___', opts: ['Ich hätte gern ein Zimmer.', 'Ich habe ein Zimmer.', 'Ein Zimmer, schnell!'], a: 'Ich hätte gern ein Zimmer.' },
        { q: 'Mach das nicht! → ___', opts: ['An deiner Stelle würde ich das nicht machen.', 'Du machst das nicht.', 'Machst du das nicht?'], a: 'An deiner Stelle würde ich das nicht machen.' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок слов',
      items: [
        { words: ['Wenn', 'ich', 'Zeit', 'hätte,', 'würde', 'ich', 'mehr', 'reisen'], a: 'Wenn ich Zeit hätte, würde ich mehr reisen' },
        { words: ['Hätte', 'ich', 'nur', 'mehr', 'Urlaub'], a: 'Hätte ich nur mehr Urlaub' },
        { words: ['An deiner Stelle', 'würde', 'ich', 'das Angebot', 'annehmen'], a: 'An deiner Stelle würde ich das Angebot annehmen' },
        { words: ['Du', 'hättest', 'mich', 'anrufen', 'sollen'], a: 'Du hättest mich anrufen sollen' },
      ] },
  ],

  sentences: [
    ['Если бы у меня было время, я бы больше путешествовал.', 'Wenn ich Zeit hätte, würde ich mehr reisen.'],
    ['Если бы я был богат, я бы купил дом у моря.', 'Wenn ich reich wäre, würde ich ein Haus am Meer kaufen.'],
    ['Вот бы у меня было больше отпуска!', 'Hätte ich nur mehr Urlaub!'],
    ['Не могли бы вы мне помочь?', 'Könnten Sie mir bitte helfen?'],
    ['Я бы хотел номер с балконом.', 'Ich hätte gern ein Zimmer mit Balkon.'],
    ['Тебе стоило бы больше спать.', 'Du solltest mehr schlafen.'],
    ['На твоём месте я бы принял предложение.', 'An deiner Stelle würde ich das Angebot annehmen.'],
    ['Если бы я это знал, я бы пришёл раньше.', 'Wenn ich das gewusst hätte, wäre ich früher gekommen.'],
    ['Тебе следовало мне позвонить.', 'Du hättest mich anrufen sollen.'],
    ['Что бы ты сделал, если бы выиграл миллион?', 'Was würdest du machen, wenn du eine Million gewinnen würdest?'],
    ['Я бы не знал, что сказать.', 'Ich wüsste nicht, was ich sagen sollte.'],
    ['Было бы здорово, если бы ты пришёл.', 'Es wäre schön, wenn du kommen würdest.'],
    ['Можно ли выехать из номера позже?', 'Wäre es möglich, später auszuchecken?'],
    ['Без пробки мы бы уже были на месте.', 'Ohne Stau wären wir schon da.'],
    ['Я мог бы путешествовать, но остался дома.', 'Ich hätte reisen können, aber ich bin zu Hause geblieben.'],
    ['Я ни о чём не жалею.', 'Ich bereue nichts.'],
    ['Мы планируем поездку вместе.', 'Wir planen die Reise gemeinsam.'],
    ['Пейзаж был сказочный.', 'Die Landschaft war märchenhaft.'],
  ],
});
