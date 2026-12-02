/* Урок 16 · по книге: урок XVII (Biografie). */
COURSE.lesson({
  id: 'L16',
  num: 16,
  title: 'Плюсквамперфект, nachdem',
  intro: 'Plusquamperfekt — «предпрошедшее»; nachdem и последовательность времён; Perfekt модальных глаголов (hat arbeiten müssen); haben/sein + zu + Inf (= надо / можно); суффиксы -los, -voll. Тема: биография.',

  grammar: `
<h3 class="sub">1. Plusquamperfekt</h3>
<p><b>hatte / war</b> + Partizip II. Действие, которое произошло <b>раньше другого действия в прошлом</b> (англ. <i>Past Perfect</i>: <i>had done</i>).</p>
<div class="examples">
  <p class="ex"><span class="de">Als ich ankam, war der Zug schon abgefahren.</span> <span class="ru">— Когда я пришёл, поезд уже ушёл.</span></p>
  <p class="ex"><span class="de">Er hatte nie Deutsch gelernt, deshalb verstand er nichts.</span> <span class="ru">— Он никогда не учил немецкий, поэтому ничего не понимал.</span></p>
</div>
<p>haben или sein — как в Perfekt: <i>ich hatte gemacht, ich war gefahren</i>. В русском отдельной формы нет — передаётся «уже», «до этого».</p>

<h3 class="sub">2. nachdem и последовательность времён</h3>
<p><b>nachdem</b> = «после того как». Действие придаточного <b>раньше</b> — поэтому время в нём «на ступень назад»:</p>
<table class="rule small">
  <thead><tr><th>главное</th><th>придаточное с nachdem</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td>Präsens / Futur</td><td><b>Perfekt</b></td><td>Nachdem ich gegessen <b>habe</b>, gehe ich spazieren.</td></tr>
    <tr><td>Präteritum / Perfekt</td><td><b>Plusquamperfekt</b></td><td>Nachdem er das Studium beendet <b>hatte</b>, ging er nach Berlin.</td></tr>
  </tbody>
</table>
<p class="cmp">С подлежащим одним и тем же нет конструкции «nachdem + инфинитив» — только придаточное. Предлог-аналог: <i>nach dem Studium</i>.</p>

<h3 class="sub">3. Perfekt и Plusquamperfekt модальных глаголов</h3>
<p>С инфинитивом смыслового глагола — <b>двойной инфинитив</b>: haben + Inf + Inf модального.</p>
<div class="examples">
  <p class="ex"><span class="de">Ich habe gestern lange arbeiten müssen.</span> <span class="ru">— Вчера мне пришлось долго работать.</span></p>
  <p class="ex"><span class="de">Er hatte nicht kommen können.</span> <span class="ru">— Он не смог прийти (до этого).</span></p>
</div>
<p>Без смыслового глагола — обычное причастие: <i>Ich habe das nicht <b>gewollt</b>. Sie hat es <b>gekonnt</b>.</i>
  На практике в прошедшем модальные почти всегда в Präteritum: <i>Ich musste lange arbeiten</i> — проще и естественнее.</p>

<h3 class="sub">4. haben / sein + zu + Inf</h3>
<table class="rule small">
  <tbody>
    <tr><th>haben + zu + Inf</th><td>= müssen (активное значение)</td><td>Ich <b>habe</b> noch viel <b>zu tun</b>. — Мне ещё многое нужно сделать.<br>Sie <b>haben</b> das Formular aus<b>zu</b>füllen. — Вы должны заполнить бланк.</td></tr>
    <tr><th>sein + zu + Inf</th><td>= можно / нужно (пассивное значение)</td><td>Das Problem <b>ist</b> leicht <b>zu lösen</b>. — Проблему легко решить.<br>Die Rechnung <b>ist</b> bis Montag <b>zu bezahlen</b>. — Счёт нужно оплатить до понедельника.</td></tr>
  </tbody>
</table>
<p class="cmp">Это книжная, официальная конструкция: инструкции, правила, документы.</p>

<h3 class="sub">5. Суффиксы -los и -voll</h3>
<p><b>-los</b> = «без» (рус. «без-/-не-»): <i>arbeitslos</i> (безработный), <i>kostenlos</i> (бесплатный), <i>hoffnungslos</i>, <i>sprachlos</i> (лишившийся дара речи), <i>erfolglos</i>.
  <b>-voll</b> = «полный»: <i>hoffnungsvoll, erfolgreich</i> (!— не erfolgvoll), <i>wertvoll</i> (ценный), <i>sinnvoll</i> (осмысленный), <i>liebevoll</i> (любящий, заботливый).</p>
`,

  words: [
    { group: 'Биография', items: [
      ['das Leben, die Leben', 'жизнь', 'Er hat ein interessantes Leben geführt.', 'Он прожил интересную жизнь.'],
      ['geboren werden (wurde geboren)', 'родиться', 'Ich bin 1990 in Kiew geboren.', 'Я родился в 1990 году в Киеве.'],
      ['aufwachsen (wuchs auf, ist aufgewachsen)', 'вырасти', 'Sie ist auf dem Land aufgewachsen.', 'Она выросла в деревне.'],
      ['die Kindheit / die Jugend', 'детство / юность', 'In seiner Kindheit war er oft krank.', 'В детстве он часто болел.'],
      ['die Schule besuchen / abschließen', 'ходить в школу / окончить', 'Er hat die Schule mit 17 abgeschlossen.', 'Он окончил школу в 17 лет.'],
      ['das Studium / studieren', 'учёба в вузе / учиться', 'Nach dem Studium ging sie ins Ausland.', 'После учёбы она уехала за границу.'],
      ['die Ausbildung, die Ausbildungen', 'профессиональное обучение', 'Er hat eine Ausbildung als Koch gemacht.', 'Он выучился на повара.'],
      ['der Beruf, die Berufe', 'профессия', 'Was sind Sie von Beruf?', 'Кто вы по профессии?'],
      ['heiraten', 'жениться, выйти замуж', 'Sie haben 2015 geheiratet.', 'Они поженились в 2015 году.'],
      ['auswandern (ist ausgewandert)', 'эмигрировать', 'Die Familie wanderte nach Amerika aus.', 'Семья эмигрировала в Америку.'],
      ['der Erfolg, die Erfolge', 'успех', 'Der Film war ein großer Erfolg.', 'Фильм имел большой успех.'],
      ['erfolgreich', 'успешный', 'Sie ist eine erfolgreiche Ärztin.', 'Она успешный врач.'],
      ['der Preis / der Nobelpreis', 'премия / Нобелевская премия', 'Er bekam 1921 den Nobelpreis.', 'Он получил Нобелевскую премию в 1921 году.'],
      ['die Entdeckung / entdecken', 'открытие / открывать', 'Das war eine wichtige Entdeckung.', 'Это было важное открытие.'],
      ['sterben (stirbt, starb, ist gestorben)', 'умирать', 'Er starb 1955 in den USA.', 'Он умер в 1955 году в США.'],
      ['berühmt', 'знаменитый', 'Er wurde schnell berühmt.', 'Он быстро стал знаменитым.'],
    ]},
    { group: 'Работа', items: [
      ['arbeitslos', 'безработный', 'Nach dem Studium war er ein Jahr arbeitslos.', 'После учёбы он год был без работы.'],
      ['sich bewerben um + A', 'претендовать (на вакансию)', 'Ich habe mich um eine Stelle beworben.', 'Я подал заявку на вакансию.'],
      ['die Stelle, die Stellen', 'место (работы), вакансия', 'Sie hat eine neue Stelle gefunden.', 'Она нашла новое место.'],
      ['kündigen', 'увольняться', 'Er hat letzten Monat gekündigt.', 'Он уволился в прошлом месяце.'],
      ['kostenlos', 'бесплатный', 'Der Eintritt ist kostenlos.', 'Вход бесплатный.'],
      ['wertvoll', 'ценный', 'Das war eine wertvolle Erfahrung.', 'Это был ценный опыт.'],
      ['sinnvoll', 'осмысленный, разумный', 'Das ist eine sinnvolle Arbeit.', 'Это осмысленная работа.'],
    ]},
    { group: 'Грамматика урока', items: [
      ['nachdem', 'после того как', 'Nachdem er gegessen hatte, ging er schlafen.', 'Поев, он лёг спать.'],
      ['schon / bereits', 'уже', 'Der Film hatte bereits angefangen.', 'Фильм уже начался.'],
      ['vorher / davor', 'до этого', 'Vorher hatte sie in Paris gelebt.', 'До этого она жила в Париже.'],
      ['zu tun haben', 'иметь дела, быть занятым', 'Ich habe heute viel zu tun.', 'Сегодня у меня много дел.'],
    ]},
  ],

  text: {
    title: 'Albert Einstein – ein kurzes Porträt',
    paras: [
      ['Albert Einstein wurde 1879 in Ulm geboren und wuchs in München auf. In der Schule galt er nicht als besonders guter Schüler – nicht, weil er faul war, sondern weil er das stumpfe Auswendiglernen hasste.',
        'Альберт Эйнштейн родился в 1879 году в Ульме, вырос в Мюнхене. В школе его не считали особенно хорошим учеником — не потому, что он был ленив, а потому, что ненавидел тупую зубрёжку.'],
      ['Nachdem seine Familie nach Italien gezogen war, ging er in die Schweiz und studierte in Zürich. Nach dem Studium fand er zunächst keine Stelle an einer Universität und arbeitete als Angestellter im Patentamt in Bern.',
        'После того как семья переехала в Италию, он уехал в Швейцарию и учился в Цюрихе. После учёбы он сначала не нашёл места в университете и работал служащим в патентном бюро в Берне.'],
      ['Gerade dort, neben der Arbeit, schrieb er 1905 mehrere Artikel, die die Physik veränderten. Er hatte über viele Jahre an diesen Ideen gearbeitet. Bald wurde er Professor, und 1921 bekam er den Nobelpreis.',
        'Именно там, параллельно с работой, он в 1905 году написал несколько статей, изменивших физику. Над этими идеями он работал много лет. Вскоре он стал профессором, а в 1921 году получил Нобелевскую премию.'],
      ['1933 musste Einstein Deutschland verlassen. Er war gerade in den USA, als die Nationalsozialisten an die Macht kamen, und kehrte nie zurück. Er lebte bis zu seinem Tod 1955 in Princeton.',
        'В 1933 году Эйнштейну пришлось покинуть Германию. Он как раз был в США, когда к власти пришли национал-социалисты, и больше никогда не вернулся. До своей смерти в 1955 году он жил в Принстоне.'],
      ['Einstein sagte einmal: „Ich habe keine besondere Begabung, sondern bin nur leidenschaftlich neugierig.“ Ein Satz, der auch für Sprachlernende sinnvoll ist.',
        'Эйнштейн однажды сказал: «У меня нет особого таланта, я просто страстно любопытен». Фраза, которая полезна и для тех, кто учит языки.'],
    ],
    notes: [
      ['gelten als', 'считаться кем-то'],
      ['stumpfes Auswendiglernen', 'тупая зубрёжка'],
      ['das Patentamt', 'патентное ведомство'],
      ['an die Macht kommen', 'прийти к власти'],
      ['die Begabung', 'талант, одарённость'],
      ['leidenschaftlich', 'страстно'],
    ],
  },

  dialogues: [
    { title: 'Собеседование', lines: [
      ['Personalchefin', 'Erzählen Sie doch kurz etwas über sich.', 'Расскажите, пожалуйста, коротко о себе.'],
      ['Bewerber', 'Gern. Ich bin in Odessa aufgewachsen und habe dort Informatik studiert.', 'С удовольствием. Я вырос в Одессе и учился там информатике.'],
      ['Personalchefin', 'Und was haben Sie nach dem Studium gemacht?', 'А что вы делали после учёбы?'],
      ['Bewerber', 'Nachdem ich mein Diplom bekommen hatte, habe ich fünf Jahre bei einer Bank gearbeitet.', 'Получив диплом, я пять лет работал в банке.'],
      ['Personalchefin', 'Warum haben Sie gekündigt?', 'Почему вы уволились?'],
      ['Bewerber', 'Ich wollte mich weiterentwickeln. Vorher hatte ich nur mit alten Systemen zu tun.', 'Я хотел развиваться. До этого я имел дело только со старыми системами.'],
      ['Personalchefin', 'Verstehe. Und seit wann leben Sie in Deutschland?', 'Понимаю. А с какого времени вы живёте в Германии?'],
      ['Bewerber', 'Seit zwei Jahren. Ich habe zuerst einen Sprachkurs machen müssen.', 'Уже два года. Сначала мне пришлось пройти языковой курс.'],
    ]},
  ],

  sets: [
    { id: 'plqp', type: 'choice', title: 'Plusquamperfekt',
      items: [
        { q: 'Als ich ankam, ___ der Zug schon abgefahren.', opts: ['war', 'hatte', 'ist'], a: 'war' },
        { q: 'Er ___ das Buch schon gelesen.', opts: ['hatte', 'war', 'wurde'], a: 'hatte' },
        { q: 'Nachdem sie gegessen ___, gingen sie spazieren.', opts: ['hatten', 'haben', 'waren'], a: 'hatten' },
        { q: 'Wir waren müde, weil wir lange gewandert ___.', opts: ['waren', 'hatten', 'sind'], a: 'waren' },
        { q: 'Vorher ___ sie in Paris gelebt.', opts: ['hatte', 'war', 'ist'], a: 'hatte' },
      ] },
    { id: 'nach', type: 'choice', title: 'nachdem: какое время?',
      items: [
        { q: 'Nachdem ich gegessen ___, gehe ich spazieren.', opts: ['habe', 'hatte', 'esse'], a: 'habe' },
        { q: 'Nachdem er das Studium beendet ___, ging er nach Berlin.', opts: ['hatte', 'hat', 'beendete'], a: 'hatte' },
        { q: 'Nachdem wir angekommen ___, rufen wir dich an.', opts: ['sind', 'waren', 'haben'], a: 'sind' },
        { q: 'Nachdem der Film angefangen ___, kamen noch Leute herein.', opts: ['hatte', 'hat', 'war'], a: 'hatte' },
      ] },
    { id: 'modal', type: 'choice', title: 'Perfekt модальных глаголов',
      items: [
        { q: 'Ich habe gestern lange arbeiten ___.', opts: ['müssen', 'gemusst', 'musste'], a: 'müssen' },
        { q: 'Er hat das nicht ___.', hint: 'не хотел (без инфинитива)', opts: ['gewollt', 'wollen', 'gewollen'], a: 'gewollt' },
        { q: 'Wir haben nicht kommen ___.', opts: ['können', 'gekonnt', 'konnten'], a: 'können' },
        { q: 'Sie hat zuerst einen Kurs machen ___.', opts: ['müssen', 'gemusst', 'gemacht'], a: 'müssen' },
      ] },
    { id: 'zu', type: 'choice', title: 'haben/sein + zu',
      items: [
        { q: 'Ich ___ heute noch viel zu tun.', opts: ['habe', 'bin'], a: 'habe' },
        { q: 'Das Problem ___ leicht zu lösen.', opts: ['ist', 'hat'], a: 'ist' },
        { q: 'Die Rechnung ___ bis Montag zu bezahlen.', opts: ['ist', 'hat'], a: 'ist' },
        { q: 'Sie ___ das Formular auszufüllen.', opts: ['haben', 'sind'], a: 'haben' },
      ] },
    { id: 'los', type: 'choice', opts: ['-los', '-voll'], title: '-los или -voll?',
      items: [
        { q: 'ohne Arbeit = arbeits___', a: '-los' }, { q: 'mit viel Wert = wert___', a: '-voll' },
        { q: 'ohne Kosten = kosten___', a: '-los' }, { q: 'mit Sinn = sinn___', a: '-voll' },
        { q: 'ohne Hoffnung = hoffnungs___', a: '-los' }, { q: 'mit viel Liebe = liebe___', a: '-voll' },
      ] },
  ],

  sentences: [
    ['Когда я пришёл на вокзал, поезд уже ушёл.', 'Als ich zum Bahnhof kam, war der Zug schon abgefahren.'],
    ['Он до этого никогда не был в Германии.', 'Er war vorher nie in Deutschland gewesen.'],
    ['После того как он окончил учёбу, он уехал в Берлин.', 'Nachdem er das Studium beendet hatte, ging er nach Berlin.'],
    ['Поев, я пойду гулять.', 'Nachdem ich gegessen habe, gehe ich spazieren.'],
    ['Вчера мне пришлось долго работать.', 'Gestern habe ich lange arbeiten müssen.'],
    ['Я этого не хотел.', 'Das habe ich nicht gewollt.'],
    ['Мне ещё многое нужно сделать.', 'Ich habe noch viel zu tun.'],
    ['Эту проблему легко решить.', 'Das Problem ist leicht zu lösen.'],
    ['Я родился в 1988 году в Харькове.', 'Ich bin 1988 in Charkiw geboren.'],
    ['Она выросла в деревне.', 'Sie ist auf dem Land aufgewachsen.'],
    ['После школы он выучился на повара.', 'Nach der Schule hat er eine Ausbildung als Koch gemacht.'],
    ['Год он был без работы.', 'Er war ein Jahr arbeitslos.'],
    ['Я подал заявку на эту вакансию.', 'Ich habe mich um die Stelle beworben.'],
    ['Они поженились пять лет назад.', 'Sie haben vor fünf Jahren geheiratet.'],
    ['Вход бесплатный.', 'Der Eintritt ist kostenlos.'],
    ['Это был ценный опыт.', 'Das war eine wertvolle Erfahrung.'],
    ['Фильм имел большой успех.', 'Der Film war ein großer Erfolg.'],
    ['В детстве он мечтал стать лётчиком.', 'In seiner Kindheit träumte er davon, Pilot zu werden.'],
  ],
});
