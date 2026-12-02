/* Урок 2 · по книге: урок III (Familie Müller). */
COURSE.lesson({
  id: 'L02',
  num: 2,
  title: 'Сильные глаголы, императив, притяжательные',
  intro: 'Чередование гласной в Präsens (fahren — fährt, sprechen — spricht, lesen — liest), все формы императива, притяжательные местоимения, личные местоимения в Akkusativ и предлоги с Akkusativ. Тема: семья.',

  grammar: `
<h3 class="sub">1. Сильные глаголы в Präsens: чередование гласной</h3>
<p>Меняется гласная корня <b>только у du и er/sie/es</b>. Остальные лица — как у слабых глаголов.</p>
<table class="rule small">
  <thead><tr><th></th><th>a → ä</th><th>e → i</th><th>e → ie</th><th>au → äu</th></tr></thead>
  <tbody>
    <tr><th>ich</th><td>fahre</td><td>spreche</td><td>lese</td><td>laufe</td></tr>
    <tr><th>du</th><td>f<b>ä</b>hrst</td><td>spr<b>i</b>chst</td><td>l<b>ie</b>st</td><td>l<b>äu</b>fst</td></tr>
    <tr><th>er/sie/es</th><td>f<b>ä</b>hrt</td><td>spr<b>i</b>cht</td><td>l<b>ie</b>st</td><td>l<b>äu</b>ft</td></tr>
    <tr><th>wir / ihr / sie</th><td>fahren / fahrt / fahren</td><td>sprechen / sprecht / sprechen</td><td>lesen / lest / lesen</td><td>laufen / lauft / laufen</td></tr>
  </tbody>
</table>
<p><b>a → ä</b>: fahren, schlafen, tragen, waschen, laufen (au→äu), halten (hält), lassen (lässt), fallen, einladen (lädt ein).<br>
  <b>e → i</b>: sprechen, helfen, geben, nehmen (n<b>imm</b>st, n<b>imm</b>t), essen (isst), treffen (trifft), vergessen, sterben, werfen.<br>
  <b>e → ie</b>: lesen, sehen, empfehlen, geschehen.</p>
<div class="tip warn">
  <p><b>Особые</b>: <i>nehmen</i> — du nimmst, er nimmt; <i>werden</i> — du wirst, er wird; <i>wissen</i> — ich weiß, du weißt, er weiß (как модальный).
    <i>halten</i> — du hältst, er hält (окончание -t сливается).</p>
</div>

<h3 class="sub">2. Императив</h3>
<table class="rule small">
  <thead><tr><th></th><th>du</th><th>ihr</th><th>Sie</th></tr></thead>
  <tbody>
    <tr><th>kommen</th><td>Komm!</td><td>Kommt!</td><td>Kommen Sie!</td></tr>
    <tr><th>arbeiten</th><td>Arbeite!</td><td>Arbeitet!</td><td>Arbeiten Sie!</td></tr>
    <tr><th>sprechen (e→i)</th><td>Spr<b>i</b>ch!</td><td>Sprecht!</td><td>Sprechen Sie!</td></tr>
    <tr><th>lesen (e→ie)</th><td>L<b>ie</b>s!</td><td>Lest!</td><td>Lesen Sie!</td></tr>
    <tr><th>fahren (a→ä)</th><td>Fahr! <small>(без умлаута!)</small></td><td>Fahrt!</td><td>Fahren Sie!</td></tr>
    <tr><th>aufstehen</th><td>Steh auf!</td><td>Steht auf!</td><td>Stehen Sie auf!</td></tr>
    <tr><th>sein</th><td>Sei!</td><td>Seid!</td><td>Seien Sie!</td></tr>
  </tbody>
</table>
<p>du-форма = основа du-формы без -st и без du: du sprichst → <i>Sprich!</i>; но <b>умлаут a→ä пропадает</b>: du fährst → <i>Fahr!</i>
  Основа на -t/-d, -ig, -er/-el получает -e: <i>Warte! Entschuldige! Ändere!</i></p>
<p>Смягчают просьбу частицы: <i>bitte, doch, mal</i>: <i>Komm doch mal vorbei!</i> «Заходи как-нибудь!». Совместное действие: <i>Gehen wir!</i> = «Пойдём!» (= англ. <i>Let's go</i>).</p>

<h3 class="sub">3. Личные местоимения: Nominativ и Akkusativ</h3>
<table class="rule small">
  <thead><tr><th>Nom</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie / Sie</td></tr></thead>
  <tbody><tr><th>Akk</th><td>mich</td><td>dich</td><td><b>ihn</b></td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr></tbody>
</table>
<p>Местоимение заменяет существительное <b>по грамматическому роду</b>: <i>der Tisch → er</i>, <i>die Lampe → sie</i>. «Где стол? — <b>Er</b> steht dort». Русскому это привычно, англичанину — нет.</p>

<h3 class="sub">4. Притяжательные местоимения</h3>
<table class="rule small">
  <thead><tr><th>ich</th><th>du</th><th>er / es</th><th>sie</th><th>wir</th><th>ihr</th><th>sie</th><th>Sie</th></tr></thead>
  <tbody><tr><td>mein</td><td>dein</td><td>sein</td><td>ihr</td><td>unser</td><td>euer</td><td>ihr</td><td>Ihr</td></tr></tbody>
</table>
<p>Окончания — <b>как у ein / kein</b>: mein Vater, mein<b>e</b> Mutter, mein Kind, mein<b>e</b> Eltern; Akk: mein<b>en</b> Vater.
  <i>euer</i> теряет -e-: eu<b>re</b> Mutter.</p>
<div class="tip warn">
  <p><b>Нет русского «свой»!</b> Выбирай по владельцу: <i>Er liebt <b>seine</b> Frau</i> (его/свою), <i>Sie liebt <b>ihren</b> Mann</i> (её/своего),
    <i>Sie lieben <b>ihre</b> Kinder</i> (их/своих). <i>ihr</i> = «её» и «их», <i>Ihr</i> = «ваш» (вежл.).</p>
</div>

<h3 class="sub">5. Предлоги с Akkusativ</h3>
<p><b>durch</b> (через), <b>für</b> (для), <b>gegen</b> (против; около), <b>ohne</b> (без), <b>um</b> (вокруг; в … часов), <b>bis</b> (до), <b>entlang</b> (вдоль, после сущ.):
  <i>für meinen Bruder, ohne ihn, durch den Park, um acht Uhr</i>. Подробнее — в разделе <a href="rektion.html?sec=preps">«Предлоги и падежи»</a>.</p>
`,

  words: [
    { group: 'Семья', items: [
      ['die Familie, die Familien', 'семья', 'Meine Familie ist nicht groß.', 'Моя семья небольшая.'],
      ['die Eltern (Pl.)', 'родители', 'Meine Eltern wohnen in Kiew.', 'Мои родители живут в Киеве.'],
      ['der Vater, die Väter', 'отец', 'Mein Vater ist Ingenieur.', 'Мой отец — инженер.'],
      ['die Mutter, die Mütter', 'мать', 'Seine Mutter arbeitet als Ärztin.', 'Его мать работает врачом.'],
      ['der Sohn, die Söhne', 'сын', 'Ihr Sohn studiert in Wien.', 'Её сын учится в Вене.'],
      ['die Tochter, die Töchter', 'дочь', 'Unsere Tochter ist sechs.', 'Нашей дочери шесть.'],
      ['der Bruder, die Brüder', 'брат', 'Hast du Geschwister? — Ja, einen Bruder.', 'У тебя есть братья или сёстры? — Да, брат.'],
      ['die Schwester, die Schwestern', 'сестра', 'Meine Schwester ist älter als ich.', 'Моя сестра старше меня.'],
      ['die Geschwister (Pl.)', 'братья и сёстры', 'Ich habe keine Geschwister.', 'У меня нет братьев и сестёр.'],
      ['die Großeltern (Pl.)', 'бабушка и дедушка', 'Die Großeltern wohnen auf dem Land.', 'Бабушка с дедушкой живут за городом.'],
      ['der Onkel / die Tante', 'дядя / тётя', 'Meine Tante wohnt in Hamburg.', 'Моя тётя живёт в Гамбурге.'],
      ['der Enkel / die Enkelin', 'внук / внучка', 'Die Oma liebt ihre Enkel.', 'Бабушка любит своих внуков.'],
      ['der Mann / die Frau', 'муж, мужчина / жена, женщина', 'Das ist meine Frau Anna.', 'Это моя жена Анна.'],
      ['verheiratet ↔ ledig', 'женат, замужем ↔ холост', 'Bist du verheiratet?', 'Ты женат?'],
      ['geschieden', 'разведён', 'Seine Eltern sind geschieden.', 'Его родители в разводе.'],
      ['das Kind, die Kinder', 'ребёнок', 'Wie viele Kinder habt ihr?', 'Сколько у вас детей?'],
    ]},
    { group: 'Глаголы (сильные)', items: [
      ['fahren (fährt)', 'ехать', 'Er fährt jeden Tag mit dem Rad.', 'Он каждый день ездит на велосипеде.'],
      ['schlafen (schläft)', 'спать', 'Das Baby schläft schon.', 'Малыш уже спит.'],
      ['tragen (trägt)', 'носить, нести', 'Sie trägt gern Kleider.', 'Она любит носить платья.'],
      ['waschen (wäscht)', 'мыть, стирать', 'Er wäscht das Auto.', 'Он моет машину.'],
      ['laufen (läuft)', 'бегать, идти пешком', 'Mein Sohn läuft sehr schnell.', 'Мой сын очень быстро бегает.'],
      ['geben (gibt)', 'давать', 'Gib mir bitte das Salz!', 'Дай мне, пожалуйста, соль!'],
      ['nehmen (nimmt)', 'брать', 'Nimm doch noch ein Stück Kuchen!', 'Возьми же ещё кусочек торта!'],
      ['essen (isst)', 'есть', 'Was isst du gern?', 'Что ты любишь есть?'],
      ['helfen (hilft)', 'помогать (+ D)', 'Mein Bruder hilft mir immer.', 'Брат всегда мне помогает.'],
      ['sehen (sieht)', 'видеть', 'Siehst du das Haus dort?', 'Видишь вон тот дом?'],
      ['vergessen (vergisst)', 'забывать', 'Er vergisst immer meinen Geburtstag.', 'Он всегда забывает мой день рождения.'],
      ['besuchen', 'навещать, посещать', 'Am Sonntag besuchen wir die Oma.', 'В воскресенье мы навещаем бабушку.'],
      ['lieben', 'любить', 'Sie liebt ihre Kinder.', 'Она любит своих детей.'],
    ]},
    { group: 'Прочее', items: [
      ['jung ↔ alt', 'молодой ↔ старый', 'Mein Opa ist 80, aber er fühlt sich jung.', 'Деду 80, но он чувствует себя молодым.'],
      ['älter / jünger als', 'старше / младше чем', 'Mein Bruder ist zwei Jahre jünger als ich.', 'Брат младше меня на два года.'],
      ['zusammen ↔ allein', 'вместе ↔ один', 'Wir wohnen nicht mehr zusammen.', 'Мы больше не живём вместе.'],
      ['der Geburtstag, die Geburtstage', 'день рождения', 'Wann hast du Geburtstag?', 'Когда у тебя день рождения?'],
      ['das Foto, die Fotos', 'фото', 'Zeig mal das Foto!', 'Покажи-ка фото!'],
    ]},
  ],

  text: {
    title: 'Ein Foto von Familie Wagner',
    paras: [
      ['Das ist ein Foto von Familie Wagner. Es ist Sonntag, und alle sind bei den Großeltern im Garten. Opa Klaus ist 78, er liest die Zeitung und schläft dabei fast ein.',
        'Это фото семьи Вагнер. Воскресенье, и все в саду у бабушки с дедушкой. Деду Клаусу 78, он читает газету и при этом почти засыпает.'],
      ['Oma Helga trägt einen Kuchen in den Garten. Sie backt jeden Sonntag – ohne Rezept, alles im Kopf. „Nimm doch noch ein Stück!“, sagt sie zu jedem Gast.',
        'Бабушка Хельга несёт в сад пирог. Она печёт каждое воскресенье — без рецепта, всё в голове. «Возьми же ещё кусочек!» — говорит она каждому гостю.'],
      ['Ihr Sohn Thomas ist Busfahrer. Er fährt jeden Tag zehn Stunden durch die Stadt, aber am Wochenende fährt er nur Fahrrad. Seine Frau Petra ist Lehrerin. Sie spricht drei Sprachen und hilft den Kindern bei den Hausaufgaben.',
        'Их сын Томас — водитель автобуса. Он каждый день по десять часов колесит по городу, а на выходных ездит только на велосипеде. Его жена Петра — учительница. Она говорит на трёх языках и помогает детям с уроками.'],
      ['Die Kinder heißen Lea und Max. Lea ist vierzehn und sieht immer auf ihr Handy. Max ist acht, er läuft mit dem Hund um den Tisch. „Max, lauf nicht so schnell! Und vergiss deine Jacke nicht!“',
        'Детей зовут Леа и Макс. Лее четырнадцать, и она всё время смотрит в телефон. Максу восемь, он бегает с собакой вокруг стола. «Макс, не бегай так быстро! И не забудь куртку!»'],
      ['Wer fehlt auf dem Foto? Tante Julia. Sie wohnt in Kanada und besucht ihre Familie nur einmal im Jahr. Aber das Foto bekommt sie heute noch – per WhatsApp, von Lea natürlich.',
        'Кого нет на фото? Тёти Юлии. Она живёт в Канаде и навещает семью лишь раз в год. Но фото она получит уже сегодня — в WhatsApp, от Леи, конечно.'],
    ],
    notes: [
      ['dabei', 'при этом'],
      ['einschlafen (schläft ein)', 'засыпать'],
      ['sagen zu + D', 'говорить кому-то (обращаясь)'],
      ['auf das Handy sehen', 'смотреть в телефон'],
      ['Wer fehlt?', 'кого не хватает, кто отсутствует?'],
    ],
  },

  dialogues: [
    { title: 'Фото на телефоне', lines: [
      ['Anna', 'Wer ist das auf dem Foto?', 'Кто это на фото?'],
      ['Igor', 'Das ist meine Schwester mit ihrem Mann und ihren Kindern.', 'Это моя сестра с мужем и детьми.'],
      ['Anna', 'Süß! Wie alt sind die Kinder?', 'Милые! Сколько детям лет?'],
      ['Igor', 'Der Junge ist fünf, das Mädchen drei. Sie sprechen schon zwei Sprachen.', 'Мальчику пять, девочке три. Они уже говорят на двух языках.'],
      ['Anna', 'Siehst du sie oft?', 'Ты их часто видишь?'],
      ['Igor', 'Leider nicht. Sie wohnen in Polen. Aber im Sommer fahre ich zu ihnen.', 'К сожалению, нет. Они живут в Польше. Но летом я к ним поеду.'],
      ['Anna', 'Und deine Eltern?', 'А твои родители?'],
      ['Igor', 'Meine Mutter wohnt bei meiner Schwester. Mein Vater lebt leider nicht mehr.', 'Мама живёт у сестры. Отца, к сожалению, уже нет.'],
      ['Anna', 'Das tut mir leid.', 'Мне очень жаль.'],
    ]},
  ],

  sets: [
    { id: 'strong', type: 'choice', title: 'Präsens сильных глаголов',
      items: [
        { q: 'Mein Bruder ___ jeden Tag mit dem Bus.', hint: 'fahren', opts: ['fahrt', 'fährt', 'fähren'], a: 'fährt' },
        { q: 'Du ___ sehr gut Englisch.', hint: 'sprechen', opts: ['sprechst', 'sprichst', 'spricht'], a: 'sprichst' },
        { q: '___ du das Haus dort?', hint: 'sehen', opts: ['Siehst', 'Sehst', 'Sieht'], a: 'Siehst' },
        { q: 'Das Baby ___ schon.', hint: 'schlafen', opts: ['schlaft', 'schläft', 'schlafen'], a: 'schläft' },
        { q: 'Er ___ immer meinen Namen.', hint: 'vergessen', opts: ['vergesst', 'vergisst', 'vergießt'], a: 'vergisst' },
        { q: 'Was ___ du zum Frühstück?', hint: 'essen', opts: ['esst', 'isst', 'issst'], a: 'isst' },
        { q: 'Sie ___ das Kind in den Kindergarten.', hint: 'tragen', opts: ['trägt', 'tragt', 'trägst'], a: 'trägt' },
        { q: '___ du noch ein Stück?', hint: 'nehmen', opts: ['Nehmst', 'Nimmst', 'Nimmt'], a: 'Nimmst' },
        { q: 'Ihr ___ zu schnell!', hint: 'fahren', opts: ['fahrt', 'fährt', 'fährst'], a: 'fahrt' },
        { q: 'Er ___ uns nicht.', hint: 'helfen', opts: ['helft', 'hilft', 'hilfst'], a: 'hilft' },
      ] },
    { id: 'imp', type: 'choice', title: 'Императив',
      items: [
        { q: '(du, lesen) ___ den Text!', opts: ['Lies', 'Lese', 'Liest'], a: 'Lies' },
        { q: '(du, fahren) ___ langsam!', opts: ['Fähr', 'Fahr', 'Fährst'], a: 'Fahr' },
        { q: '(ihr, kommen) ___ bitte pünktlich!', opts: ['Kommt', 'Kommen', 'Komm'], a: 'Kommt' },
        { q: '(Sie, warten) ___ bitte hier!', opts: ['Warten Sie', 'Wartet', 'Sie warten'], a: 'Warten Sie' },
        { q: '(du, sein) ___ nicht so laut!', opts: ['Sei', 'Bist', 'Seid'], a: 'Sei' },
        { q: '(du, nehmen) ___ den Schirm mit!', opts: ['Nimm', 'Nehm', 'Nimmst'], a: 'Nimm' },
        { q: '(du, arbeiten) ___ nicht so viel!', opts: ['Arbeit', 'Arbeite', 'Arbeitest'], a: 'Arbeite' },
        { q: '(du, helfen) ___ mir bitte!', opts: ['Hilf', 'Helf', 'Hilfe'], a: 'Hilf' },
      ] },
    { id: 'poss', type: 'choice', title: 'Притяжательные местоимения',
      help: 'Нет «свой»: выбирай по владельцу. Окончания — как у ein/kein.',
      items: [
        { q: 'Er besucht ___ Eltern.', hint: 'своих', opts: ['seine', 'ihre', 'seinen'], a: 'seine' },
        { q: 'Sie liebt ___ Mann.', hint: 'своего', opts: ['ihren', 'seinen', 'ihr'], a: 'ihren' },
        { q: 'Wir besuchen ___ Großeltern.', opts: ['unsere', 'unseren', 'unser'], a: 'unsere' },
        { q: 'Kinder, wo ist ___ Lehrerin?', hint: 'ваша', opts: ['eure', 'euere', 'ihre'], a: 'eure' },
        { q: 'Frau Wagner, ist das ___ Sohn?', hint: 'ваш', opts: ['Ihr', 'Ihren', 'dein'], a: 'Ihr' },
        { q: 'Ich rufe ___ Bruder an.', opts: ['meinen', 'mein', 'meine'], a: 'meinen' },
        { q: 'Die Kinder spielen mit ___ Hund.', hint: 'их, своей', opts: ['ihrem', 'seinem', 'ihren'], a: 'ihrem' },
        { q: 'Hast du ___ Handy dabei?', opts: ['dein', 'deinen', 'deine'], a: 'dein' },
      ] },
    { id: 'pron', type: 'choice', title: 'Местоимения в Akkusativ',
      items: [
        { q: 'Kennst du den Mann? — Ja, ich kenne ___.', opts: ['ihn', 'ihm', 'er'], a: 'ihn' },
        { q: 'Wo ist die Lampe? — Ich sehe ___ nicht.', opts: ['sie', 'ihr', 'es'], a: 'sie' },
        { q: 'Liebst du ___?', hint: 'меня', opts: ['mich', 'mir', 'ich'], a: 'mich' },
        { q: 'Wir besuchen ___ morgen.', hint: 'вас (ihr)', opts: ['euch', 'ihr', 'Sie'], a: 'euch' },
        { q: 'Der Tisch ist neu. ___ kostet 200 Euro.', opts: ['Er', 'Es', 'Sie'], a: 'Er' },
        { q: 'Das Geschenk ist für ___.', hint: 'тебя', opts: ['dich', 'dir', 'du'], a: 'dich' },
        { q: 'Ohne ___ fahren wir nicht!', hint: 'него', opts: ['ihn', 'ihm', 'er'], a: 'ihn' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок слов',
      items: [
        { words: ['Am Sonntag', 'besuchen', 'wir', 'unsere', 'Großeltern'], a: 'Am Sonntag besuchen wir unsere Großeltern' },
        { words: ['Nimm', 'doch', 'noch', 'ein Stück'], a: 'Nimm doch noch ein Stück' },
        { words: ['Fährt', 'dein Bruder', 'auch', 'mit'], a: 'Fährt dein Bruder auch mit' },
        { words: ['Meine Schwester', 'hilft', 'mir', 'immer'], a: 'Meine Schwester hilft mir immer' },
        { words: ['Vergiss', 'deine Jacke', 'nicht'], a: 'Vergiss deine Jacke nicht' },
      ] },
  ],

  sentences: [
    ['Мой брат каждый день ездит на работу на машине.', 'Mein Bruder fährt jeden Tag mit dem Auto zur Arbeit.'],
    ['Ты говоришь по-немецки лучше меня.', 'Du sprichst besser Deutsch als ich.'],
    ['Он любит свою жену и своих детей.', 'Er liebt seine Frau und seine Kinder.'],
    ['Она навещает своего отца каждое воскресенье.', 'Sie besucht ihren Vater jeden Sonntag.'],
    ['Прочитай текст вслух!', 'Lies den Text laut!'],
    ['Не забудь свой зонт!', 'Vergiss deinen Schirm nicht!'],
    ['Возьмите, пожалуйста, ещё кусочек!', 'Nehmen Sie bitte noch ein Stück!'],
    ['Дети, будьте тише!', 'Kinder, seid bitte leiser!'],
    ['У меня нет братьев и сестёр.', 'Ich habe keine Geschwister.'],
    ['Моя сестра на три года старше меня.', 'Meine Schwester ist drei Jahre älter als ich.'],
    ['Где твой телефон? — Я его не вижу.', 'Wo ist dein Handy? Ich sehe es nicht.'],
    ['Этот подарок для тебя.', 'Das Geschenk ist für dich.'],
    ['Без тебя мы не поедем.', 'Ohne dich fahren wir nicht.'],
    ['Малыш уже спит.', 'Das Baby schläft schon.'],
    ['Что ты ешь на завтрак?', 'Was isst du zum Frühstück?'],
    ['Пойдём в парк!', 'Gehen wir in den Park!'],
    ['Её родители в разводе.', 'Ihre Eltern sind geschieden.'],
    ['Он помогает своей маме по дому.', 'Er hilft seiner Mutter im Haushalt.'],
  ],
});
