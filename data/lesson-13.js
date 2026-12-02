/* Урок 13 · по книге: урок XIV (Mein Urlaub). Words: [german, russian, example, example translation]. */
COURSE.lesson({
  id: 'L13',
  num: 13,
  title: 'Условные предложения, Infinitiv II, scheinen zu',
  intro: 'wenn / falls / es sei denn, бессоюзные условия, инфинитив прошедшего времени и конструкции «кажется», «должно быть», «утверждает, что…». Словообразование -lich, -lang. Тема: отпуск.',

  grammar: `
<h3 class="sub">1. Придаточное предложение: напоминание</h3>
<p>В придаточном спрягаемый глагол уходит <b>в конец</b>. Если придаточное стоит первым, оно занимает целую «первую позицию» —
  и главное предложение начинается сразу с глагола:</p>
<table class="rule small">
  <thead><tr><th>придаточное (поз. 1)</th><th>глагол (поз. 2)</th><th>остальное</th></tr></thead>
  <tbody>
    <tr><td>Wenn das Wetter gut <b>ist</b>,</td><td><b>fahren</b></td><td>wir ans Meer.</td></tr>
    <tr><td>Falls der Flug <b>ausfällt</b>,</td><td><b>nehmen</b></td><td>wir den Zug.</td></tr>
  </tbody>
</table>
<p class="cmp">Типичная ошибка из английского: <i>Wenn es regnet, <s>wir bleiben</s></i> → <i>Wenn es regnet, <b>bleiben wir</b></i>.
  Отделяемая приставка в придаточном пишется слитно: <i>…, wenn der Flug ausfällt</i>.</p>

<h3 class="sub">2. Условные союзы</h3>
<table class="rule small">
  <thead><tr><th>союз</th><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>wenn</th><td>если; когда (будущее, повторяющееся)</td><td>Wenn du willst, buche ich das Hotel.</td></tr>
    <tr><th>falls</th><td>если вдруг, в случае если</td><td>Nimm einen Schirm mit, falls es regnet.</td></tr>
    <tr><th>sofern</th><td>при условии, что; если только (книжн.)</td><td>Sofern nichts dazwischenkommt, sind wir um acht da.</td></tr>
    <tr><th>es sei denn</th><td>разве что, если только не (обычный порядок слов!)</td><td>Wir gehen wandern, es sei denn, es regnet.</td></tr>
    <tr><th>im Fall, dass</th><td>в случае, если</td><td>Im Fall, dass Sie verhindert sind, rufen Sie uns an.</td></tr>
  </tbody>
</table>
<div class="tip warn">
  <p><b>wenn ≠ ob ≠ als</b> — три русских «если/ли/когда» и три английских <i>if/whether/when</i> не совпадают:</p>
  <p><b>ob</b> — косвенный вопрос «ли»: <i>Ich weiß nicht, <b>ob</b> er kommt</i> (англ. <i>if/whether</i> — здесь <u>нельзя</u> wenn!).</p>
  <p><b>als</b> — «когда» об одном событии в прошлом: <i><b>Als</b> ich in Rom war, …</i>. <b>wenn</b> — о повторяющемся в прошлом
    (<i>Immer wenn…</i>) или о настоящем/будущем.</p>
</div>

<h3 class="sub">3. Бессоюзные условные предложения</h3>
<p>Союз можно опустить — тогда спрягаемый глагол встаёт на <b>первое</b> место, как в общем вопросе. Главное часто открывается словами <b>dann</b> или <b>so</b>:</p>
<div class="examples">
  <p class="ex"><span class="de">Brauchst du Hilfe, (dann) ruf mich an.</span> <span class="ru">— Понадобится помощь — звони.</span></p>
  <p class="ex"><span class="de">Ist das Hotel zu teuer, suchen wir eine Pension.</span> <span class="ru">— Если гостиница слишком дорогая, поищем пансион.</span></p>
</div>
<p class="cmp">Английский знает это только в книжном <i>Should you need help…, Had I known…</i>; в немецком — обычная разговорная конструкция.</p>

<h3 class="sub">4. Реальное и нереальное условие (анонс урока 18)</h3>
<table class="rule small">
  <thead><tr><th></th><th>форма</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>реальное</th><td>Präsens / Präsens (Futur)</td><td>Wenn ich Zeit habe, fahre ich nach Japan.</td></tr>
    <tr><th>нереальное, сейчас</th><td>Konjunktiv II: hätte, wäre, würde + Inf</td><td>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich nach Japan <b>fahren</b>.</td></tr>
    <tr><th>нереальное, в прошлом</th><td>hätte/wäre + Partizip II</td><td>Wenn ich Zeit <b>gehabt hätte</b>, <b>wäre</b> ich <b>gefahren</b>.</td></tr>
  </tbody>
</table>

<h3 class="sub">5. Infinitiv II</h3>
<p>«Инфинитив прошедшего времени» = Partizip II + <b>haben</b> или <b>sein</b> (тот же, что в Perfekt):
  <i>gemacht haben, gesehen haben, gefahren sein, gewesen sein</i>. С частицей zu — перед вспомогательным: <i>gemacht <b>zu</b> haben</i>.
  Аналог английского <i>to have done</i>.</p>
<table class="rule small">
  <thead><tr><th>где встречается</th><th>пример</th><th>перевод</th></tr></thead>
  <tbody>
    <tr><td>модальный глагол в значении предположения (без zu)</td><td>Er <b>muss</b> den Zug <b>verpasst haben</b>.</td><td>Он, должно быть, опоздал на поезд.</td></tr>
    <tr><td></td><td>Sie <b>dürfte</b> schon <b>angekommen sein</b>.</td><td>Она, вероятно, уже приехала.</td></tr>
    <tr><td>scheinen + zu</td><td>Du scheinst dich gut <b>erholt zu haben</b>.</td><td>Ты, похоже, хорошо отдохнул.</td></tr>
    <tr><td>behaupten, glauben, sich freuen… + zu</td><td>Er behauptet, dort <b>gewesen zu sein</b>.</td><td>Он утверждает, что был там.</td></tr>
    <tr><td>Futur II (предположение)</td><td>Er <b>wird</b> es <b>vergessen haben</b>.</td><td>Он, наверное, забыл.</td></tr>
  </tbody>
</table>
<div class="tip">
  <p><b>Infinitiv I vs II</b>: I — одновременно или позже, II — раньше главного действия.
    <i>Er scheint krank <b>zu sein</b></i> (сейчас болен) / <i>Er scheint krank <b>gewesen zu sein</b></i> (был болен).</p>
</div>

<h3 class="sub">6. scheinen + zu, glauben + zu</h3>
<p><b>scheinen + zu + Inf</b> = «кажется, по-видимому». Подлежащее — тот, о ком судят, глагол согласуется с ним (русское «кажется» безлично!):</p>
<div class="examples">
  <p class="ex"><span class="de">Du scheinst müde zu sein.</span> <span class="ru">— Ты, кажется, устал. (= Es scheint, dass du müde bist.)</span></p>
  <p class="ex"><span class="de">Die Fluggesellschaft schien das nicht zu bedauern.</span> <span class="ru">— Авиакомпания, судя по всему, не сожалела об этом.</span></p>
</div>
<p><b>glauben, hoffen, behaupten, sich freuen + zu</b> — только когда подлежащее одно и то же: <i>Ich glaube, dich zu kennen</i> (я думаю, что я тебя знаю).
  Если разное — придаточное с dass: <i>Ich glaube, dass <u>er</u> mich kennt</i>.</p>

<h3 class="sub">7. Придаточные-сказуемые (Prädikativsätze)</h3>
<p>Придаточное может быть именной частью сказуемого: <i>Das Problem <b>ist</b>, <b>dass</b> alles ausgebucht ist.</i> ·
  <i>Er ist nicht, <b>was</b> er zu sein scheint.</i> · <i>Die Frage <b>bleibt</b>, <b>ob</b> sich die Reise lohnt.</i></p>

<h3 class="sub">8. Словообразование: -lich, -lang</h3>
<p><b>-lich</b> образует прилагательные от существительных (часто с умлаутом): Freund → freundlich, Arzt → ärztlich, Sommer → sommerlich;
  от единиц времени — «повторяющийся»: Tag → täglich, Woche → wöchentlich, Stunde → stündlich.
  <b>-lang</b> — «на протяжении»: Jahr → jahrelang, Tag → tagelang, Stunde → stundenlang.
  <i>Der Bus fährt <b>stündlich</b></i> (каждый час) ≠ <i>Wir haben <b>stundenlang</b> gewartet</i> (часами).</p>
  
`,

  words: [
    { group: 'Отпуск и поездки', items: [
      ['der Urlaub, die Urlaube', 'отпуск', 'Wir fahren im August in den Urlaub.', 'В августе мы едем в отпуск.'],
      ['Urlaub machen / im Urlaub sein', 'отдыхать / быть в отпуске', 'Letztes Jahr haben wir in Kroatien Urlaub gemacht.', 'В прошлом году мы отдыхали в Хорватии.'],
      ['die Unterkunft, die Unterkünfte', 'жильё, место проживания', 'Wir suchen noch eine Unterkunft.', 'Мы ещё ищем жильё.'],
      ['die Ferienwohnung, die Ferienwohnungen', 'апартаменты (на отдыхе)', 'Eine Ferienwohnung ist oft günstiger als ein Hotel.', 'Апартаменты часто дешевле гостиницы.'],
      ['die Halbpension / die Vollpension', 'полупансион / полный пансион', 'Wir haben Halbpension gebucht.', 'Мы забронировали полупансион.'],
      ['die Buchung, die Buchungen', 'бронирование', 'Ich habe die Buchung storniert.', 'Я отменил бронирование.'],
      ['buchen ↔ stornieren', 'бронировать ↔ отменять бронь', 'Wenn du willst, buche ich das Hotel.', 'Если хочешь, я забронирую гостиницу.'],
      ['die Hochsaison ↔ die Nebensaison', 'высокий ↔ низкий сезон', 'In der Nebensaison ist alles billiger.', 'В низкий сезон всё дешевле.'],
      ['das Meer / an der See', 'море / на море (у моря)', 'Wir verbringen zwei Wochen an der See.', 'Мы проводим две недели на море.'],
      ['das Gebirge / in den Bergen', 'горы (горная местность) / в горах', 'Im Gebirge ist das Wetter unberechenbar.', 'В горах погода непредсказуема.'],
      ['der Strand, die Strände', 'пляж', 'Die Strände sind im Juli überfüllt.', 'В июле пляжи переполнены.'],
      ['die Sehenswürdigkeit, die Sehenswürdigkeiten', 'достопримечательность', 'Die Stadt hat viele Sehenswürdigkeiten.', 'В городе много достопримечательностей.'],
      ['der Ausflug, die Ausflüge', 'экскурсия, вылазка', 'Morgen machen wir einen Ausflug in die Berge.', 'Завтра мы едем на вылазку в горы.'],
      ['die Aussicht, die Aussichten', 'вид; перспектива', 'Vom Balkon hat man eine tolle Aussicht.', 'С балкона открывается отличный вид.'],
      ['die Gegend, die Gegenden', 'местность, край, район', 'Die Gegend ist bekannt für ihren Wein.', 'Этот край славится своим вином.'],
      ['der Aufenthalt, die Aufenthalte', 'пребывание', 'Wir wünschen Ihnen einen angenehmen Aufenthalt!', 'Желаем вам приятного пребывания!'],
      ['die Verspätung, die Verspätungen', 'опоздание, задержка', 'Der Zug hat zwanzig Minuten Verspätung.', 'Поезд опаздывает на двадцать минут.'],
      ['der Reisepass, die Reisepässe', 'загранпаспорт', 'Vergiss den Reisepass nicht!', 'Не забудь паспорт!'],
      ['die Grenze, die Grenzen', 'граница', 'An der Grenze gab es keine Kontrolle.', 'На границе не было контроля.'],
    ]},
    { group: 'Глаголы', items: [
      ['verbringen', 'проводить (время)', 'Wo verbringt ihr den Sommer?', 'Где вы проводите лето?'],
      ['sich erholen', 'отдыхать, восстанавливаться', 'Im Urlaub will ich mich nur erholen.', 'В отпуске я хочу только отдыхать.'],
      ['besichtigen', 'осматривать', 'Wir haben die Altstadt besichtigt.', 'Мы осмотрели старый город.'],
      ['wandern (ist gewandert)', 'ходить в походы', 'Am Wochenende gehen wir wandern.', 'На выходных мы идём в поход.'],
      ['verpassen', 'опаздывать на, пропускать', 'Er hat den Zug verpasst.', 'Он опоздал на поезд.'],
      ['ausfallen (ist ausgefallen)', 'отменяться (о рейсе, занятии)', 'Der Flug ist wegen des Sturms ausgefallen.', 'Рейс отменили из-за шторма.'],
      ['sich lohnen', 'стоить того, окупаться', 'Die Reise hat sich gelohnt.', 'Поездка того стоила.'],
      ['vorhaben', 'планировать, намереваться', 'Was hast du am Wochenende vor?', 'Что ты планируешь на выходные?'],
      ['packen ↔ auspacken', 'собирать ↔ распаковывать (вещи)', 'Ich packe immer am letzten Abend.', 'Я всегда собираюсь в последний вечер.'],
      ['genießen', 'наслаждаться', 'Wir haben die Ruhe genossen.', 'Мы наслаждались тишиной.'],
      ['scheinen + zu', 'казаться (кем-то/каким-то)', 'Er scheint müde zu sein.', 'Он, кажется, устал.'],
      ['behaupten', 'утверждать', 'Er behauptet, alles gewusst zu haben.', 'Он утверждает, что всё знал.'],
    ]},
    { group: 'Прилагательные и наречия', items: [
      ['erholsam', 'дающий отдых, восстанавливающий', 'Der Urlaub war sehr erholsam.', 'Отпуск дал хороший отдых.'],
      ['abwechslungsreich', 'разнообразный', 'Das Programm ist abwechslungsreich.', 'Программа разнообразная.'],
      ['überfüllt', 'переполненный', 'Der Zug war total überfüllt.', 'Поезд был битком набит.'],
      ['preiswert', 'недорогой, выгодный по цене', 'Wir haben ein preiswertes Hotel gefunden.', 'Мы нашли недорогую гостиницу.'],
      ['malerisch', 'живописный', 'Das Dorf liegt malerisch am See.', 'Деревня живописно расположена у озера.'],
      ['spontan', 'спонтанно', 'Wir fahren ganz spontan los.', 'Мы едем совершенно спонтанно.'],
      ['jahrelang · tagelang · stundenlang', 'годами · днями · часами (-lang)', 'Es hat tagelang geregnet.', 'Дождь шёл несколько дней подряд.'],
      ['täglich · wöchentlich · jährlich', 'ежедневно · еженедельно · ежегодно (-lich)', 'Das Museum ist täglich geöffnet.', 'Музей открыт ежедневно.'],
      ['ursprünglich', 'изначально, первоначально', 'Ursprünglich wollten wir nach Spanien fahren.', 'Изначально мы хотели поехать в Испанию.'],
      ['vermutlich', 'вероятно, предположительно', 'Er kommt vermutlich später.', 'Вероятно, он придёт позже.'],
    ]},
  ],

  text: {
    title: 'Ein Urlaub, der anders kam',
    paras: [
      ['Ursprünglich wollten Daniel und Sophie zwei Wochen am Meer verbringen. Sie hatten alles geplant: Wenn sie früh buchen, bekommen sie einen Rabatt; wenn das Wetter schlecht ist, besichtigen sie Museen.',
        'Изначально Даниэль и Софи хотели провести две недели на море. Всё было спланировано: если забронировать рано, будет скидка; если погода будет плохой — будут ходить по музеям.'],
      ['Doch drei Tage vor der Abreise kam eine E-Mail: Der Flug fällt aus. Die Fluggesellschaft schien das nicht besonders zu bedauern – sie bot nur einen Gutschein an.',
        'Но за три дня до отъезда пришло письмо: рейс отменяется. Авиакомпания, судя по всему, не особенно сожалела — она предложила только ваучер.'],
      ['„Falls wir keinen anderen Flug finden, fahren wir mit dem Zug in die Alpen“, schlug Sophie vor. Daniel war skeptisch: „Ich weiß nicht, ob uns das gefällt. Wir sind seit Jahren nicht gewandert.“',
        '«Если не найдём другой рейс, поедем на поезде в Альпы», — предложила Софи. Даниэль сомневался: «Не знаю, понравится ли нам. Мы годами не ходили в походы».'],
      ['Einen anderen Flug gab es nicht – jedenfalls nicht zu einem vernünftigen Preis. Also saßen sie zwei Tage später im Zug nach Garmisch. Der Zug war überfüllt, hatte eine Stunde Verspätung, und Daniel schien seine Entscheidung schon zu bereuen.',
        'Другого рейса не было — во всяком случае, по разумной цене. И вот через два дня они уже сидели в поезде до Гармиша. Поезд был переполнен, опоздал на час, и Даниэль, похоже, уже жалел о своём решении.'],
      ['Aber dann kam die erste Wanderung. Stundenlang gingen sie durch Wälder und über Almen, und am Abend saßen sie auf der Terrasse ihrer kleinen Pension und genossen die Aussicht. „Wenn ich ehrlich bin“, sagte Daniel, „ist das hier besser als jeder Strand.“',
        'Но потом был первый поход. Часами они шли через леса и альпийские луга, а вечером сидели на террасе своего маленького пансиона и наслаждались видом. «Если честно, — сказал Даниэль, — здесь лучше, чем на любом пляже».'],
      ['Nach zwei Wochen fuhren sie erholt nach Hause. Sophies Kollegin fragte: „Du scheinst dich gut erholt zu haben. Wart ihr am Meer?“ – „Nein“, lachte Sophie. „Und nächstes Jahr fahren wir wieder in die Berge – es sei denn, Daniel kauft vorher ein Boot.“',
        'Через две недели они вернулись домой отдохнувшими. Коллега Софи спросила: «Похоже, ты хорошо отдохнула. Вы были на море?» — «Нет, — засмеялась Софи. — И в следующем году снова поедем в горы — разве что Даниэль до этого купит лодку».'],
    ],
    notes: [
      ['Wenn sie früh buchen, bekommen sie …', 'реальное условие: Präsens в обеих частях'],
      ['Die Fluggesellschaft schien das nicht zu bedauern', 'scheinen + zu + Inf = «по-видимому, судя по всему»'],
      ['Ich weiß nicht, ob …', 'ob = «ли» (косвенный вопрос), не путать с wenn/falls (если)'],
      ['Du scheinst dich gut erholt zu haben', 'Infinitiv II (erholt haben) = действие уже произошло'],
      ['es sei denn, …', '«разве что, если только не…» — после него обычный порядок слов'],
      ['die Alm, die Almen', 'альпийский луг, горное пастбище'],
    ],
  },

  dialogues: [
    { title: 'Планируем отпуск', lines: [
      ['Sophie', 'Was hältst du davon, wenn wir dieses Jahr mal etwas anderes machen?', 'Как ты смотришь на то, чтобы в этом году сделать что-то другое?'],
      ['Daniel', 'Kommt darauf an. Woran denkst du?', 'Смотря что. О чём ты думаешь?'],
      ['Sophie', 'An eine Radtour an der Donau. Falls es regnet, nehmen wir einfach den Zug.', 'О велопоездке вдоль Дуная. Если пойдёт дождь, просто сядем на поезд.'],
      ['Daniel', 'Klingt gut, aber wir scheinen beide nicht besonders fit zu sein.', 'Звучит хорошо, но мы оба, похоже, не в лучшей форме.'],
      ['Sophie', 'Wenn wir jetzt anfangen zu trainieren, schaffen wir das bis Juli.', 'Если начнём тренироваться сейчас, к июлю справимся.'],
      ['Daniel', 'Und wo übernachten wir? In der Hochsaison ist alles ausgebucht.', 'А где будем ночевать? В высокий сезон всё забронировано.'],
      ['Sophie', 'Ich habe mich schon erkundigt. Es gibt viele kleine Pensionen, und die sind ziemlich preiswert.', 'Я уже узнавала. Есть много маленьких пансионов, и они довольно недорогие.'],
      ['Daniel', 'Du scheinst das schon lange geplant zu haben!', 'Похоже, ты давно это спланировала!'],
      ['Sophie', 'Erwischt. Also – bist du dabei?', 'Попалась. Ну что — ты со мной?'],
      ['Daniel', 'Na gut. Es sei denn, du willst jeden Tag hundert Kilometer fahren.', 'Ладно. Если только ты не собираешься проезжать по сто километров в день.'],
    ]},
  ],

  sets: [
    { id: 'conj', type: 'choice', opts: ['wenn', 'falls', 'ob', 'als'], title: 'wenn · falls · ob · als',
      help: '<b>wenn</b> — если; когда (повторяющееся, будущее). <b>falls</b> — если вдруг, в случае если. <b>ob</b> — ли (косвенный вопрос; англ. <i>whether</i>). <b>als</b> — когда (однократно в прошлом).',
      items: [
        { q: 'Ich weiß nicht, ___ er mitkommt.', a: 'ob' },
        { q: '___ ich ein Kind war, fuhren wir jeden Sommer ans Meer.', a: 'als' },
        { q: '___ es morgen regnet, bleiben wir im Hotel.', a: ['wenn', 'falls'] },
        { q: 'Frag mal an der Rezeption, ___ das Hotel einen Pool hat.', a: 'ob' },
        { q: 'Jedes Mal, ___ ich nach Wien komme, gehe ich ins Kaffeehaus.', a: 'wenn' },
        { q: 'Nimm einen Schirm mit, ___ es regnet.', a: 'falls', note: '«на случай, если» — только falls.' },
        { q: '___ wir in Rom ankamen, war es schon dunkel.', a: 'als' },
        { q: 'Ruf mich an, ___ du am Bahnhof bist.', a: 'wenn', note: 'Будущее событие, которое точно случится → wenn («когда»).' },
        { q: 'Er fragt, ___ wir noch ein Zimmer frei haben.', a: 'ob' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок слов: придаточное впереди',
      help: 'Придаточное занимает 1-е место → главное начинается с глагола: <i>Wenn …, <b>fahren</b> wir …</i>. В придаточном спрягаемый глагол — в конце.',
      items: [
        { words: ['Wenn das Wetter schlecht ist,', 'bleiben', 'wir', 'zu Hause'], a: 'Wenn das Wetter schlecht ist, bleiben wir zu Hause' },
        { words: ['Falls du', 'den Zug', 'verpasst,', 'ruf', 'mich', 'an'], a: 'Falls du den Zug verpasst, ruf mich an' },
        { words: ['Wenn', 'wir', 'früh', 'buchen,', 'bekommen', 'wir', 'einen Rabatt'], a: 'Wenn wir früh buchen, bekommen wir einen Rabatt' },
        { words: ['Ich', 'weiß', 'nicht,', 'ob', 'das Hotel', 'frei', 'ist'], a: 'Ich weiß nicht, ob das Hotel frei ist' },
        { words: ['Wir', 'fahren', 'morgen', 'los,', 'es sei denn,', 'es', 'regnet'], a: 'Wir fahren morgen los, es sei denn, es regnet' },
        { words: ['Hast du', 'Zeit,', 'kommen', 'wir', 'vorbei'], a: 'Hast du Zeit, kommen wir vorbei' },
      ] },
    { id: 'ohne', type: 'choice', title: 'Бессоюзное условное предложение',
      help: 'Вместо wenn — глагол на первое место (как в вопросе). Главное предложение часто начинается с <b>dann</b> или <b>so</b>. Ср. англ. <i>Had I known…</i>, рус. «Будет время — заходи».',
      items: [
        { q: 'Wenn du Hilfe brauchst, ruf mich an. = ___', opts: ['Brauchst du Hilfe, ruf mich an.', 'Du brauchst Hilfe, ruf mich an.', 'Brauchst du Hilfe, du rufst mich an.'], a: 'Brauchst du Hilfe, ruf mich an.' },
        { q: 'Wenn das Hotel zu teuer ist, suchen wir eine Pension. = ___', opts: ['Das Hotel ist zu teuer, suchen wir eine Pension.', 'Ist das Hotel zu teuer, suchen wir eine Pension.', 'Ist das Hotel zu teuer, wir suchen eine Pension.'], a: 'Ist das Hotel zu teuer, suchen wir eine Pension.' },
        { q: 'Wenn der Flug ausfällt, nehmen wir den Zug. = ___', opts: ['Fällt der Flug aus, nehmen wir den Zug.', 'Ausfällt der Flug, nehmen wir den Zug.', 'Fällt aus der Flug, nehmen wir den Zug.'], a: 'Fällt der Flug aus, nehmen wir den Zug.' },
        { q: 'Kommst du zu spät, fahren wir ohne dich. = ___', opts: ['Wenn du zu spät kommst, fahren wir ohne dich.', 'Wenn kommst du zu spät, fahren wir ohne dich.', 'Wenn du kommst zu spät, wir fahren ohne dich.'], a: 'Wenn du zu spät kommst, fahren wir ohne dich.' },
      ] },
    { id: 'inf2', type: 'choice', title: 'Infinitiv I или Infinitiv II',
      help: 'Infinitiv I (<i>zu sein, zu machen</i>) — одновременно или позже. Infinitiv II (<i>gewesen zu sein, gemacht zu haben, gefahren zu sein</i>) — раньше. С модальными глаголами — без zu!',
      items: [
        { q: 'Er scheint jetzt krank ___.', opts: ['zu sein', 'gewesen zu sein', 'sein'], a: 'zu sein' },
        { q: 'Er scheint letzte Woche krank ___.', opts: ['zu sein', 'gewesen zu sein', 'gewesen sein'], a: 'gewesen zu sein' },
        { q: 'Sie scheint den Brief schon ___.', opts: ['zu lesen', 'gelesen zu haben', 'gelesen zu sein'], a: 'gelesen zu haben' },
        { q: 'Ich bin froh, dich endlich ___.', hint: 'уже познакомился', opts: ['kennenzulernen', 'kennengelernt zu haben', 'kennengelernt haben'], a: 'kennengelernt zu haben' },
        { q: 'Sie muss den Termin ___.', hint: 'должно быть, забыла', opts: ['vergessen zu haben', 'vergessen haben', 'zu vergessen'], a: 'vergessen haben', note: 'Модальный глагол → инфинитив без zu: <i>Sie muss es vergessen haben</i> = «Она, должно быть, забыла».' },
        { q: 'Er behauptet, schon dreimal in Japan ___.', opts: ['gewesen zu haben', 'gewesen zu sein', 'zu sein'], a: 'gewesen zu sein', note: 'sein образует Perfekt с sein → Infinitiv II: gewesen sein.' },
        { q: 'Die Gäste dürften schon ___.', hint: 'вероятно, уже приехали', opts: ['angekommen sein', 'angekommen haben', 'anzukommen'], a: 'angekommen sein' },
        { q: 'Ich hoffe, im Sommer mehr Zeit ___.', opts: ['zu haben', 'gehabt zu haben', 'haben'], a: 'zu haben' },
      ] },
    { id: 'rekt', type: 'choice', opts: ['auf', 'über', 'für', 'von', 'nach', 'an', 'mit'], title: 'Управление глаголов урока',
      items: [
        { q: 'Ich freue mich schon ___ den Urlaub.', a: 'auf', note: 'auf — предстоящее, über — уже случившееся.' },
        { q: 'Wir haben uns sehr ___ deine Postkarte gefreut.', a: 'über' },
        { q: 'Wir haben uns ___ die Pension am See entschieden.', a: 'für' },
        { q: 'Alles hängt ___ Wetter ab.', opts: ['vom', 'am', 'auf'], a: 'vom' },
        { q: 'Er träumt ___ einer Weltreise.', a: 'von' },
        { q: 'Erkundige dich bitte ___ den Preisen.', a: 'nach' },
        { q: 'Ich muss mich ___ dem Stress erholen.', a: 'von' },
        { q: 'Auf ihn kann man sich verlassen. = Man kann sich ___ ihn verlassen.', a: 'auf' },
        { q: 'Nehmt ihr ___ der Stadtführung teil?', a: 'an' },
        { q: '___ so viel Regen haben wir nicht gerechnet.', a: 'mit' },
        { q: 'Wir waren ___ der Aussicht begeistert.', a: 'von' },
      ] },
    { id: 'wb', type: 'choice', title: 'Словообразование: -lich и -lang',
      help: '<b>-lich</b> — «свойственный, повторяющийся»: Tag → täglich, Freund → freundlich, Arzt → ärztlich (часто с умлаутом). <b>-lang</b> — «в течение»: Stunde → stundenlang.',
      items: [
        { q: 'Er hat ___ in Spanien gelebt.', hint: 'годами', opts: ['jahrelang', 'jährlich', 'jahrlich'], a: 'jahrelang' },
        { q: 'Das Museum ist ___ geöffnet.', hint: 'каждый день', opts: ['täglich', 'tagelang', 'taglich'], a: 'täglich' },
        { q: 'Wir haben am Flughafen ___ gewartet.', hint: 'часами', opts: ['stündlich', 'stundenlang', 'stundenlich'], a: 'stundenlang' },
        { q: 'Das Personal war sehr ___.', hint: 'Freund', opts: ['freundlich', 'freundlang', 'freundig'], a: 'freundlich' },
        { q: 'Der Bus fährt ___.', hint: 'каждый час', opts: ['stündlich', 'stundenlang', 'stundig'], a: 'stündlich' },
        { q: 'Es hat ___ geregnet.', hint: 'несколько дней подряд', opts: ['täglich', 'tagelang', 'tagig'], a: 'tagelang' },
        { q: 'Ich brauche eine ___ Bescheinigung.', hint: 'Arzt', opts: ['ärztliche', 'arztliche', 'ärztlange'], a: 'ärztliche' },
      ] },
  ],

  sentences: [
    ['Если завтра будет хорошая погода, мы поедем в горы.', 'Wenn morgen das Wetter gut ist, fahren wir in die Berge.'],
    ['Если рейс отменят, мы останемся ещё на день.', 'Falls der Flug ausfällt, bleiben wir noch einen Tag.'],
    ['Если хочешь, я забронирую гостиницу.', 'Wenn du willst, buche ich das Hotel.'],
    ['Опоздаешь — уедем без тебя.', 'Kommst du zu spät, fahren wir ohne dich.'],
    ['Мы пойдём в поход, разве что пойдёт дождь.', 'Wir gehen wandern, es sei denn, es regnet.'],
    ['Он, кажется, устал.', 'Er scheint müde zu sein.'],
    ['Она, кажется, уже уехала.', 'Sie scheint schon abgereist zu sein.'],
    ['Похоже, ты хорошо отдохнул.', 'Du scheinst dich gut erholt zu haben.'],
    ['Он, должно быть, опоздал на поезд.', 'Er muss den Zug verpasst haben.'],
    ['Я рад, что познакомился с тобой.', 'Ich freue mich, dich kennengelernt zu haben.'],
    ['Он утверждает, что был там прошлым летом.', 'Er behauptet, letzten Sommer dort gewesen zu sein.'],
    ['Не знаю, есть ли в гостинице бассейн.', 'Ich weiß nicht, ob das Hotel einen Pool hat.'],
    ['Мы с нетерпением ждём отпуска.', 'Wir freuen uns schon auf den Urlaub.'],
    ['Всё зависит от погоды.', 'Alles hängt vom Wetter ab.'],
    ['Мы провели три недели на море.', 'Wir haben drei Wochen am Meer verbracht.'],
    ['Поездка того стоила.', 'Die Reise hat sich gelohnt.'],
    ['Мы были в восторге от вида.', 'Wir waren von der Aussicht begeistert.'],
    ['Узнай в турбюро о ценах!', 'Erkundige dich im Reisebüro nach den Preisen!'],
    ['Часами мы гуляли по старому городу.', 'Stundenlang sind wir durch die Altstadt spaziert.'],
    ['В высокий сезон пляжи переполнены.', 'In der Hochsaison sind die Strände überfüllt.'],
    ['Не забудь паспорт, иначе не пересечёшь границу.', 'Vergiss den Pass nicht, sonst kommst du nicht über die Grenze.'],
    ['Я решил провести отпуск дома.', 'Ich habe mich entschieden, den Urlaub zu Hause zu verbringen.'],
    ['Изначально мы хотели поехать в Испанию.', 'Ursprünglich wollten wir nach Spanien fahren.'],
    ['Если бы у меня было больше отпуска, я бы поехал в Японию.', 'Wenn ich mehr Urlaub hätte, würde ich nach Japan fahren.'],
  ],
});
