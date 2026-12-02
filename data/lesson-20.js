/* Урок 20 · по книге: урок XXI (Notlandung). */
COURSE.lesson({
  id: 'L20',
  num: 20,
  title: 'als ob, уступительные предложения',
  intro: 'Нереальное сравнение: als ob / als wäre + Konjunktiv II. Уступка: obwohl, trotzdem, zwar … aber, auch wenn — и их порядок слов. Суффикс -isch. Тема: авиаперелёт, чрезвычайные ситуации.',

  grammar: `
<h3 class="sub">1. Нереальное сравнение: als ob, als wenn, als</h3>
<p>«Как будто, словно» — с <b>Konjunktiv II</b> (иногда Konjunktiv I в книжной речи):</p>
<table class="rule small">
  <tbody>
    <tr><th>als ob + … глагол в конце</th><td>Er tut so, <b>als ob</b> er nichts <b>wüsste</b>.</td><td>Он делает вид, будто ничего не знает.</td></tr>
    <tr><th>als + глагол сразу</th><td>Er tut so, <b>als wüsste</b> er nichts.</td><td>(то же, короче)</td></tr>
    <tr><th>прошлое</th><td>Sie sah aus, <b>als ob</b> sie nicht <b>geschlafen hätte</b>.</td><td>Она выглядела так, словно не спала.</td></tr>
  </tbody>
</table>
<p>Типичные вводящие глаголы: <i>so tun</i> (делать вид), <i>aussehen</i> (выглядеть), <i>es scheint</i>, <i>sich fühlen</i>, <i>klingen</i>: <i>Es klingt, als würde der Motor brennen.</i></p>
<p class="cmp">Англ. <i>as if he knew</i> — тоже сослагательное. Русское «как будто» использует изъявительное — не переноси это в немецкий.</p>

<h3 class="sub">2. Уступка: obwohl, trotzdem, zwar … aber</h3>
<table class="rule small">
  <thead><tr><th>средство</th><th>тип</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>obwohl (obgleich)</th><td>союз, придаточное — глагол в конце</td><td><b>Obwohl</b> das Wetter schlecht <b>war</b>, startete das Flugzeug.</td></tr>
    <tr><th>trotzdem</th><td>наречие, позиция 1 → инверсия</td><td>Das Wetter war schlecht. <b>Trotzdem startete</b> das Flugzeug.</td></tr>
    <tr><th>trotz + G</th><td>предлог</td><td><b>Trotz des</b> schlechten Wetters startete das Flugzeug.</td></tr>
    <tr><th>zwar … aber</th><td>парный союз</td><td>Der Flug war <b>zwar</b> lang, <b>aber</b> sehr ruhig.</td></tr>
    <tr><th>auch wenn / selbst wenn</th><td>даже если</td><td><b>Auch wenn</b> es regnet, fliegen wir.</td></tr>
    <tr><th>wie … auch</th><td>как бы ни</td><td><b>Wie</b> schwer es <b>auch</b> ist, wir schaffen es.</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p><b>obwohl</b> (хотя — придаточное) ≠ <b>trotzdem</b> (тем не менее — главное). Частая ошибка: <s>Trotzdem es regnete</s> → <i>Obwohl es regnete</i>.</p>
  <p>Противопоставление (не уступка): <b>während</b>, <b>wohingegen</b> — «тогда как»: <i>Ich fliege gern, während meine Frau Angst hat.</i></p>
</div>
<p>Ряд «причина ↔ уступка»: <i>weil / deshalb / wegen</i> ↔ <i>obwohl / trotzdem / trotz</i> — удобно учить парами.</p>

<h3 class="sub">3. Суффикс -isch</h3>
<p>Прилагательные от названий стран, народов и иностранных основ: <i>Russland → russisch, Italien → italienisch, Japan → japanisch</i>;
  <i>die Technik → technisch, die Politik → politisch, der Typ → typisch, die Praxis → praktisch, der Himmel → himmlisch</i>.
  Иногда с оттенком неодобрения: <i>kindlich</i> (детский — нейтр.) vs <i>kindisch</i> (ребяческий).</p>
`,

  words: [
    { group: 'Авиаперелёт', items: [
      ['das Flugzeug, die Flugzeuge', 'самолёт', 'Das Flugzeug ist pünktlich gelandet.', 'Самолёт приземлился вовремя.'],
      ['starten ↔ landen', 'взлетать ↔ приземляться', 'Wir landen in zwanzig Minuten.', 'Мы приземлимся через двадцать минут.'],
      ['die Landung / die Notlandung', 'посадка / аварийная посадка', 'Der Pilot musste eine Notlandung machen.', 'Пилоту пришлось совершить аварийную посадку.'],
      ['der Pilot / die Pilotin', 'пилот', 'Der Pilot begrüßt die Passagiere.', 'Пилот приветствует пассажиров.'],
      ['die Besatzung', 'экипаж', 'Die Besatzung blieb ruhig.', 'Экипаж сохранял спокойствие.'],
      ['der Flugbegleiter / die Flugbegleiterin', 'бортпроводник / стюардесса', 'Die Flugbegleiterin bringt Getränke.', 'Стюардесса разносит напитки.'],
      ['der Passagier, die Passagiere', 'пассажир', 'An Bord waren 180 Passagiere.', 'На борту было 180 пассажиров.'],
      ['an Bord', 'на борту', 'Willkommen an Bord!', 'Добро пожаловать на борт!'],
      ['sich anschnallen', 'пристёгиваться', 'Bitte schnallen Sie sich an.', 'Пожалуйста, пристегнитесь.'],
      ['die Turbulenz, die Turbulenzen', 'турбулентность', 'Wegen Turbulenzen müssen alle sitzen bleiben.', 'Из-за турбулентности все должны оставаться на местах.'],
      ['der Notausgang, die Notausgänge', 'аварийный выход', 'Die Notausgänge befinden sich vorne und hinten.', 'Аварийные выходы находятся спереди и сзади.'],
      ['die Sicherheit', 'безопасность', 'Ihre Sicherheit ist uns wichtig.', 'Ваша безопасность для нас важна.'],
    ]},
    { group: 'Чрезвычайная ситуация', items: [
      ['der Notfall, die Notfälle', 'экстренный случай', 'Im Notfall rufen Sie 112.', 'В экстренном случае звоните 112.'],
      ['der Unfall, die Unfälle', 'несчастный случай, авария', 'Bei dem Unfall wurde niemand verletzt.', 'В аварии никто не пострадал.'],
      ['verletzt', 'раненый, пострадавший', 'Zwei Personen wurden leicht verletzt.', 'Двое получили лёгкие травмы.'],
      ['retten / die Rettung', 'спасать / спасение', 'Die Feuerwehr rettete alle Passagiere.', 'Пожарные спасли всех пассажиров.'],
      ['die Feuerwehr', 'пожарная команда', 'Die Feuerwehr war sofort da.', 'Пожарные сразу приехали.'],
      ['die Angst / Angst haben vor + D', 'страх / бояться', 'Viele Menschen haben Angst vor dem Fliegen.', 'Многие боятся летать.'],
      ['die Panik', 'паника', 'Es gab keine Panik.', 'Паники не было.'],
      ['ruhig bleiben', 'сохранять спокойствие', 'Bitte bleiben Sie ruhig!', 'Пожалуйста, сохраняйте спокойствие!'],
      ['der Motor, die Motoren', 'двигатель', 'Ein Motor war ausgefallen.', 'Один двигатель отказал.'],
      ['die Ursache, die Ursachen', 'причина', 'Die Ursache des Problems ist noch unklar.', 'Причина проблемы пока неясна.'],
      ['passieren (ist passiert)', 'случаться', 'Was ist passiert?', 'Что случилось?'],
    ]},
    { group: 'Грамматика урока', items: [
      ['als ob / als wenn', 'как будто', 'Er tut so, als ob nichts passiert wäre.', 'Он делает вид, будто ничего не случилось.'],
      ['so tun, als ob', 'делать вид', 'Tu nicht so, als ob du schläfst!', 'Не притворяйся, что спишь!'],
      ['obwohl', 'хотя', 'Obwohl ich Angst hatte, bin ich geflogen.', 'Хотя мне было страшно, я полетел.'],
      ['trotzdem', 'тем не менее', 'Ich hatte Angst. Trotzdem bin ich geflogen.', 'Мне было страшно. Тем не менее я полетел.'],
      ['auch wenn', 'даже если', 'Auch wenn es regnet, gehen wir raus.', 'Даже если пойдёт дождь, мы выйдем.'],
      ['typisch / praktisch / technisch', 'типичный / практичный / технический', 'Es war ein technisches Problem.', 'Это была техническая проблема.'],
    ]},
  ],

  text: {
    title: 'Notlandung',
    paras: [
      ['Der Flug von Frankfurt nach Lissabon hatte ganz normal begonnen. Obwohl das Wetter über den Alpen unruhig war, servierten die Flugbegleiter Kaffee, als ob nichts wäre.',
        'Рейс из Франкфурта в Лиссабон начался совершенно обычно. Хотя погода над Альпами была неспокойной, бортпроводники разносили кофе, будто ничего не происходит.'],
      ['Nach etwa einer Stunde hörten die Passagiere ein lautes Geräusch. Es klang, als wäre etwas explodiert. Kurz darauf meldete sich der Kapitän: „Wir haben ein technisches Problem mit einem Triebwerk. Wir werden in Lyon landen. Es besteht keine Gefahr.“',
        'Примерно через час пассажиры услышали громкий звук. Звучало так, словно что-то взорвалось. Вскоре капитан объявил: «У нас техническая неполадка с одним из двигателей. Мы сядем в Лионе. Опасности нет».'],
      ['Zwar sprach der Kapitän sehr ruhig, aber einige Passagiere bekamen Angst. Ein älterer Herr tat so, als ob er schliefe, doch seine Hände zitterten. Die Flugbegleiter gingen durch die Reihen und erklärten, was zu tun sei.',
        'Капитан, правда, говорил очень спокойно, но некоторые пассажиры испугались. Пожилой господин делал вид, что спит, но руки у него дрожали. Бортпроводники ходили между рядами и объясняли, что нужно делать.'],
      ['Die Landung in Lyon war hart, aber sicher. Feuerwehrwagen standen bereit, wurden aber nicht gebraucht. Niemand wurde verletzt. Als das Flugzeug stand, klatschten alle – auch wenn das manche für typisch touristisch halten.',
        'Посадка в Лионе была жёсткой, но безопасной. Пожарные машины стояли наготове, но не понадобились. Никто не пострадал. Когда самолёт остановился, все зааплодировали — даже если кто-то считает это типично туристическим.'],
      ['Trotz der Verspätung von sechs Stunden beschwerte sich kaum jemand. „Ich hatte immer Angst vor dem Fliegen“, sagte eine junge Frau später. „Und jetzt? Komisch – jetzt fühle ich mich, als könnte mir nichts mehr passieren.“',
        'Несмотря на шестичасовую задержку, почти никто не жаловался. «Я всегда боялась летать, — сказала потом молодая женщина. — А теперь? Странно — теперь мне кажется, что со мной уже ничего не может случиться».'],
    ],
    notes: [
      ['das Triebwerk', 'реактивный двигатель'],
      ['sich melden', 'выйти на связь, объявить'],
      ['zittern', 'дрожать'],
      ['was zu tun sei', 'что нужно делать (Konjunktiv I, косвенная речь — урок 23)'],
      ['bereitstehen', 'стоять наготове'],
    ],
  },

  dialogues: [
    { title: 'Страх полёта', lines: [
      ['Nina', 'Du siehst aus, als hättest du ein Gespenst gesehen. Alles in Ordnung?', 'Ты выглядишь так, будто привидение увидел. Всё в порядке?'],
      ['Paul', 'Ich fliege morgen nach New York, obwohl ich schreckliche Flugangst habe.', 'Завтра я лечу в Нью-Йорк, хотя ужасно боюсь летать.'],
      ['Nina', 'Und warum fliegst du dann?', 'А зачем тогда летишь?'],
      ['Paul', 'Mein Chef besteht darauf. Zwar habe ich versucht, eine Videokonferenz vorzuschlagen, aber er wollte nicht.', 'Мой начальник настаивает. Я, правда, пытался предложить видеоконференцию, но он не захотел.'],
      ['Nina', 'Fliegen ist statistisch sicherer als Autofahren.', 'Статистически летать безопаснее, чем ездить на машине.'],
      ['Paul', 'Das weiß ich. Trotzdem fühle ich mich, als würde ich gleich sterben.', 'Я это знаю. И всё равно мне кажется, что я сейчас умру.'],
      ['Nina', 'Auch wenn es schwer ist – denk an die Landung in New York!', 'Даже если тяжело — думай о посадке в Нью-Йорке!'],
    ]},
  ],

  sets: [
    { id: 'alsob', type: 'choice', title: 'als ob / als + Konjunktiv II',
      items: [
        { q: 'Er tut so, als ob er nichts ___.', hint: 'wissen', opts: ['wüsste', 'weiß', 'wusste'], a: 'wüsste' },
        { q: 'Er tut so, als ___ er nichts.', hint: 'wissen', opts: ['wüsste', 'ob wüsste', 'weiß'], a: 'wüsste' },
        { q: 'Sie sieht aus, als ob sie krank ___.', opts: ['wäre', 'ist', 'war'], a: 'wäre' },
        { q: 'Es klang, als ___ etwas explodiert.', opts: ['wäre', 'hätte', 'würde'], a: 'wäre' },
        { q: 'Du siehst aus, als ___ du nicht geschlafen.', opts: ['hättest', 'wärst', 'würdest'], a: 'hättest' },
        { q: 'Er spricht, als ob er der Chef ___.', opts: ['wäre', 'sei', 'ist'], a: ['wäre', 'sei'] },
      ] },
    { id: 'konz', type: 'choice', opts: ['obwohl', 'trotzdem', 'trotz', 'weil', 'deshalb'], title: 'obwohl, trotzdem, trotz — или причина?',
      items: [
        { q: '___ das Wetter schlecht war, startete das Flugzeug.', a: 'obwohl' },
        { q: 'Das Wetter war schlecht. ___ startete das Flugzeug.', a: 'trotzdem' },
        { q: '___ des schlechten Wetters startete das Flugzeug.', a: 'trotz' },
        { q: '___ das Wetter schlecht war, blieb das Flugzeug am Boden.', a: 'weil' },
        { q: 'Das Wetter war schlecht, ___ blieb das Flugzeug am Boden.', a: 'deshalb' },
        { q: 'Ich habe Angst vor dem Fliegen. ___ fliege ich oft.', a: 'trotzdem' },
        { q: 'Er kam pünktlich, ___ er im Stau stand.', a: 'obwohl' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок слов: obwohl vs trotzdem',
      items: [
        { words: ['Obwohl', 'ich', 'Angst', 'hatte,', 'bin', 'ich', 'geflogen'], a: 'Obwohl ich Angst hatte, bin ich geflogen' },
        { words: ['Ich', 'hatte', 'Angst,', 'trotzdem', 'bin', 'ich', 'geflogen'], a: 'Ich hatte Angst, trotzdem bin ich geflogen' },
        { words: ['Der Flug', 'war', 'zwar', 'lang,', 'aber', 'sehr', 'ruhig'], a: 'Der Flug war zwar lang, aber sehr ruhig' },
        { words: ['Er', 'tut', 'so,', 'als', 'wüsste', 'er', 'nichts'], a: 'Er tut so, als wüsste er nichts' },
      ] },
    { id: 'isch', type: 'choice', title: 'Прилагательные на -isch',
      items: [
        { q: 'Italien → ___', opts: ['italienisch', 'italisch', 'italianisch'], a: 'italienisch' },
        { q: 'die Technik → ___', opts: ['technisch', 'techniklich', 'technikisch'], a: 'technisch' },
        { q: 'die Praxis → ___', opts: ['praktisch', 'praxisch', 'praktlich'], a: 'praktisch' },
        { q: 'Das ist ___ für ihn.', hint: 'типично', opts: ['typisch', 'typlich', 'typig'], a: 'typisch' },
      ] },
  ],

  sentences: [
    ['Он делает вид, будто ничего не знает.', 'Er tut so, als ob er nichts wüsste.'],
    ['Ты выглядишь так, будто не спал.', 'Du siehst aus, als hättest du nicht geschlafen.'],
    ['Звучало так, словно что-то взорвалось.', 'Es klang, als wäre etwas explodiert.'],
    ['Хотя погода была плохая, самолёт взлетел.', 'Obwohl das Wetter schlecht war, startete das Flugzeug.'],
    ['Мне было страшно. Тем не менее я полетел.', 'Ich hatte Angst. Trotzdem bin ich geflogen.'],
    ['Несмотря на задержку, никто не жаловался.', 'Trotz der Verspätung hat sich niemand beschwert.'],
    ['Полёт был, правда, длинным, но очень спокойным.', 'Der Flug war zwar lang, aber sehr ruhig.'],
    ['Даже если пойдёт дождь, мы полетим.', 'Auch wenn es regnet, fliegen wir.'],
    ['Пожалуйста, пристегнитесь.', 'Bitte schnallen Sie sich an.'],
    ['Мы приземлимся через двадцать минут.', 'Wir landen in zwanzig Minuten.'],
    ['Пилоту пришлось совершить аварийную посадку.', 'Der Pilot musste eine Notlandung machen.'],
    ['Никто не пострадал.', 'Niemand wurde verletzt.'],
    ['Пожалуйста, сохраняйте спокойствие!', 'Bitte bleiben Sie ruhig!'],
    ['Многие боятся летать.', 'Viele Menschen haben Angst vor dem Fliegen.'],
    ['Причина пока неясна.', 'Die Ursache ist noch unklar.'],
    ['Это была техническая неполадка.', 'Es war ein technisches Problem.'],
    ['В экстренном случае звоните 112.', 'Im Notfall rufen Sie 112 an.'],
    ['Что случилось?', 'Was ist passiert?'],
  ],
});
