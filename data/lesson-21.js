/* Урок 21 · по книге: урок XXII (Mit dem Auto unterwegs). */
COURSE.lesson({
  id: 'L21',
  num: 21,
  title: 'Сравнительные придаточные',
  intro: 'je … desto / umso, als и wie в придаточных; приставочные глаголы с Dativ (ausweichen, entgegenkommen, folgen, zuhören); двойственные приставки über-, um-, durch-, unter-; суффикс -frei. Тема: на машине в дороге.',

  grammar: `
<h3 class="sub">1. je … desto / je … umso</h3>
<p>«Чем …, тем …». Часть с <b>je</b> — придаточное (глагол в конце), часть с <b>desto/umso</b> — главное с инверсией. Прилагательное — в сравнительной степени сразу после je/desto.</p>
<div class="examples">
  <p class="ex"><span class="de">Je schneller man fährt, desto mehr Benzin braucht man.</span> <span class="ru">— Чем быстрее едешь, тем больше нужно бензина.</span></p>
  <p class="ex"><span class="de">Je länger ich darüber nachdenke, umso besser gefällt mir die Idee.</span> <span class="ru">— Чем дольше думаю, тем больше нравится идея.</span></p>
  <p class="ex"><span class="de">Je früher, desto besser.</span> <span class="ru">— Чем раньше, тем лучше.</span></p>
</div>
<p class="cmp">Порядок: <b>je</b> + сравн. степень + … + глагол, <b>desto</b> + сравн. степень + глагол + подлежащее. Англ. <i>the faster …, the more …</i></p>

<h3 class="sub">2. Сравнительные придаточные с als и wie</h3>
<table class="rule small">
  <tbody>
    <tr><th>неравенство: als</th><td>Die Fahrt dauerte länger, <b>als</b> wir gedacht <b>hatten</b>.</td><td>…дольше, чем мы думали.</td></tr>
    <tr><th>равенство: (so) … wie</th><td>Es war nicht so schlimm, <b>wie</b> ich befürchtet <b>hatte</b>.</td><td>…не так плохо, как я боялся.</td></tr>
    <tr><th>als ob</th><td>→ урок 20</td><td></td></tr>
  </tbody>
</table>

<h3 class="sub">3. Приставочные глаголы с Dativ</h3>
<p>Многие глаголы с приставками <b>entgegen-, nach-, zu-, bei-, aus-, vorbei-</b> требуют Dativ (часто это «движение относительно кого-то»):</p>
<table class="rule small">
  <tbody>
    <tr><td><b>ausweichen</b> + D</td><td>уклониться, объехать</td><td>Ich bin dem Radfahrer ausgewichen.</td></tr>
    <tr><td><b>entgegenkommen</b> + D</td><td>ехать навстречу; идти навстречу (уступить)</td><td>Uns kam ein Lkw entgegen.</td></tr>
    <tr><td><b>folgen</b> / <b>nachfahren</b> + D</td><td>следовать, ехать за</td><td>Fahr mir einfach nach!</td></tr>
    <tr><td><b>zuhören / zustimmen</b> + D</td><td>слушать / соглашаться</td><td>Hör mir doch zu!</td></tr>
    <tr><td><b>beistehen / beitreten</b> + D</td><td>поддерживать / вступать</td><td>Er ist dem Verein beigetreten.</td></tr>
    <tr><td><b>begegnen</b> + D</td><td>встретить (случайно)</td><td>Auf der Autobahn sind wir keinem Auto begegnet.</td></tr>
  </tbody>
</table>

<h3 class="sub">4. Двойственные приставки: über-, unter-, um-, durch-</h3>
<table class="rule small">
  <thead><tr><th></th><th>отделяемая (ударная) — буквально</th><th>неотделяемая (безударная) — переносно</th></tr></thead>
  <tbody>
    <tr><th>über</th><td><u>über</u>setzen: переправлять (на другой берег)</td><td>über<u>set</u>zen: переводить (текст); über<u>hol</u>en: обгонять</td></tr>
    <tr><th>um</th><td><u>um</u>fahren: сбить (наехать)</td><td>um<u>fah</u>ren: объезжать (вокруг)</td></tr>
    <tr><th>durch</th><td><u>durch</u>fahren: проезжать насквозь без остановки</td><td>durch<u>fah</u>ren: проезжать (через область)</td></tr>
    <tr><th>unter</th><td><u>unter</u>gehen: тонуть, заходить (о солнце)</td><td>unter<u>schrei</u>ben: подписывать; unter<u>bre</u>chen: прерывать</td></tr>
  </tbody>
</table>
<p><i>Er <b>fuhr</b> den Radfahrer <b>um</b></i> (сбил!) ↔ <i>Er <b>umfuhr</b> den Radfahrer</i> (объехал). Partizip II: <i>umgefahren</i> ↔ <i>umfahren</i>.</p>

<h3 class="sub">5. Суффикс (компонент) -frei</h3>
<p>«Свободный от, без»: <i>bleifrei</i> (неэтилированный), <i>alkoholfrei</i>, <i>zuckerfrei</i>, <i>steuerfrei</i> (не облагаемый налогом), <i>stressfrei</i>, <i>barrierefrei</i> (безбарьерный).
  Сравни <b>-los</b>: оба = «без», но -frei — часто «освобождённый (что хорошо)», -los — «лишённый (часто плохо)»: <i>arbeitsfrei</i> (нерабочий день) vs <i>arbeitslos</i> (безработный).</p>
`,

  words: [
    { group: 'Машина и дорога', items: [
      ['das Auto / der Wagen', 'машина', 'Wir fahren mit dem Auto nach Italien.', 'Мы едем в Италию на машине.'],
      ['der Führerschein, die Führerscheine', 'водительские права', 'Seit wann hast du den Führerschein?', 'С какого времени у тебя права?'],
      ['die Autobahn, die Autobahnen', 'автобан, шоссе', 'Auf der Autobahn gibt es oft kein Tempolimit.', 'На автобане часто нет ограничения скорости.'],
      ['der Stau, die Staus', 'пробка', 'Wir stehen seit einer Stunde im Stau.', 'Мы стоим в пробке уже час.'],
      ['die Tankstelle, die Tankstellen', 'заправка', 'Wir müssen zur Tankstelle.', 'Нам нужно на заправку.'],
      ['tanken', 'заправлять(ся)', 'Ich habe vollgetankt.', 'Я заправился полностью.'],
      ['das Benzin / der Diesel', 'бензин / дизель', 'Das Benzin ist wieder teurer geworden.', 'Бензин снова подорожал.'],
      ['die Geschwindigkeit', 'скорость', 'Die Höchstgeschwindigkeit ist 100.', 'Максимальная скорость — 100.'],
      ['überholen', 'обгонять', 'Hier darf man nicht überholen.', 'Здесь нельзя обгонять.'],
      ['abbiegen (ist abgebogen)', 'поворачивать', 'An der Ampel links abbiegen!', 'На светофоре поверни налево!'],
      ['die Ampel, die Ampeln', 'светофор', 'Die Ampel ist rot.', 'На светофоре красный.'],
      ['die Kreuzung, die Kreuzungen', 'перекрёсток', 'An der Kreuzung geradeaus.', 'На перекрёстке прямо.'],
      ['die Umleitung, die Umleitungen', 'объезд', 'Wegen einer Baustelle gibt es eine Umleitung.', 'Из-за ремонта дороги объезд.'],
      ['parken / der Parkplatz', 'парковаться / парковка', 'Ich finde keinen Parkplatz.', 'Не могу найти парковку.'],
      ['die Panne, die Pannen', 'поломка (в пути)', 'Wir hatten eine Panne auf der Autobahn.', 'У нас была поломка на автобане.'],
      ['die Werkstatt, die Werkstätten', 'автомастерская', 'Das Auto ist in der Werkstatt.', 'Машина в мастерской.'],
      ['der Strafzettel, die Strafzettel', 'штрафная квитанция', 'Ich habe einen Strafzettel bekommen.', 'Я получил штраф.'],
      ['das Navi', 'навигатор', 'Das Navi sagt: rechts abbiegen.', 'Навигатор говорит: поверните направо.'],
    ]},
    { group: 'Глаголы с Dativ и приставками', items: [
      ['ausweichen (wich aus, ist ausgewichen) + D', 'уклоняться, объезжать', 'Ich konnte dem Reh gerade noch ausweichen.', 'Я едва успел объехать косулю.'],
      ['entgegenkommen + D', 'ехать навстречу', 'Ein Lkw kam uns entgegen.', 'Нам навстречу ехал грузовик.'],
      ['folgen (ist gefolgt) + D', 'следовать', 'Folgen Sie der Umleitung!', 'Следуйте по объезду!'],
      ['umfahren (umfuhr, umfahren)', 'объезжать', 'Wir haben den Stau umfahren.', 'Мы объехали пробку.'],
      ['unterbrechen (unterbrach, unterbrochen)', 'прерывать', 'Wir haben die Fahrt in Bern unterbrochen.', 'Мы прервали поездку в Берне.'],
    ]},
    { group: 'Прочее', items: [
      ['je … desto', 'чем … тем', 'Je früher wir losfahren, desto weniger Stau.', 'Чем раньше выедем, тем меньше пробок.'],
      ['bleifrei / alkoholfrei', 'неэтилированный / безалкогольный', 'Ein alkoholfreies Bier, bitte – ich fahre.', 'Безалкогольное пиво, пожалуйста, — я за рулём.'],
      ['stressfrei', 'без стресса', 'Die Fahrt war erstaunlich stressfrei.', 'Поездка прошла удивительно без стресса.'],
      ['befürchten', 'опасаться', 'Es war schlimmer, als ich befürchtet hatte.', 'Было хуже, чем я опасался.'],
    ]},
  ],

  text: {
    title: 'Mit dem Auto über die Alpen',
    paras: [
      ['„Je früher wir losfahren, desto weniger Stau haben wir“, sagte Markus am Abend vorher. Also klingelte der Wecker um vier Uhr. Um halb fünf saßen sie im Auto – Markus, seine Frau Julia und die zwei Kinder, die sofort wieder einschliefen.',
        '«Чем раньше выедем, тем меньше будет пробок», — сказал Маркус накануне вечером. Поэтому будильник зазвонил в четыре. В половине пятого они уже сидели в машине — Маркус, его жена Юлия и двое детей, которые тут же снова уснули.'],
      ['Die Autobahn war fast leer. Nur ab und zu kam ihnen ein Lkw entgegen. Doch kurz vor dem Brenner zeigte das Navi plötzlich Rot: Unfall, acht Kilometer Stau. „Wir umfahren das“, entschied Markus und folgte einer kleinen Landstraße.',
        'Автобан был почти пуст. Лишь изредка навстречу им попадался грузовик. Но незадолго до Бреннера навигатор вдруг окрасился красным: авария, восемь километров пробки. «Объедем», — решил Маркус и свернул на маленькую сельскую дорогу.'],
      ['Die Umleitung dauerte länger, als sie gedacht hatten, war aber wunderschön: Serpentinen, kleine Dörfer, Kühe auf der Straße. Einmal musste Markus scharf bremsen, um einer Kuh auszuweichen. Die Kinder waren begeistert.',
        'Объезд занял больше времени, чем они думали, но был прекрасен: серпантины, маленькие деревни, коровы на дороге. Однажды Маркусу пришлось резко затормозить, чтобы объехать корову. Дети были в восторге.'],
      ['In Italien unterbrachen sie die Fahrt für einen Kaffee. „Je länger ich darüber nachdenke“, sagte Julia, „umso besser finde ich den Stau. Ohne ihn hätten wir die Kühe nie gesehen.“',
        'В Италии они прервали поездку, чтобы выпить кофе. «Чем дольше я об этом думаю, — сказала Юлия, — тем больше мне нравится эта пробка. Без неё мы бы так и не увидели коров».'],
      ['Am Ende kamen sie zwei Stunden später an als geplant. Aber die Fahrt war viel weniger stressig, als Markus befürchtet hatte – bis auf einen Strafzettel, der drei Wochen später per Post kam: 70 statt 50 in einem kleinen Bergdorf.',
        'В итоге они приехали на два часа позже запланированного. Но поездка оказалась гораздо менее напряжённой, чем опасался Маркус, — если не считать штрафа, который пришёл по почте три недели спустя: 70 вместо 50 в маленькой горной деревушке.'],
    ],
    notes: [
      ['ab und zu', 'время от времени'],
      ['der Lkw (Lastkraftwagen)', 'грузовик'],
      ['die Landstraße', 'загородная (не скоростная) дорога'],
      ['bremsen', 'тормозить'],
      ['bis auf + A', 'за исключением'],
    ],
  },

  dialogues: [
    { title: 'Поломка на дороге', lines: [
      ['Fahrerin', 'Hallo, ich habe eine Panne auf der A9, kurz nach der Ausfahrt Ingolstadt.', 'Алло, у меня поломка на A9, сразу после съезда на Ингольштадт.'],
      ['Pannendienst', 'Stehen Sie sicher? Haben Sie das Warndreieck aufgestellt?', 'Вы стоите в безопасном месте? Вы выставили аварийный знак?'],
      ['Fahrerin', 'Ja, ich stehe auf dem Standstreifen. Der Motor ist einfach ausgegangen.', 'Да, я на обочине. Двигатель просто заглох.'],
      ['Pannendienst', 'Bleiben Sie hinter der Leitplanke. Ein Mitarbeiter ist in etwa 40 Minuten bei Ihnen.', 'Оставайтесь за ограждением. Сотрудник будет у вас примерно через 40 минут.'],
      ['Fahrerin', 'So lange? Je länger ich hier stehe, desto kälter wird mir.', 'Так долго? Чем дольше я тут стою, тем мне холоднее.'],
      ['Pannendienst', 'Ich verstehe. Ich versuche, jemanden schneller zu schicken.', 'Понимаю. Постараюсь прислать кого-нибудь побыстрее.'],
    ]},
  ],

  sets: [
    { id: 'je', type: 'choice', title: 'je … desto',
      items: [
        { q: 'Je schneller man fährt, ___ mehr Benzin braucht man.', opts: ['desto', 'als', 'so'], a: 'desto' },
        { q: 'Je früher wir losfahren, desto ___ Stau haben wir.', opts: ['weniger', 'wenig', 'am wenigsten'], a: 'weniger' },
        { q: '___ länger ich warte, desto nervöser werde ich.', opts: ['Je', 'Wenn', 'Als'], a: 'Je' },
        { q: 'Je mehr du übst, desto besser ___.', opts: ['fährst du', 'du fährst', 'du fahren'], a: 'fährst du' },
        { q: 'Je älter er wird, umso ___ wird er.', opts: ['ruhiger', 'ruhig', 'ruhigste'], a: 'ruhiger' },
      ] },
    { id: 'alswie', type: 'choice', opts: ['als', 'wie'], title: 'als или wie?',
      items: [
        { q: 'Die Fahrt dauerte länger, ___ wir gedacht hatten.', a: 'als' },
        { q: 'Es war nicht so schlimm, ___ ich befürchtet hatte.', a: 'wie' },
        { q: 'Das Auto ist teurer, ___ ich erwartet habe.', a: 'als' },
        { q: 'Er fährt so vorsichtig, ___ es sein Vater immer getan hat.', a: 'wie' },
        { q: 'Wir kamen später an, ___ geplant.', a: 'als' },
      ] },
    { id: 'dat', type: 'choice', title: 'Глаголы с Dativ',
      items: [
        { q: 'Ich bin ___ Radfahrer ausgewichen.', opts: ['dem', 'den', 'der'], a: 'dem' },
        { q: 'Ein Lkw kam ___ entgegen.', opts: ['uns', 'wir', 'unser'], a: 'uns' },
        { q: 'Folgen Sie ___ Umleitung!', opts: ['der', 'die', 'den'], a: 'der' },
        { q: 'Hör ___ bitte zu!', opts: ['mir', 'mich', 'ich'], a: 'mir' },
        { q: 'Da stimme ich ___ zu.', opts: ['Ihnen', 'Sie', 'Ihr'], a: 'Ihnen' },
      ] },
    { id: 'um', type: 'choice', title: 'Отделяемая или нет? (смысл!)',
      items: [
        { q: 'Wir haben den Stau ___.', hint: 'объехали', opts: ['umfahren', 'umgefahren'], a: 'umfahren' },
        { q: 'Er hat ein Verkehrsschild ___.', hint: 'сбил', opts: ['umgefahren', 'umfahren'], a: 'umgefahren' },
        { q: 'Er hat den Text ins Deutsche ___.', hint: 'перевёл', opts: ['übersetzt', 'übergesetzt'], a: 'übersetzt' },
        { q: 'Der Lkw hat uns ___.', hint: 'обогнал', opts: ['überholt', 'übergeholt'], a: 'überholt' },
        { q: 'Wir haben die Fahrt kurz ___.', hint: 'прервали', opts: ['unterbrochen', 'untergebrochen'], a: 'unterbrochen' },
      ] },
  ],

  sentences: [
    ['Чем быстрее едешь, тем больше бензина нужно.', 'Je schneller man fährt, desto mehr Benzin braucht man.'],
    ['Чем раньше выедем, тем меньше будет пробок.', 'Je früher wir losfahren, desto weniger Stau haben wir.'],
    ['Чем раньше, тем лучше.', 'Je früher, desto besser.'],
    ['Поездка заняла больше времени, чем мы думали.', 'Die Fahrt hat länger gedauert, als wir gedacht hatten.'],
    ['Было не так плохо, как я опасался.', 'Es war nicht so schlimm, wie ich befürchtet hatte.'],
    ['Мы стоим в пробке уже час.', 'Wir stehen seit einer Stunde im Stau.'],
    ['Нам нужно на заправку.', 'Wir müssen zur Tankstelle.'],
    ['На светофоре поверни налево.', 'An der Ampel links abbiegen.'],
    ['Здесь нельзя обгонять.', 'Hier darf man nicht überholen.'],
    ['Я едва успел объехать велосипедиста.', 'Ich konnte dem Radfahrer gerade noch ausweichen.'],
    ['Нам навстречу ехал грузовик.', 'Ein Lkw kam uns entgegen.'],
    ['Следуйте по объезду!', 'Folgen Sie der Umleitung!'],
    ['Мы объехали пробку.', 'Wir haben den Stau umfahren.'],
    ['У нас была поломка на автобане.', 'Wir hatten eine Panne auf der Autobahn.'],
    ['Машина в мастерской.', 'Das Auto ist in der Werkstatt.'],
    ['Я получил штраф за превышение скорости.', 'Ich habe einen Strafzettel wegen zu hoher Geschwindigkeit bekommen.'],
    ['Безалкогольное пиво, пожалуйста, — я за рулём.', 'Ein alkoholfreies Bier, bitte, ich fahre.'],
    ['Не могу найти парковку.', 'Ich finde keinen Parkplatz.'],
  ],
});
