/* Урок 12 · по книге: урок XIII (Eine Reise nach Deutschland). */
COURSE.lesson({
  id: 'L12',
  num: 12,
  title: 'Инфинитив с zu',
  intro: 'Когда инфинитив с zu, а когда без; zu у отделяемых глаголов (anzurufen). Придаточные-подлежащие: Wer …, (der) …; Es ist wichtig, … zu … derselbe. Суффикс -er. Тема: поездка в Германию, транспорт.',

  grammar: `
<h3 class="sub">1. Инфинитив без zu</h3>
<ul>
  <li>после модальных глаголов: <i>Ich <b>muss</b> den Zug <b>nehmen</b>.</i></li>
  <li>после <b>werden</b> (Futur) и <b>lassen</b>: <i>Ich <b>lasse</b> mein Auto <b>reparieren</b>.</i></li>
  <li>после глаголов восприятия <b>sehen, hören, fühlen</b>: <i>Ich <b>höre</b> den Zug <b>kommen</b>.</i></li>
  <li>после глаголов движения <b>gehen, fahren, kommen</b>: <i>Wir <b>gehen</b> heute <b>schwimmen</b>.</i></li>
  <li>после <b>bleiben</b>, <b>lernen</b> (часто): <i>Bleiben Sie bitte <b>sitzen</b>! Er lernt <b>schwimmen</b>.</i></li>
</ul>

<h3 class="sub">2. Инфинитив с zu</h3>
<p>Почти во всех остальных случаях — после глаголов, прилагательных и существительных, выражающих намерение, отношение, оценку:</p>
<table class="rule small">
  <tbody>
    <tr><th>после глаголов</th><td>vergessen, versuchen, beginnen / anfangen, aufhören, vorhaben, hoffen, bitten, vorschlagen, erlauben, verbieten, Lust haben, Zeit haben…</td></tr>
    <tr><th>после es ist + прил.</th><td>Es ist wichtig / schwer / leicht / verboten / schön, … zu …</td></tr>
    <tr><th>после существительных</th><td>Ich habe keine Zeit / keine Lust / die Möglichkeit, … zu …</td></tr>
  </tbody>
</table>
<div class="examples">
  <p class="ex"><span class="de">Vergiss nicht, die Fahrkarte zu kaufen!</span> <span class="ru">— Не забудь купить билет!</span></p>
  <p class="ex"><span class="de">Es ist nicht leicht, in der Hochsaison ein Hotel zu finden.</span> <span class="ru">— Нелегко найти гостиницу в сезон.</span></p>
  <p class="ex"><span class="de">Ich habe keine Lust, so früh aufzustehen.</span> <span class="ru">— Мне неохота так рано вставать.</span></p>
</div>
<p><b>Место zu</b>: перед инфинитивом; у отделяемых — <b>между приставкой и корнем</b>, в одно слово: <i>an<b>zu</b>rufen, ein<b>zu</b>steigen, ab<b>zu</b>fahren</i>.
  У неотделяемых — отдельно: <i>zu besuchen, zu verstehen</i>. С модальным: <i>… arbeiten <b>zu</b> müssen</i>.</p>
<p class="cmp">Инфинитивный оборот стоит в конце, отделяется запятой (по желанию). Он возможен, только если субъект действия ясен: <i>Ich hoffe, dich bald <b>zu sehen</b></i> (я надеюсь, что я увижу).
  Если субъекты разные — <i>dass</i>: <i>Ich hoffe, <b>dass</b> du bald kommst</i>.</p>

<h3 class="sub">3. Придаточные-подлежащие</h3>
<p>Придаточное может быть подлежащим всего предложения:</p>
<div class="examples">
  <p class="ex"><span class="de">Wer zu spät kommt, (der) muss draußen warten.</span> <span class="ru">— Кто опоздает, тот будет ждать снаружи.</span></p>
  <p class="ex"><span class="de">Was du sagst, ist richtig.</span> <span class="ru">— То, что ты говоришь, правильно.</span></p>
  <p class="ex"><span class="de">Dass der Zug Verspätung hat, ärgert mich.</span> <span class="ru">— Меня злит, что поезд опаздывает.</span></p>
  <p class="ex"><span class="de">Es ärgert mich, dass der Zug Verspätung hat.</span> <span class="ru">— (то же, с коррелятом es)</span></p>
</div>
<p>Если придаточное идёт после главного, первое место занимает <b>es</b>; если впереди — es исчезает.</p>

<h3 class="sub">4. derselbe, dieselbe, dasselbe</h3>
<p>«Тот же самый». Пишется слитно, склоняются обе части: первая — как артикль, вторая — как прилагательное после определённого артикля:
  <i>derselbe Zug, denselben Zug, mit demselben Zug, dieselben Leute</i>. С предлогом-слиянием — раздельно: <i>im selben Zug, zur selben Zeit</i>.</p>
<p class="cmp"><b>derselbe</b> — тот же самый предмет; <b>der gleiche</b> — такой же (другой экземпляр). В разговоре границу часто не соблюдают.</p>

<h3 class="sub">5. Суффикс -er</h3>
<p>Образует существительные м. р.: <b>деятель</b> — <i>fahren → der Fahrer, lehren → der Lehrer, reisen → der Reisende</i> (прич.!);
  <b>прибор</b> — <i>rechnen → der Rechner, wecken → der Wecker</i>; <b>житель</b> — <i>Berlin → der Berliner, Hamburg → der Hamburger</i>.
  Женский род — + <b>-in</b>: <i>die Fahrerin, die Berlinerin</i>.</p>
`,

  words: [
    { group: 'Поезд и вокзал', items: [
      ['der Bahnhof, die Bahnhöfe', 'вокзал', 'Wir treffen uns am Bahnhof.', 'Встречаемся на вокзале.'],
      ['der Zug, die Züge', 'поезд', 'Der Zug fährt um 8:15 ab.', 'Поезд отправляется в 8:15.'],
      ['das Gleis, die Gleise', 'путь (платформа)', 'Der Zug fährt von Gleis 5.', 'Поезд отправляется с 5-го пути.'],
      ['die Fahrkarte / das Ticket', 'билет', 'Hast du schon eine Fahrkarte?', 'У тебя уже есть билет?'],
      ['hin und zurück / einfach', 'туда и обратно / в одну сторону', 'Einmal Berlin hin und zurück, bitte.', 'Один до Берлина туда и обратно, пожалуйста.'],
      ['abfahren (fährt ab) ↔ ankommen', 'отправляться ↔ прибывать', 'Wann kommt der Zug in Köln an?', 'Когда поезд прибывает в Кёльн?'],
      ['einsteigen ↔ aussteigen', 'садиться ↔ выходить (из транспорта)', 'Bitte einsteigen!', 'Займите места!'],
      ['umsteigen (ist umgestiegen)', 'делать пересадку', 'In Frankfurt müssen Sie umsteigen.', 'Во Франкфурте вам нужно пересесть.'],
      ['der Anschluss, die Anschlüsse', 'пересадочный рейс, стыковка', 'Ich habe meinen Anschluss verpasst.', 'Я опоздал на пересадку.'],
      ['die Verspätung, die Verspätungen', 'опоздание', 'Der ICE hat 15 Minuten Verspätung.', 'ICE опаздывает на 15 минут.'],
      ['der Fahrplan, die Fahrpläne', 'расписание', 'Laut Fahrplan kommt der Bus um zehn.', 'По расписанию автобус в десять.'],
      ['reservieren', 'бронировать (место)', 'Ich habe einen Sitzplatz reserviert.', 'Я забронировал сидячее место.'],
    ]},
    { group: 'Самолёт и дорога', items: [
      ['der Flughafen, die Flughäfen', 'аэропорт', 'Wie komme ich zum Flughafen?', 'Как добраться до аэропорта?'],
      ['der Flug, die Flüge', 'рейс, полёт', 'Der Flug dauert drei Stunden.', 'Полёт длится три часа.'],
      ['fliegen (flog, ist geflogen)', 'лететь', 'Wir fliegen nach Wien.', 'Мы летим в Вену.'],
      ['das Gepäck', 'багаж', 'Wie viel Gepäck darf ich mitnehmen?', 'Сколько багажа можно взять?'],
      ['der Koffer, die Koffer', 'чемодан', 'Mein Koffer ist zu schwer.', 'Мой чемодан слишком тяжёлый.'],
      ['einchecken', 'регистрироваться (на рейс)', 'Ich habe schon online eingecheckt.', 'Я уже зарегистрировался онлайн.'],
      ['der Ausgang / der Eingang', 'выход / вход', 'Der Ausgang ist links.', 'Выход слева.'],
      ['die Reise, die Reisen', 'поездка', 'Gute Reise!', 'Счастливого пути!'],
      ['der Reisende, die Reisenden', 'путешественник, пассажир', 'Alle Reisenden bitte aussteigen.', 'Всем пассажирам просьба выйти.'],
      ['der Fahrer / der Fahrgast', 'водитель / пассажир', 'Der Fahrer hilft den Fahrgästen.', 'Водитель помогает пассажирам.'],
    ]},
    { group: 'Глаголы с zu', items: [
      ['versuchen', 'пытаться', 'Ich versuche, pünktlich zu sein.', 'Я стараюсь быть пунктуальным.'],
      ['vergessen + zu', 'забыть (сделать)', 'Ich habe vergessen, dich anzurufen.', 'Я забыл тебе позвонить.'],
      ['vorhaben + zu', 'собираться', 'Wir haben vor, nach Dresden zu fahren.', 'Мы собираемся поехать в Дрезден.'],
      ['Lust haben + zu', 'хотеть, быть в настроении', 'Hast du Lust, mitzukommen?', 'Хочешь пойти с нами?'],
      ['aufhören + zu', 'переставать', 'Es hat aufgehört zu regnen.', 'Дождь прекратился.'],
      ['derselbe / dieselbe / dasselbe', 'тот же самый', 'Wir sitzen im selben Zug.', 'Мы сидим в одном и том же поезде.'],
    ]},
  ],

  text: {
    title: 'Mit dem Zug durch Deutschland',
    paras: [
      ['Olga hatte vor, zum ersten Mal mit dem Zug durch Deutschland zu reisen: von München nach Hamburg, mit einem Stopp in Würzburg. Ihre Freunde lachten: „Wer mit der Bahn fährt, braucht viel Geduld.“',
        'Ольга собиралась впервые проехать по Германии на поезде: из Мюнхена в Гамбург, с остановкой в Вюрцбурге. Друзья смеялись: «Кто ездит по железной дороге, тому нужно много терпения».'],
      ['Sie versuchte, die Fahrkarten früh zu kaufen, denn dann sind sie billiger. Es war nicht schwer, online einen Sparpreis zu finden. Sie vergaß nur, einen Sitzplatz zu reservieren.',
        'Она постаралась купить билеты заранее, потому что тогда они дешевле. Найти онлайн льготный тариф было несложно. Она только забыла забронировать место.'],
      ['Am Münchner Hauptbahnhof stand auf der Anzeige: „Heute ca. 20 Minuten später.“ Olga hatte keine Lust, so lange auf dem kalten Bahnsteig zu stehen, und trank einen Kaffee. Dass der Zug am Ende 40 Minuten zu spät kam, überraschte niemanden.',
        'На табло мюнхенского вокзала значилось: «Сегодня примерно на 20 минут позже». Ольге не хотелось так долго стоять на холодной платформе, и она выпила кофе. То, что поезд в итоге опоздал на 40 минут, никого не удивило.'],
      ['Im Zug fand sie keinen freien Platz und musste bis Würzburg stehen. Neben ihr stand ein älterer Herr mit demselben Problem. „Es ist jedes Mal dasselbe“, sagte er und lächelte. Sie unterhielten sich die ganze Fahrt.',
        'В поезде она не нашла свободного места и до Вюрцбурга ехала стоя. Рядом стоял пожилой господин с той же проблемой. «Каждый раз одно и то же», — сказал он и улыбнулся. Они проболтали всю дорогу.'],
      ['In Würzburg stieg der Herr aus und gab ihr einen Tipp: „Wenn Sie umsteigen müssen, planen Sie immer eine Stunde mehr ein.“ Olga kam abends glücklich in Hamburg an – müde, aber mit vielen Geschichten.',
        'В Вюрцбурге господин вышел и дал ей совет: «Если вам нужно пересаживаться, всегда закладывайте лишний час». Вечером Ольга счастливой приехала в Гамбург — уставшей, но с кучей историй.'],
    ],
    notes: [
      ['die Bahn', 'железная дорога (Deutsche Bahn)'],
      ['der Sparpreis', 'льготный (ранний) тариф'],
      ['die Anzeige', 'табло, объявление'],
      ['der Bahnsteig', 'платформа'],
      ['einplanen', 'закладывать (в план)'],
    ],
  },

  dialogues: [
    { title: 'В кассе', lines: [
      ['Reisender', 'Guten Tag, ich möchte eine Fahrkarte nach Köln.', 'Добрый день, мне билет до Кёльна.'],
      ['Mitarbeiterin', 'Einfach oder hin und zurück?', 'В одну сторону или туда и обратно?'],
      ['Reisender', 'Hin und zurück, bitte. Hinfahrt heute, Rückfahrt am Sonntag.', 'Туда и обратно, пожалуйста. Туда сегодня, обратно в воскресенье.'],
      ['Mitarbeiterin', 'Der nächste ICE fährt um 14:28 von Gleis 9. Sie müssen in Frankfurt umsteigen.', 'Следующий ICE отправляется в 14:28 с 9-го пути. Во Франкфурте пересадка.'],
      ['Reisender', 'Gibt es keine direkte Verbindung?', 'А прямого сообщения нет?'],
      ['Mitarbeiterin', 'Doch, um 15:10, aber der Zug ist fast ausgebucht. Möchten Sie einen Platz reservieren?', 'Есть, в 15:10, но поезд почти полностью раскуплен. Хотите забронировать место?'],
      ['Reisender', 'Ja, bitte. Am Fenster, wenn es geht.', 'Да, пожалуйста. У окна, если можно.'],
      ['Mitarbeiterin', 'Das macht zusammen 138 Euro. Gute Reise!', 'С вас 138 евро. Счастливого пути!'],
    ]},
  ],

  sets: [
    { id: 'zu', type: 'choice', opts: ['zu', '—'], title: 'Нужно ли zu?',
      items: [
        { q: 'Ich muss den Zug ___ nehmen.', a: '—' },
        { q: 'Vergiss nicht, die Fahrkarte ___ kaufen.', a: 'zu' },
        { q: 'Wir gehen heute ___ schwimmen.', a: '—' },
        { q: 'Es ist schwer, einen Platz ___ finden.', a: 'zu' },
        { q: 'Ich höre den Zug ___ kommen.', a: '—' },
        { q: 'Hast du Lust, ins Kino ___ gehen?', a: 'zu' },
        { q: 'Er versucht, pünktlich ___ sein.', a: 'zu' },
        { q: 'Ich lasse das Auto ___ reparieren.', a: '—' },
        { q: 'Morgen werde ich früher ___ kommen.', a: '—' },
        { q: 'Es hat aufgehört ___ regnen.', a: 'zu' },
      ] },
    { id: 'sep', type: 'choice', title: 'zu у отделяемых глаголов',
      items: [
        { q: 'Ich habe vergessen, dich ___.', hint: 'anrufen', opts: ['anzurufen', 'zu anrufen', 'anrufen zu'], a: 'anzurufen' },
        { q: 'Es ist Zeit, ___.', hint: 'einsteigen', opts: ['einzusteigen', 'zu einsteigen', 'einsteigen'], a: 'einzusteigen' },
        { q: 'Wir haben vor, Oma ___.', hint: 'besuchen', opts: ['zu besuchen', 'bezusuchen', 'besuchen'], a: 'zu besuchen' },
        { q: 'Vergiss nicht, in Frankfurt ___.', hint: 'umsteigen', opts: ['umzusteigen', 'zu umsteigen', 'umsteigen zu'], a: 'umzusteigen' },
        { q: 'Ich habe keine Lust, so früh ___.', hint: 'aufstehen', opts: ['aufzustehen', 'zu aufstehen', 'aufstehen'], a: 'aufzustehen' },
      ] },
    { id: 'same', type: 'choice', title: 'derselbe',
      items: [
        { q: 'Wir fahren mit ___ Zug.', opts: ['demselben', 'denselben', 'derselbe'], a: 'demselben' },
        { q: 'Das ist ___ Problem wie gestern.', opts: ['dasselbe', 'derselbe', 'dieselbe'], a: 'dasselbe' },
        { q: 'Sie trägt ___ Jacke wie letzte Woche.', opts: ['dieselbe', 'denselben', 'dasselbe'], a: 'dieselbe' },
        { q: 'Ich sehe jeden Tag ___ Leute im Bus.', opts: ['dieselben', 'denselben', 'dasselbe'], a: 'dieselben' },
      ] },
    { id: 'order', type: 'order', title: 'Инфинитивный оборот в конце',
      items: [
        { words: ['Ich', 'habe', 'vergessen,', 'dich', 'anzurufen'], a: 'Ich habe vergessen, dich anzurufen' },
        { words: ['Es', 'ist', 'nicht', 'leicht,', 'ein Hotel', 'zu finden'], a: 'Es ist nicht leicht, ein Hotel zu finden' },
        { words: ['Wer', 'zu spät', 'kommt,', 'muss', 'warten'], a: 'Wer zu spät kommt, muss warten' },
        { words: ['Hast du', 'Lust,', 'am Samstag', 'mitzukommen'], a: 'Hast du Lust, am Samstag mitzukommen' },
        { words: ['Wir', 'haben', 'vor,', 'mit dem Zug', 'zu fahren'], a: 'Wir haben vor, mit dem Zug zu fahren' },
      ] },
  ],

  sentences: [
    ['Не забудь купить билет!', 'Vergiss nicht, die Fahrkarte zu kaufen!'],
    ['Я забыл тебе позвонить.', 'Ich habe vergessen, dich anzurufen.'],
    ['Мы собираемся поехать в Дрезден.', 'Wir haben vor, nach Dresden zu fahren.'],
    ['Нелегко найти гостиницу в сезон.', 'Es ist nicht leicht, in der Hochsaison ein Hotel zu finden.'],
    ['Хочешь пойти с нами?', 'Hast du Lust mitzukommen?'],
    ['Мне неохота так рано вставать.', 'Ich habe keine Lust, so früh aufzustehen.'],
    ['Дождь прекратился.', 'Es hat aufgehört zu regnen.'],
    ['Мне нужно успеть на поезд.', 'Ich muss den Zug noch erreichen.'],
    ['Во Франкфурте вам нужно пересесть.', 'In Frankfurt müssen Sie umsteigen.'],
    ['Поезд опаздывает на двадцать минут.', 'Der Zug hat zwanzig Minuten Verspätung.'],
    ['Кто опоздает, тот будет ждать.', 'Wer zu spät kommt, muss warten.'],
    ['То, что ты говоришь, правильно.', 'Was du sagst, ist richtig.'],
    ['Меня злит, что поезд снова опаздывает.', 'Es ärgert mich, dass der Zug wieder Verspätung hat.'],
    ['Мы ехали в одном и том же поезде.', 'Wir sind mit demselben Zug gefahren.'],
    ['Один билет до Берлина туда и обратно, пожалуйста.', 'Einmal Berlin hin und zurück, bitte.'],
    ['Я уже зарегистрировался онлайн.', 'Ich habe schon online eingecheckt.'],
    ['Как добраться до аэропорта?', 'Wie komme ich zum Flughafen?'],
    ['Счастливого пути!', 'Gute Reise!'],
  ],
});
