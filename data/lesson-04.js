/* Урок 4 · по книге: урок V (Die Wohnung). Words: [german, russian, example, example translation]. */
COURSE.lesson({
  id: 'L04',
  num: 4,
  title: 'Двойные предлоги, глаголы положения, приставки',
  intro: 'Где? или Куда? — Dativ или Akkusativ. Пары stellen/stehen, legen/liegen, setzen/sitzen, hängen/hängen. Отделяемые и неотделяемые приставки. Тема: квартира и переезд.',

  grammar: `
<h3 class="sub">1. Предлоги с одним падежом — быстрое повторение</h3>
<table class="rule small">
  <thead><tr><th>Akkusativ</th><th>Dativ</th></tr></thead>
  <tbody><tr>
    <td><b>durch</b> через · <b>für</b> для · <b>gegen</b> против, около · <b>ohne</b> без · <b>um</b> вокруг, в (часы) · <b>bis</b> до · <b>entlang</b> вдоль (после сущ.)</td>
    <td><b>aus</b> из · <b>bei</b> у, при · <b>mit</b> с · <b>nach</b> после, в (город) · <b>seit</b> с, уже · <b>von</b> от · <b>zu</b> к · <b>gegenüber</b> напротив · <b>außer</b> кроме · <b>ab</b> с (начиная)</td>
  </tr></tbody>
</table>
<p class="cmp">Мнемоника: <i>DOGFUBE</i> — durch, ohne, gegen, für, um, bis, entlang; ритмичная цепочка <i>aus-bei-mit-nach-seit-von-zu</i> — для Dativ.</p>
<p><b>Слияния</b>: in dem → <b>im</b>, in das → <b>ins</b>, an dem → <b>am</b>, an das → <b>ans</b>, bei dem → <b>beim</b>,
  von dem → <b>vom</b>, zu dem → <b>zum</b>, zu der → <b>zur</b>. Без слияния — когда артикль ударный («именно в тот дом»).</p>
<div class="tip">
  <p><b>Куда едем?</b> nach + город/страна без артикля (<i>nach Berlin, nach Italien</i>), nach Hause; zu + человек/учреждение (<i>zum Arzt, zur Post</i>);
    in + страна с артиклем или закрытое помещение (<i>in die Schweiz, ins Kino</i>). <b>Где?</b> in Berlin, zu Hause, beim Arzt, in der Schweiz.</p>
</div>

<h3 class="sub">2. Wechselpräpositionen: wo? → Dativ, wohin? → Akkusativ</h3>
<p>Девять предлогов: <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b>.
  Логика для русскоговорящего уже знакома: «в комнат<b>у</b>» (куда, винительный) / «в комнат<b>е</b>» (где, предложный).
  В английском похожее различие <i>into / in</i>, <i>onto / on</i>.</p>
<table class="rule small">
  <thead><tr><th></th><th>Wohin? + Akkusativ (движение)</th><th>Wo? + Dativ (место)</th></tr></thead>
  <tbody>
    <tr><th>in</th><td>Ich gehe in <b>den</b> Garten.</td><td>Ich bin in <b>dem</b> (im) Garten.</td></tr>
    <tr><th>auf</th><td>Ich lege das Buch auf <b>den</b> Tisch.</td><td>Das Buch liegt auf <b>dem</b> Tisch.</td></tr>
    <tr><th>an</th><td>Ich hänge das Bild an <b>die</b> Wand.</td><td>Das Bild hängt an <b>der</b> Wand.</td></tr>
    <tr><th>zwischen</th><td>Stell den Tisch zwischen <b>die</b> Fenster.</td><td>Der Tisch steht zwischen <b>den</b> Fenster<b>n</b>.</td></tr>
  </tbody>
</table>
<table class="rule small">
  <thead><tr><th>Dativ</th><th>м. р.</th><th>ж. р.</th><th>ср. р.</th><th>мн. ч.</th></tr></thead>
  <tbody>
    <tr><th>артикль</th><td>dem / einem</td><td>der / einer</td><td>dem / einem</td><td>den + сущ. на <b>-n</b></td></tr>
    <tr><th>местоимение</th><td colspan="4">mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p><b>Ловушка для русскоговорящих</b>: «над диваном», «под столом», «перед домом», «между окнами» — у нас творительный при обоих значениях,
    а в немецком решает вопрос: <i>Ich hänge das Bild über <b>das</b> Sofa</i> (куда) / <i>Das Bild hängt über <b>dem</b> Sofa</i> (где).</p>
  <p><b>an или auf?</b> auf — на горизонтальной поверхности сверху (на столе, на полу); an — на вертикальной, у края, вплотную (на стене, у окна, на потолке).</p>
  <p>Во временном значении an, in, vor — всегда Dativ: <i>am Montag, im Mai, vor einem Jahr</i> (год назад).</p>
</div>

<h3 class="sub">3. Глаголы положения: действие ↔ состояние</h3>
<p>Русские «ставить/стоять, класть/лежать» — те же пары. Но немецкий различает их строже: вертикально → stehen, горизонтально → liegen.
  Книги на полке <i>stehen</i>, на столе — <i>liegen</i>; тарелка на столе <i>steht</i>, а нож <i>liegt</i>.</p>
<table class="rule small">
  <thead><tr><th>действие (куда? + Akk) — слабые</th><th>состояние (где? + Dat) — сильные</th></tr></thead>
  <tbody>
    <tr><td><b>stellen</b> — stellte — hat gestellt</td><td><b>stehen</b> — stand — hat gestanden</td></tr>
    <tr><td><b>legen</b> — legte — hat gelegt</td><td><b>liegen</b> — lag — hat gelegen</td></tr>
    <tr><td><b>(sich) setzen</b> — setzte — hat gesetzt</td><td><b>sitzen</b> — saß — hat gesessen</td></tr>
    <tr><td><b>hängen</b> — hängte — hat gehängt</td><td><b>hängen</b> — hing — hat gehangen</td></tr>
    <tr><td><b>stecken</b> — steckte — hat gesteckt</td><td><b>stecken</b> — steckte (stak) — hat gesteckt</td></tr>
  </tbody>
</table>
<p class="cmp">В Австрии и на юге Германии stehen, liegen, sitzen образуют Perfekt с <i>sein</i>: <i>Ich bin gestanden</i>. Норма — с haben.</p>

<h3 class="sub">4. Отделяемые и неотделяемые приставки</h3>
<table class="rule small">
  <thead><tr><th></th><th>неотделяемые</th><th>отделяемые</th></tr></thead>
  <tbody>
    <tr><th>какие</th><td><b>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</b></td><td>an, auf, aus, bei, ein, mit, nach, vor, weg, zu, zurück, fern, her-, hin-… (обычно сами по себе — слова)</td></tr>
    <tr><th>ударение</th><td>на корне: ver<u>ste</u>hen</td><td>на приставке: <u>auf</u>räumen</td></tr>
    <tr><th>Präsens</th><td>Ich verstehe dich.</td><td>Ich räume das Zimmer <b>auf</b>.</td></tr>
    <tr><th>Partizip II</th><td>verstanden (без ge-)</td><td>auf<b>ge</b>räumt (ge- внутри)</td></tr>
    <tr><th>zu + Inf</th><td>zu verstehen</td><td>auf<b>zu</b>räumen</td></tr>
  </tbody>
</table>
<p><b>Рамка (Satzklammer)</b>: спрягаемая часть на 2-м месте, приставка — в самом конце, всё остальное между ними:
  <i>Wir <b>ziehen</b> nächsten Monat mit unserer Katze nach München <b>um</b>.</i> С модальным глаголом или в придаточном приставка снова
  «прилипает»: <i>Wir müssen bald <b>umziehen</b>. …, weil wir bald <b>umziehen</b>.</i></p>
<div class="tip">
  <p><b>Двойственные приставки</b> über-, unter-, durch-, um-, wieder-: ударная → отделяемая и обычно буквальное значение,
    безударная → неотделяемая и переносное:
    <i>Der Fährmann <b>setzt</b> uns <b>über</b></i> (перевозит на другой берег) / <i>Ich über<u>set</u>ze den Text</i> (перевожу);
    <i>Wir <b>ziehen</b> <b>um</b></i> (переезжаем) / <i>Die Polizei um<u>stellt</u> das Haus</i> (окружает). Подробно — в уроке 21.</p>
</div>

<div class="examples">
  <p class="ex"><span class="de">Wohin stellen wir das Sofa? — An die Wand gegenüber dem Fenster.</span> <span class="ru">— Куда поставим диван? — К стене напротив окна.</span></p>
  <p class="ex"><span class="de">Das Bett passt nur zwischen die Tür und das Fenster.</span> <span class="ru">— Кровать помещается только между дверью и окном.</span></p>
  <p class="ex"><span class="de">Am Samstag ziehen wir ein.</span> <span class="ru">— В субботу мы въезжаем.</span></p>
</div>
  
`,

  words: [
    { group: 'Квартира и комнаты', items: [
      ['die Wohnung, die Wohnungen', 'квартира', 'Die Wohnung liegt im dritten Stock.', 'Квартира на третьем этаже.'],
      ['das Zimmer, die Zimmer', 'комната', 'Die Wohnung hat drei Zimmer.', 'В квартире три комнаты.'],
      ['das Wohnzimmer', 'гостиная', 'Wir sitzen abends im Wohnzimmer.', 'Вечером мы сидим в гостиной.'],
      ['das Schlafzimmer', 'спальня', 'Das Schlafzimmer ist ruhig.', 'Спальня тихая.'],
      ['die Küche, die Küchen', 'кухня', 'Die Küche ist klein, aber hell.', 'Кухня маленькая, но светлая.'],
      ['das Bad, die Bäder', 'ванная', 'Das Bad hat kein Fenster.', 'В ванной нет окна.'],
      ['der Flur, die Flure', 'прихожая, коридор', 'Die Schuhe stehen im Flur.', 'Обувь стоит в прихожей.'],
      ['der Balkon, die Balkone', 'балкон', 'Wir frühstücken auf dem Balkon.', 'Мы завтракаем на балконе.'],
      ['der Stock / das Stockwerk', 'этаж', 'Ich wohne im zweiten Stock.', 'Я живу на втором этаже (= 3-м по-русски!).'],
      ['die Wand, die Wände', 'стена', 'An der Wand hängt ein Bild.', 'На стене висит картина.'],
      ['die Decke, die Decken', 'потолок; одеяло', 'Die Lampe hängt an der Decke.', 'Лампа висит на потолке.'],
      ['der Boden, die Böden', 'пол', 'Der Teppich liegt auf dem Boden.', 'Ковёр лежит на полу.'],
      ['die Ecke, die Ecken', 'угол', 'In der Ecke steht ein Sessel.', 'В углу стоит кресло.'],
      ['die Miete, die Mieten', 'квартплата, аренда', 'Die Miete beträgt 900 Euro warm.', 'Аренда — 900 евро с коммунальными.'],
      ['die Nebenkosten (Pl.)', 'коммунальные платежи', 'Die Nebenkosten sind hoch.', 'Коммунальные высокие.'],
      ['der Vermieter, die Vermieter', 'арендодатель, хозяин', 'Der Vermieter wohnt im Erdgeschoss.', 'Хозяин живёт на первом этаже.'],
      ['der Nachbar, die Nachbarn', 'сосед (n-склонение)', 'Kennst du den Nachbarn?', 'Ты знаешь соседа?'],
    ]},
    { group: 'Мебель и вещи', items: [
      ['die Möbel (Pl.)', 'мебель (только мн. ч.!)', 'Die Möbel sind neu.', 'Мебель новая.'],
      ['der Schrank, die Schränke', 'шкаф', 'Die Jacke hängt im Schrank.', 'Куртка висит в шкафу.'],
      ['das Regal, die Regale', 'стеллаж, полка', 'Die Bücher stehen im Regal.', 'Книги стоят на полке.'],
      ['das Bett, die Betten', 'кровать', 'Das Bett steht am Fenster.', 'Кровать стоит у окна.'],
      ['der Sessel, die Sessel', 'кресло', 'Setz dich in den Sessel!', 'Садись в кресло!'],
      ['das Sofa, die Sofas', 'диван', 'Die Katze schläft auf dem Sofa.', 'Кошка спит на диване.'],
      ['der Teppich, die Teppiche', 'ковёр', 'Der Teppich passt zum Sofa.', 'Ковёр подходит к дивану.'],
      ['der Spiegel, die Spiegel', 'зеркало', 'Der Spiegel hängt im Flur.', 'Зеркало висит в прихожей.'],
      ['der Vorhang, die Vorhänge', 'штора', 'Mach bitte den Vorhang zu!', 'Задёрни, пожалуйста, штору!'],
      ['der Kühlschrank, die Kühlschränke', 'холодильник', 'Die Milch steht im Kühlschrank.', 'Молоко стоит в холодильнике.'],
      ['die Steckdose, die Steckdosen', 'розетка', 'Hinter dem Sofa ist eine Steckdose.', 'За диваном есть розетка.'],
      ['der Schlüssel, die Schlüssel', 'ключ', 'Wo liegen meine Schlüssel?', 'Где мои ключи?'],
    ]},
    { group: 'Глаголы', items: [
      ['stellen → stehen', 'ставить → стоять (вертикально)', 'Ich stelle die Vase auf den Tisch. Jetzt steht sie dort.', 'Я ставлю вазу на стол. Теперь она там стоит.'],
      ['legen → liegen', 'класть → лежать', 'Ich lege das Handy aufs Bett. Es liegt auf dem Bett.', 'Я кладу телефон на кровать. Он лежит на кровати.'],
      ['(sich) setzen → sitzen', 'сажать (садиться) → сидеть', 'Setz dich! Wir sitzen schon.', 'Садись! Мы уже сидим.'],
      ['hängen (hängte) → hängen (hing)', 'вешать → висеть', 'Ich hänge das Bild an die Wand.', 'Я вешаю картину на стену.'],
      ['stecken', 'засовывать; торчать, находиться', 'Der Schlüssel steckt in der Tür.', 'Ключ торчит в двери.'],
      ['einziehen (ist eingezogen)', 'въезжать', 'Wir ziehen am Samstag ein.', 'Мы въезжаем в субботу.'],
      ['umziehen (ist umgezogen)', 'переезжать', 'Er zieht nach Hamburg um.', 'Он переезжает в Гамбург.'],
      ['aufräumen', 'убирать, наводить порядок', 'Räum bitte dein Zimmer auf!', 'Убери, пожалуйста, свою комнату!'],
      ['einrichten', 'обставлять (квартиру)', 'Wie richtest du die Küche ein?', 'Как ты обставишь кухню?'],
      ['mieten ↔ vermieten', 'снимать ↔ сдавать', 'Wir mieten eine Wohnung in der Altstadt.', 'Мы снимаем квартиру в старом городе.'],
      ['besichtigen', 'осматривать (квартиру, город)', 'Wann können wir die Wohnung besichtigen?', 'Когда можно посмотреть квартиру?'],
      ['anrufen', 'звонить (кому-то: + A!)', 'Ich rufe den Vermieter an.', 'Я звоню хозяину.'],
      ['putzen', 'чистить, мыть', 'Am Samstag putzen wir die Fenster.', 'В субботу мы моем окна.'],
    ]},
    { group: 'Какая квартира?', items: [
      ['hell ↔ dunkel', 'светлый ↔ тёмный', 'Das Wohnzimmer ist schön hell.', 'Гостиная очень светлая.'],
      ['gemütlich', 'уютный', 'Die Küche ist klein, aber gemütlich.', 'Кухня маленькая, но уютная.'],
      ['geräumig ↔ eng', 'просторный ↔ тесный', 'Der Flur ist ziemlich eng.', 'Прихожая довольно тесная.'],
      ['ruhig ↔ laut', 'тихий ↔ шумный', 'Die Straße ist sehr laut.', 'Улица очень шумная.'],
      ['günstig ↔ teuer', 'недорогой, выгодный ↔ дорогой', 'Die Miete ist günstig.', 'Аренда недорогая.'],
      ['möbliert', 'меблированный', 'Ich suche ein möbliertes Zimmer.', 'Я ищу меблированную комнату.'],
    ]},
  ],

  text: {
    title: 'Endlich eine eigene Wohnung',
    paras: [
      ['Lena ist 29 und zieht nächste Woche nach Leipzig um. Drei Monate hat sie gesucht, jetzt hat sie endlich eine Wohnung: zwei Zimmer, Küche, Bad, Balkon, im vierten Stock ohne Aufzug.',
        'Лене 29, на следующей неделе она переезжает в Лейпциг. Три месяца она искала, теперь у неё наконец есть квартира: две комнаты, кухня, ванная, балкон, на пятом этаже без лифта.'],
      ['Heute besichtigt sie die Wohnung noch einmal mit ihrem Bruder Paul. Paul hat ein Maßband in der Hand und einen Plan im Kopf. „Wohin stellen wir das Sofa?“ – „An die Wand gegenüber dem Fenster. Dann sehe ich abends die Bäume.“',
        'Сегодня она ещё раз осматривает квартиру с братом Паулем. У Пауля в руке рулетка, а в голове план. «Куда поставим диван?» — «К стене напротив окна. Тогда вечером я буду видеть деревья».'],
      ['Im Schlafzimmer ist es schwieriger. Das Bett passt nur zwischen die Tür und das Fenster. „Und der Schrank?“, fragt Paul. „Der Schrank kommt in den Flur. Der Flur ist breit genug.“',
        'В спальне сложнее. Кровать помещается только между дверью и окном. «А шкаф?» — спрашивает Пауль. «Шкаф пойдёт в прихожую. Прихожая достаточно широкая».'],
      ['Die Küche ist klein, aber hell. Ein Herd und eine Spüle sind schon da, einen Kühlschrank kauft Lena gebraucht. Über den Tisch will sie eine alte Lampe hängen – ein Geschenk von ihrer Oma.',
        'Кухня маленькая, но светлая. Плита и мойка уже есть, холодильник Лена купит б/у. Над столом она хочет повесить старую лампу — подарок бабушки.'],
      ['Die Miete beträgt 750 Euro warm. Das ist für Leipzig nicht billig, aber die Lage ist super: Die Straßenbahn hält direkt vor dem Haus, und bis zum Park sind es nur fünf Minuten.',
        'Аренда — 750 евро с коммунальными. Для Лейпцига это недёшево, но расположение отличное: трамвай останавливается прямо перед домом, а до парка всего пять минут.'],
      ['Am Samstag ziehen sie ein. Paul trägt die Kisten in den vierten Stock und stöhnt: „Nächstes Mal suchst du eine Wohnung im Erdgeschoss!“ Lena lacht und stellt zwei Gläser auf den Balkon: „Jetzt sitzen wir hier und trinken auf die neue Wohnung.“',
        'В субботу они въезжают. Пауль таскает коробки на пятый этаж и стонет: «В следующий раз ищи квартиру на первом этаже!» Лена смеётся и ставит два бокала на балкон: «А теперь сидим тут и пьём за новую квартиру».'],
    ],
    notes: [
      ['im vierten Stock', 'на пятом этаже: немецкий счёт начинается с Erdgeschoss (первый этаж), 1. Stock = наш второй'],
      ['750 Euro warm / kalt', 'warm — вместе с отоплением и коммунальными, kalt — без них'],
      ['Der Schrank kommt in den Flur', 'kommen + wohin = «пойдёт, будет стоять» — разговорное «место для вещи»'],
      ['gebraucht', 'подержанный, б/у'],
      ['auf etwas trinken', 'пить за что-то (Auf die neue Wohnung!)'],
    ],
  },

  dialogues: [
    { title: 'Просмотр квартиры', lines: [
      ['Herr Krüger', 'Guten Tag! Sie sind Frau Wolf? Kommen Sie herein.', 'Добрый день! Вы фрау Вольф? Проходите.'],
      ['Lena', 'Guten Tag! Danke. Oh, der Flur ist aber groß!', 'Добрый день! Спасибо. О, какая большая прихожая!'],
      ['Herr Krüger', 'Ja, hier passt auch ein Schrank hinein. Links ist das Bad, rechts die Küche.', 'Да, сюда и шкаф поместится. Слева ванная, справа кухня.'],
      ['Lena', 'Ist die Küche möbliert?', 'Кухня меблирована?'],
      ['Herr Krüger', 'Herd und Spüle sind da, einen Kühlschrank brauchen Sie selbst.', 'Плита и мойка есть, холодильник нужен свой.'],
      ['Lena', 'Und wie hoch sind die Nebenkosten?', 'А какие коммунальные платежи?'],
      ['Herr Krüger', 'Ungefähr 150 Euro. Die Miete beträgt also 750 warm.', 'Около 150 евро. То есть аренда — 750 с коммунальными.'],
      ['Lena', 'Darf man Haustiere halten? Ich habe eine Katze.', 'Можно держать животных? У меня кошка.'],
      ['Herr Krüger', 'Eine Katze ist kein Problem. Hunde leider nicht.', 'Кошка — не проблема. Собаки, к сожалению, нет.'],
      ['Lena', 'Die Wohnung gefällt mir sehr. Wann kann ich einziehen?', 'Квартира мне очень нравится. Когда можно въехать?'],
      ['Herr Krüger', 'Ab dem ersten März. Ich schicke Ihnen den Mietvertrag per E-Mail.', 'С первого марта. Я пришлю вам договор аренды по почте.'],
    ]},
  ],

  sets: [
    { id: 'wo', type: 'choice', title: 'Wo? (Dativ) или Wohin? (Akkusativ)',
      help: 'Движение, направление (<b>куда?</b>) → Akkusativ. Местоположение (<b>где?</b>) → Dativ. Ровно как в русском: «в комнату» / «в комнате».',
      items: [
        { q: 'Ich lege das Buch auf ___ Tisch.', opts: ['den', 'dem', 'der'], a: 'den' },
        { q: 'Das Buch liegt auf ___ Tisch.', opts: ['den', 'dem', 'der'], a: 'dem' },
        { q: 'Wir gehen in ___ Küche.', opts: ['die', 'der', 'den'], a: 'die' },
        { q: 'Wir frühstücken in ___ Küche.', opts: ['die', 'der', 'dem'], a: 'der' },
        { q: 'Er stellt die Lampe neben ___ Bett.', opts: ['das', 'dem', 'den'], a: 'das' },
        { q: 'Die Lampe steht neben ___ Bett.', opts: ['das', 'dem', 'der'], a: 'dem' },
        { q: 'Das Bild hängt zwischen ___ Fenstern.', opts: ['die', 'den', 'der'], a: 'den', note: 'Dativ мн. ч.: den + -n у существительного: den Fenster<b>n</b>.' },
        { q: 'Häng das Bild über ___ Sofa!', opts: ['das', 'dem', 'den'], a: 'das', note: 'Русское «над диваном» — творительный, но в немецком важно направление: вешаю куда? → Akkusativ.' },
        { q: 'Die Katze springt auf ___ Schrank.', opts: ['den', 'dem', 'der'], a: 'den' },
        { q: 'Der Schlüssel steckt in ___ Tür.', opts: ['die', 'der', 'den'], a: 'der' },
        { q: 'Ich fahre heute in ___ Stadt.', opts: ['die', 'der', 'dem'], a: 'die' },
        { q: 'Wir warten vor ___ Haus.', opts: ['das', 'dem', 'den'], a: 'dem' },
      ] },
    { id: 'verb', type: 'choice', title: 'stellen / stehen, legen / liegen, setzen / sitzen, hängen',
      help: 'Слабые <b>stellen, legen, setzen, hängen (hängte)</b> — действие, + Akkusativ (wohin?). Сильные <b>stehen, liegen, sitzen, hängen (hing)</b> — состояние, + Dativ (wo?).',
      items: [
        { q: 'Die Flasche ___ im Kühlschrank.', opts: ['steht', 'stellt', 'liegt'], a: ['steht', 'liegt'], note: 'Бутылка может и стоять, и лежать — оба варианта верны.' },
        { q: 'Ich ___ die Milch in den Kühlschrank.', opts: ['stehe', 'stelle', 'sitze'], a: 'stelle' },
        { q: 'Dein Handy ___ auf dem Tisch.', opts: ['liegt', 'legt', 'stellt'], a: 'liegt' },
        { q: 'Wohin ___ du den Mantel?', opts: ['hängst', 'hängt', 'liegst'], a: 'hängst' },
        { q: 'Die Kinder ___ schon am Tisch.', opts: ['setzen', 'sitzen', 'stellen'], a: 'sitzen' },
        { q: '___ dich bitte neben mich!', opts: ['Sitz', 'Setz', 'Stell'], a: 'Setz' },
        { q: 'Die Bücher ___ im Regal.', opts: ['stehen', 'stellen', 'legen'], a: 'stehen', note: 'Книги на полке «стоят» (вертикально), а на столе — «лежат».' },
        { q: 'Gestern habe ich das Bild an die Wand ___.', opts: ['gehängt', 'gehangen', 'hängte'], a: 'gehängt' },
        { q: 'Das Bild hat lange im Flur ___.', opts: ['gehängt', 'gehangen', 'gehangt'], a: 'gehangen' },
        { q: 'Wo ___ meine Brille? Ich finde sie nicht.', opts: ['liegt', 'legt', 'sitzt'], a: 'liegt' },
      ] },
    { id: 'prep', type: 'choice', title: 'Предлоги с Akkusativ и Dativ',
      help: 'Только Akk: <b>durch, für, gegen, ohne, um, bis</b>. Только Dat: <b>aus, bei, mit, nach, seit, von, zu</b> (+ gegenüber, außer, ab).',
      items: [
        { q: 'Wir gehen ___ den Park.', opts: ['durch', 'mit', 'aus'], a: 'durch' },
        { q: 'Er wohnt noch ___ seinen Eltern.', opts: ['bei', 'für', 'nach'], a: 'bei' },
        { q: 'Ich fahre ___ der U-Bahn zur Arbeit.', opts: ['mit', 'durch', 'von'], a: 'mit' },
        { q: '___ einem Jahr wohne ich in Leipzig.', opts: ['Seit', 'Für', 'Vor'], a: 'Seit', note: 'seit = «уже … (и сейчас)», глагол в Präsens. vor einem Jahr = «год назад».' },
        { q: 'Das Geschenk ist ___ meine Oma.', opts: ['für', 'zu', 'bei'], a: 'für' },
        { q: 'Nimm den Schlüssel ___ der Tasche!', opts: ['aus', 'von', 'bei'], a: 'aus' },
        { q: 'Ich gehe morgen ___ Arzt.', opts: ['zum', 'beim', 'nach'], a: 'zum' },
        { q: 'Wir fahren am Wochenende ___ Dresden.', opts: ['nach', 'zu', 'in'], a: 'nach' },
        { q: 'Ich trinke Tee ___ Zucker.', opts: ['ohne', 'außer', 'mit dem'], a: 'ohne' },
        { q: 'Die Haltestelle ist ___ dem Rathaus.', opts: ['gegenüber', 'durch', 'um'], a: 'gegenüber' },
      ] },
    { id: 'short', type: 'choice', title: 'Слияние предлога и артикля',
      items: [
        { q: 'Gehen wir heute ___ Kino?', hint: 'in das', opts: ['ins', 'im', 'ans'], a: 'ins' },
        { q: 'Ich bin gerade ___ Supermarkt.', hint: 'in dem', opts: ['im', 'ins', 'am'], a: 'im' },
        { q: 'Er ist ___ Arzt.', hint: 'bei dem', opts: ['beim', 'zum', 'vom'], a: 'beim' },
        { q: 'Ich fahre ___ Bahnhof.', hint: 'zu dem', opts: ['zum', 'zur', 'beim'], a: 'zum' },
        { q: 'Sie geht ___ Post.', hint: 'zu der', opts: ['zur', 'zum', 'zu'], a: 'zur' },
        { q: '___ Wochenende besichtigen wir die Wohnung.', hint: 'an dem', opts: ['Am', 'Im', 'Ans'], a: 'Am' },
        { q: 'Er kommt gerade ___ Zahnarzt.', hint: 'von dem', opts: ['vom', 'von', 'zum'], a: 'vom' },
        { q: 'Häng das Bild ___ Fenster!', hint: 'an das', opts: ['ans', 'am', 'ins'], a: 'ans' },
      ] },
    { id: 'pref', type: 'choice', title: 'Отделяемая или неотделяемая приставка?',
      help: 'Неотделяемые <b>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</b> — безударные, без ge- в Partizip II. Остальные (an, auf, aus, ein, mit, vor, zu, zurück, um…) — ударные, уходят в конец.',
      items: [
        { q: 'Ich ___ heute die Küche.', hint: 'aufräumen', opts: ['räume … auf', 'aufräume', 'räume auf …'], a: 'räume … auf', say: 'Ich räume heute die Küche auf.' },
        { q: 'Wann ___ ihr in die neue Wohnung?', hint: 'einziehen', opts: ['zieht … ein', 'einzieht', 'ziehen ein'], a: 'zieht … ein', say: 'Wann zieht ihr in die neue Wohnung ein?' },
        { q: 'Wir ___ die Wohnung morgen.', hint: 'besichtigen', opts: ['besichtigen', 'sichtigen … be', 'be sichtigen'], a: 'besichtigen' },
        { q: 'Er hat den Vermieter ___.', hint: 'anrufen', opts: ['angerufen', 'geanrufen', 'anrufen'], a: 'angerufen' },
        { q: 'Ich habe das nicht ___.', hint: 'verstehen', opts: ['verstanden', 'geverstanden', 'verstehen'], a: 'verstanden' },
        { q: 'Sie hat die Wohnung schön ___.', hint: 'einrichten', opts: ['eingerichtet', 'geeinrichtet', 'einrichtet'], a: 'eingerichtet' },
        { q: 'Die Miete ___ 750 Euro.', hint: 'betragen', opts: ['beträgt', 'trägt … be', 'betragt'], a: 'beträgt' },
        { q: 'Wir ___ am Samstag.', hint: 'umziehen', opts: ['ziehen … um', 'umziehen …', 'ziehen … ein'], a: 'ziehen … um', say: 'Wir ziehen am Samstag um.' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок слов: рамка с приставкой',
      help: 'Спрягаемая часть — на 2-м месте, приставка — в самом конце. Между ними всё остальное: «рамка» (Satzklammer).',
      items: [
        { words: ['Ich', 'räume', 'heute', 'die Küche', 'auf'], a: ['Ich räume heute die Küche auf', 'Heute räume ich die Küche auf'] },
        { words: ['Wann', 'ziehst', 'du', 'in die Wohnung', 'ein'], a: 'Wann ziehst du in die Wohnung ein' },
        { words: ['Morgen', 'rufe', 'ich', 'den Vermieter', 'an'], a: 'Morgen rufe ich den Vermieter an' },
        { words: ['Im Mai', 'ziehen', 'wir', 'nach München', 'um'], a: 'Im Mai ziehen wir nach München um' },
        { words: ['Mach', 'bitte', 'das Fenster', 'zu'], a: 'Mach bitte das Fenster zu' },
        { words: ['Über das Sofa', 'hängen', 'wir', 'ein Bild'], a: 'Über das Sofa hängen wir ein Bild' },
      ] },
  ],

  sentences: [
    ['Повесь картину над диваном!', 'Häng das Bild über das Sofa!'],
    ['Картина висит над диваном.', 'Das Bild hängt über dem Sofa.'],
    ['Поставь вазу на стол!', 'Stell die Vase auf den Tisch!'],
    ['Ваза стоит на столе.', 'Die Vase steht auf dem Tisch.'],
    ['Где мои ключи? — Они лежат на столе.', 'Wo sind meine Schlüssel? Sie liegen auf dem Tisch.'],
    ['Садись на диван!', 'Setz dich aufs Sofa!'],
    ['Кошка сидит под столом.', 'Die Katze sitzt unter dem Tisch.'],
    ['Повесь куртку в шкаф!', 'Häng die Jacke in den Schrank!'],
    ['Куртка висит в шкафу.', 'Die Jacke hängt im Schrank.'],
    ['Между окном и дверью стоит шкаф.', 'Zwischen dem Fenster und der Tür steht ein Schrank.'],
    ['В следующем месяце мы переезжаем в Мюнхен.', 'Nächsten Monat ziehen wir nach München um.'],
    ['Когда ты въезжаешь в новую квартиру?', 'Wann ziehst du in die neue Wohnung ein?'],
    ['Квартира мне очень нравится.', 'Die Wohnung gefällt mir sehr.'],
    ['Чей это велосипед?', 'Wem gehört das Fahrrad?'],
    ['Квартира находится на третьем этаже (по-нашему).', 'Die Wohnung liegt im zweiten Stock.'],
    ['По субботам я убираю квартиру.', 'Samstags räume ich die Wohnung auf.'],
    ['Он звонит хозяину квартиры.', 'Er ruft den Vermieter an.'],
    ['Я делю квартиру с двумя студентами.', 'Ich teile die Wohnung mit zwei Studenten.'],
    ['Ковёр подходит к дивану.', 'Der Teppich passt zum Sofa.'],
    ['Я постепенно привыкаю к новому городу.', 'Ich gewöhne mich langsam an die neue Stadt.'],
    ['Я живу у родителей уже два года.', 'Ich wohne seit zwei Jahren bei meinen Eltern.'],
    ['Трамвай останавливается прямо перед домом.', 'Die Straßenbahn hält direkt vor dem Haus.'],
    ['Мы приглашаем вас на новоселье.', 'Wir laden euch zur Einweihungsparty ein.'],
    ['Кто позаботится о кошке, когда мы в отпуске?', 'Wer kümmert sich um die Katze, wenn wir im Urlaub sind?'],
  ],
});
