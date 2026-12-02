/* Урок 23 · по книге: урок XXIV (Auf dem Kongress). */
COURSE.lesson({
  id: 'L23',
  num: 23,
  title: 'Косвенная речь',
  intro: 'Indirekte Rede: Konjunktiv I и когда его заменяет Konjunktiv II, времена (er sei gekommen, er werde kommen), косвенные вопросы и просьбы (sollen, mögen), разговорный вариант с Indikativ. Компонент -freundlich. Тема: конференция и деловое общение.',

  grammar: `
<h3 class="sub">1. Зачем нужна косвенная речь в Konjunktiv</h3>
<p>Konjunktiv I показывает: «<b>это сказал он, а не я</b>» — говорящий дистанцируется. Это стандарт новостей, протоколов, отчётов, научных текстов.
  По-русски — «по его словам», «якобы», «он сказал, что…»; англ. <i>he said he was</i> (сдвиг времени).</p>
<div class="examples">
  <p class="ex"><span class="de">Der Minister sagte, die Lage sei stabil.</span> <span class="ru">— Министр сказал, что ситуация стабильна (по его словам).</span></p>
</div>
<p class="cmp">В немецком <b>нет согласования времён</b> как в английском: время выбирается по отношению к моменту высказывания, а не к глаголу «сказал».</p>

<h3 class="sub">2. Формы и правило замены</h3>
<p>Konjunktiv I (основа инфинитива + -e, -est, -e, -en, -et, -en). Если форма совпадает с Indikativ — берём <b>Konjunktiv II</b>; если и та совпадает или звучит старомодно — <b>würde + Inf</b>.</p>
<table class="rule small">
  <thead><tr><th></th><th>Konj. I</th><th>совпадает?</th><th>что используем</th></tr></thead>
  <tbody>
    <tr><th>er</th><td>komme, habe, sei, könne</td><td>нет</td><td><b>er komme, er habe, er sei</b></td></tr>
    <tr><th>ich / wir / sie</th><td>komme / kommen</td><td>да (= Indikativ)</td><td><b>Konj. II</b>: ich käme, sie kämen / sie würden kommen</td></tr>
    <tr><th>sie (мн.) haben</th><td>haben</td><td>да</td><td><b>sie hätten</b></td></tr>
    <tr><th>sein</th><td>ich sei, du seist, er sei, wir seien, sie seien</td><td>никогда</td><td>всегда Konj. I</td></tr>
  </tbody>
</table>

<h3 class="sub">3. Время в косвенной речи</h3>
<table class="rule small">
  <thead><tr><th>прямая речь</th><th>косвенная речь</th></tr></thead>
  <tbody>
    <tr><td>„Ich <b>bin</b> müde.“ (настоящее)</td><td>Er sagt, er <b>sei</b> müde.</td></tr>
    <tr><td>„Ich <b>war</b> / <b>bin gewesen</b> müde.“ (любое прошедшее)</td><td>Er sagt, er <b>sei</b> müde <b>gewesen</b>.</td></tr>
    <tr><td>„Ich <b>habe</b> das Projekt <b>beendet</b>.“</td><td>Er sagt, er <b>habe</b> das Projekt <b>beendet</b>.</td></tr>
    <tr><td>„Ich <b>werde</b> kommen.“ (будущее)</td><td>Er sagt, er <b>werde</b> kommen.</td></tr>
  </tbody>
</table>
<p>Три прошедших времени (Präteritum, Perfekt, Plusquamperfekt) сливаются в одну форму: <b>sei/habe + Partizip II</b>.</p>

<h3 class="sub">4. Вопросы и просьбы</h3>
<table class="rule small">
  <tbody>
    <tr><th>вопрос без вопр. слова</th><td>„Kommen Sie morgen?“ → Er fragte, <b>ob</b> ich morgen <b>käme</b>.</td></tr>
    <tr><th>вопрос с вопр. словом</th><td>„Wann beginnt der Vortrag?“ → Sie fragte, <b>wann</b> der Vortrag <b>beginne</b>.</td></tr>
    <tr><th>просьба, приказ</th><td>„Schicken Sie mir die Folien!“ → Er sagte, ich <b>solle</b> ihm die Folien schicken.</td></tr>
    <tr><th>вежливая просьба</th><td>„Bitte warten Sie!“ → Sie bat, ich <b>möge</b> warten.</td></tr>
  </tbody>
</table>
<p>Не забывай менять <b>местоимения</b>: „Ich gebe <b>Ihnen</b> <b>meine</b> Karte“ → Er sagte, er gebe <b>mir</b> <b>seine</b> Karte.</p>

<h3 class="sub">5. В разговорной речи</h3>
<p>В устной речи Konjunktiv I почти не используют: <i>Er hat gesagt, <b>dass</b> er morgen <b>kommt</b></i> (Indikativ) или <i>…, er <b>würde</b> morgen <b>kommen</b></i>. Понимать Konjunktiv I нужно для чтения и новостей, активно — для деловых писем и протоколов.</p>

<h3 class="sub">6. Компонент -freundlich</h3>
<p>«Удобный, благоприятный для»: <i>benutzerfreundlich</i> (удобный для пользователя), <i>kinderfreundlich, umweltfreundlich</i> (экологичный), <i>familienfreundlich, kundenfreundlich</i>. Противоположность часто <b>-feindlich</b>: <i>umweltfeindlich</i>.</p>
`,

  words: [
    { group: 'Конференция', items: [
      ['der Kongress / die Konferenz / die Tagung', 'конгресс / конференция', 'Die Tagung findet in Wien statt.', 'Конференция проходит в Вене.'],
      ['stattfinden (fand statt, stattgefunden)', 'проходить, состояться', 'Der Kongress findet jedes Jahr statt.', 'Конгресс проходит каждый год.'],
      ['der Vortrag, die Vorträge', 'доклад', 'Ihr Vortrag war sehr interessant.', 'Ваш доклад был очень интересным.'],
      ['einen Vortrag halten', 'выступать с докладом', 'Morgen halte ich einen Vortrag.', 'Завтра я выступаю с докладом.'],
      ['der Teilnehmer / die Teilnehmerin', 'участник', 'Über 500 Teilnehmer kamen zur Konferenz.', 'На конференцию приехали более 500 участников.'],
      ['der Redner / die Rednerin', 'докладчик, оратор', 'Der nächste Redner kommt aus Kanada.', 'Следующий докладчик из Канады.'],
      ['die Präsentation / die Folie', 'презентация / слайд', 'Auf der nächsten Folie sehen Sie die Zahlen.', 'На следующем слайде вы видите цифры.'],
      ['die Diskussion, die Diskussionen', 'обсуждение, дискуссия', 'Nach dem Vortrag gibt es eine Diskussion.', 'После доклада будет обсуждение.'],
      ['das Ergebnis, die Ergebnisse', 'результат', 'Die Ergebnisse der Studie sind überraschend.', 'Результаты исследования неожиданные.'],
      ['die Studie, die Studien', 'исследование', 'Laut einer neuen Studie …', 'Согласно новому исследованию…'],
      ['behaupten', 'утверждать', 'Er behauptete, die Zahlen seien falsch.', 'Он утверждал, что цифры неверны.'],
      ['betonen', 'подчёркивать', 'Sie betonte, das Projekt sei ein Erfolg.', 'Она подчеркнула, что проект успешен.'],
      ['erklären', 'заявлять, объяснять', 'Der Sprecher erklärte, man werde die Preise senken.', 'Представитель заявил, что цены снизят.'],
      ['berichten', 'сообщать', 'Die Zeitung berichtet, der Streik sei beendet.', 'Газета сообщает, что забастовка окончена.'],
      ['das Protokoll, die Protokolle', 'протокол', 'Wer schreibt heute das Protokoll?', 'Кто сегодня ведёт протокол?'],
      ['die Visitenkarte, die Visitenkarten', 'визитная карточка', 'Darf ich Ihnen meine Visitenkarte geben?', 'Позвольте дать вам мою визитку.'],
      ['das Netzwerk / sich vernetzen', 'сеть контактов / налаживать контакты', 'Auf Konferenzen kann man sich gut vernetzen.', 'На конференциях удобно заводить контакты.'],
      ['die Pause / die Kaffeepause', 'перерыв / кофе-брейк', 'In der Kaffeepause haben wir uns kennengelernt.', 'Мы познакомились в кофе-брейк.'],
    ]},
    { group: 'Деловое общение', items: [
      ['vereinbaren', 'договариваться', 'Wir haben einen Termin vereinbart.', 'Мы договорились о встрече.'],
      ['der Vorschlag, die Vorschläge', 'предложение', 'Das ist ein guter Vorschlag.', 'Это хорошее предложение.'],
      ['zustimmen + D ↔ ablehnen', 'соглашаться ↔ отклонять', 'Der Chef hat dem Vorschlag zugestimmt.', 'Шеф согласился с предложением.'],
      ['umweltfreundlich', 'экологичный', 'Die Konferenz war umweltfreundlich organisiert.', 'Конференция была организована экологично.'],
      ['benutzerfreundlich', 'удобный для пользователя', 'Die App ist sehr benutzerfreundlich.', 'Приложение очень удобное.'],
      ['laut + D/G', 'согласно', 'Laut dem Bericht ist der Umsatz gestiegen.', 'Согласно отчёту, оборот вырос.'],
    ]},
  ],

  text: {
    title: 'Auf dem Kongress',
    paras: [
      ['Vom 12. bis 14. Mai fand in Wien der Internationale Kongress für Sprachtechnologie statt. Über 800 Teilnehmer aus 40 Ländern waren angereist. Der Veranstalter erklärte, der Kongress sei der größte seit zehn Jahren.',
        'С 12 по 14 мая в Вене прошёл Международный конгресс по языковым технологиям. Приехали более 800 участников из 40 стран. Организатор заявил, что это крупнейший конгресс за десять лет.'],
      ['Im Eröffnungsvortrag sprach Professorin Lehmann über künstliche Intelligenz. Sie betonte, die Maschinen würden Menschen beim Sprachenlernen nicht ersetzen. Sie könnten aber helfen, wenn man sie richtig einsetze.',
        'В пленарном докладе профессор Леман говорила об искусственном интеллекте. Она подчеркнула, что машины не заменят людей в изучении языков. Но они могут помочь, если правильно их использовать.'],
      ['Ein Teilnehmer aus Japan fragte, ob es schon Studien zu diesem Thema gebe. Frau Lehmann antwortete, ihr Team habe gerade eine große Studie abgeschlossen; die Ergebnisse würden im Herbst veröffentlicht.',
        'Участник из Японии спросил, есть ли уже исследования на эту тему. Госпожа Леман ответила, что её команда только что завершила большое исследование; результаты опубликуют осенью.'],
      ['Nicht alle waren überzeugt. Ein Redner aus Berlin behauptete, die meisten Apps seien zwar benutzerfreundlich, aber didaktisch schwach. Man solle nicht glauben, dass man eine Sprache ohne Mühe lernen könne.',
        'Не все были убеждены. Докладчик из Берлина утверждал, что большинство приложений хоть и удобны, но слабы методически. Не стоит верить, что язык можно выучить без усилий.'],
      ['In der Kaffeepause vernetzten sich die Teilnehmer, tauschten Visitenkarten und diskutierten weiter. Am Ende waren sich fast alle einig: Ohne tägliche Übung gehe es nicht – mit oder ohne künstliche Intelligenz.',
        'В кофе-брейк участники знакомились, обменивались визитками и продолжали спорить. В итоге почти все сошлись во мнении: без ежедневной практики не обойтись — с искусственным интеллектом или без него.'],
    ],
    notes: [
      ['anreisen', 'приезжать (на мероприятие)'],
      ['der Veranstalter', 'организатор'],
      ['künstliche Intelligenz (KI)', 'искусственный интеллект'],
      ['einsetzen', 'применять, использовать'],
      ['veröffentlichen', 'публиковать'],
      ['sich einig sein', 'быть единодушными'],
    ],
  },

  dialogues: [
    { title: 'После совещания', lines: [
      ['Lena', 'Ich war leider nicht in der Besprechung. Was hat der Chef gesagt?', 'Меня, к сожалению, не было на совещании. Что сказал шеф?'],
      ['Tim', 'Er hat gesagt, das Projekt sei ein großer Erfolg gewesen.', 'Он сказал, что проект имел большой успех.'],
      ['Lena', 'Und was ist mit dem Budget fürs nächste Jahr?', 'А что с бюджетом на следующий год?'],
      ['Tim', 'Er meinte, er könne noch nichts versprechen. Die Geschäftsführung werde im Juni entscheiden.', 'Он сказал, что пока ничего не может обещать. Руководство решит в июне.'],
      ['Lena', 'Hat er etwas zu meinem Vorschlag gesagt?', 'Он что-нибудь сказал о моём предложении?'],
      ['Tim', 'Ja, du sollst ihm bis Freitag eine Präsentation schicken. Er fragt, ob du am Montag Zeit hättest.', 'Да, ты должна прислать ему презентацию до пятницы. Он спрашивает, будет ли у тебя время в понедельник.'],
      ['Lena', 'Super, danke! Schreibst du das bitte ins Protokoll?', 'Отлично, спасибо! Запишешь это, пожалуйста, в протокол?'],
    ]},
  ],

  sets: [
    { id: 'konj', type: 'choice', title: 'Форма в косвенной речи',
      items: [
        { q: '„Ich bin müde.“ → Er sagt, er ___ müde.', opts: ['sei', 'ist', 'wäre'], a: ['sei', 'wäre'] },
        { q: '„Ich habe keine Zeit.“ → Sie sagt, sie ___ keine Zeit.', opts: ['habe', 'hat', 'hätte'], a: ['habe', 'hätte'] },
        { q: '„Wir haben keine Zeit.“ → Sie sagen, sie ___ keine Zeit.', opts: ['hätten', 'haben', 'habe'], a: 'hätten', note: 'Konj. I «haben» = Indikativ → заменяем на Konj. II «hätten».' },
        { q: '„Ich komme morgen.“ → Er sagt, er ___ morgen.', opts: ['komme', 'kommt', 'kam'], a: 'komme' },
        { q: '„Ich war in Wien.“ → Sie sagt, sie ___ in Wien gewesen.', opts: ['sei', 'habe', 'war'], a: 'sei' },
        { q: '„Ich habe das Projekt beendet.“ → Er sagt, er ___ das Projekt beendet.', opts: ['habe', 'sei', 'hat'], a: 'habe' },
        { q: '„Ich werde anrufen.“ → Sie sagt, sie ___ anrufen.', opts: ['werde', 'wird', 'würde'], a: ['werde', 'würde'] },
      ] },
    { id: 'quest', type: 'choice', title: 'Вопросы и просьбы',
      items: [
        { q: '„Kommen Sie morgen?“ → Er fragte, ___ ich morgen käme.', opts: ['ob', 'dass', 'wenn'], a: 'ob' },
        { q: '„Wann beginnt der Vortrag?“ → Sie fragte, ___ der Vortrag beginne.', opts: ['wann', 'ob', 'dass'], a: 'wann' },
        { q: '„Schicken Sie mir die Folien!“ → Er sagte, ich ___ ihm die Folien schicken.', opts: ['solle', 'müsse', 'werde'], a: 'solle' },
        { q: '„Bitte warten Sie!“ → Sie bat, ich ___ warten.', opts: ['möge', 'solle', 'werde'], a: ['möge', 'solle'] },
      ] },
    { id: 'pron', type: 'choice', title: 'Местоимения',
      items: [
        { q: '„Ich gebe Ihnen meine Karte.“ → Er sagte, er gebe mir ___ Karte.', opts: ['seine', 'meine', 'Ihre'], a: 'seine' },
        { q: '„Wir besuchen euch.“ → Sie sagten, sie würden ___ besuchen.', opts: ['uns', 'euch', 'sie'], a: 'uns' },
        { q: '„Mein Team hat gewonnen.“ → Sie sagte, ___ Team habe gewonnen.', opts: ['ihr', 'mein', 'sein'], a: 'ihr' },
      ] },
    { id: 'freund', type: 'choice', title: '-freundlich',
      items: [
        { q: 'gut für die Umwelt = umwelt___', opts: ['freundlich', 'feindlich', 'frei'], a: 'freundlich' },
        { q: 'leicht zu benutzen = benutzer___', opts: ['freundlich', 'feindlich', 'los'], a: 'freundlich' },
        { q: 'schlecht für die Umwelt = umwelt___', opts: ['feindlich', 'freundlich', 'los'], a: 'feindlich' },
      ] },
  ],

  sentences: [
    ['Министр сказал, что ситуация стабильна.', 'Der Minister sagte, die Lage sei stabil.'],
    ['Он говорит, что устал.', 'Er sagt, er sei müde.'],
    ['Она сказала, что у неё нет времени.', 'Sie sagte, sie habe keine Zeit.'],
    ['Они говорят, что у них нет времени.', 'Sie sagen, sie hätten keine Zeit.'],
    ['Он сказал, что был в Вене.', 'Er sagte, er sei in Wien gewesen.'],
    ['Она сказала, что закончила проект.', 'Sie sagte, sie habe das Projekt beendet.'],
    ['Он сказал, что позвонит завтра.', 'Er sagte, er werde morgen anrufen.'],
    ['Он спросил, приду ли я завтра.', 'Er fragte, ob ich morgen käme.'],
    ['Она спросила, когда начинается доклад.', 'Sie fragte, wann der Vortrag beginne.'],
    ['Шеф сказал, чтобы я прислал ему слайды.', 'Der Chef sagte, ich solle ihm die Folien schicken.'],
    ['Газета сообщает, что забастовка окончена.', 'Die Zeitung berichtet, der Streik sei beendet.'],
    ['Конференция проходит в Вене.', 'Die Konferenz findet in Wien statt.'],
    ['Завтра я выступаю с докладом.', 'Morgen halte ich einen Vortrag.'],
    ['Согласно новому исследованию, люди читают меньше.', 'Laut einer neuen Studie lesen die Menschen weniger.'],
    ['Позвольте дать вам мою визитку.', 'Darf ich Ihnen meine Visitenkarte geben?'],
    ['Мы договорились о встрече на понедельник.', 'Wir haben einen Termin für Montag vereinbart.'],
    ['Шеф согласился с моим предложением.', 'Der Chef hat meinem Vorschlag zugestimmt.'],
    ['Приложение очень удобное.', 'Die App ist sehr benutzerfreundlich.'],
  ],
});
