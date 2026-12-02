/* Урок 22 · по книге: урок XXIII (Im Hotel). */
COURSE.lesson({
  id: 'L22',
  num: 22,
  title: 'Следствие, конъюнктив I',
  intro: 'Придаточные следствия: sodass, so … dass, zu … als dass; наречия also, folglich, daher. Konjunktiv I: образование (er sei, er habe, er komme) и где он встречается. Суффиксы -ung, -schaft. Тема: гостиница.',

  grammar: `
<h3 class="sub">1. Следствие: sodass, so … dass</h3>
<table class="rule small">
  <tbody>
    <tr><th>sodass (so dass)</th><td>так что</td><td>Das Zimmer war laut, <b>sodass</b> ich nicht schlafen <b>konnte</b>.</td></tr>
    <tr><th>so + прил. …, dass</th><td>настолько …, что</td><td>Das Zimmer war <b>so</b> laut, <b>dass</b> ich nicht schlafen konnte.</td></tr>
    <tr><th>solch- / so ein …, dass</th><td>такой …, что</td><td>Es war <b>ein solcher</b> Lärm, <b>dass</b> alle aufwachten.</td></tr>
    <tr><th>zu + прил. …, als dass (+ Konj II)</th><td>слишком …, чтобы</td><td>Das Hotel ist <b>zu</b> teuer, <b>als dass</b> wir dort übernachten <b>könnten</b>.</td></tr>
  </tbody>
</table>
<p class="cmp">«Слишком …, чтобы» проще передать через <b>zu … um zu</b> (при одном субъекте): <i>Ich bin zu müde, um weiterzufahren.</i></p>
<p><b>Наречия следствия</b> (главное предложение, инверсия): <i>also</i> (итак, значит — не «also»!), <i>deshalb, daher, darum, folglich</i>:
  <i>Das Hotel war ausgebucht, <b>also</b> suchten wir ein anderes.</i></p>
<div class="tip warn"><p><b>also</b> ≠ англ. <i>also</i>. Немецкое also = «итак, значит, поэтому»; «тоже» = <b>auch</b>.</p></div>

<h3 class="sub">2. Konjunktiv I: образование</h3>
<p>Основа инфинитива + окончания <b>-e, -est, -e, -en, -et, -en</b>. На практике важны формы <b>3-го лица ед. ч.</b> (они отличаются от изъявительного) и <b>sein</b>:</p>
<table class="rule small">
  <thead><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>kommen</th><th>werden</th></tr></thead>
  <tbody>
    <tr><th>ich</th><td>sei</td><td>(habe → hätte)</td><td>könne</td><td>(komme → käme)</td><td>(werde → würde)</td></tr>
    <tr><th>du</th><td>sei(e)st</td><td>habest</td><td>könnest</td><td>kommest</td><td>werdest</td></tr>
    <tr><th>er/sie/es</th><td><b>sei</b></td><td><b>habe</b></td><td><b>könne</b></td><td><b>komme</b></td><td><b>werde</b></td></tr>
    <tr><th>wir/sie</th><td>seien</td><td>(haben → hätten)</td><td>können → könnten</td><td>(kommen → kämen)</td><td>(werden → würden)</td></tr>
  </tbody>
</table>
<p>Если форма Konjunktiv I <b>совпадает</b> с изъявительной (ich habe, wir kommen), её заменяют на <b>Konjunktiv II</b> (в скобках). Подробно — в уроке 23.</p>

<h3 class="sub">3. Где встречается Konjunktiv I</h3>
<ul>
  <li><b>косвенная речь</b> (новости, отчёты): <i>Der Manager sagt, das Zimmer <b>sei</b> schon bezahlt.</i> → урок 23;</li>
  <li><b>пожелания, лозунги</b>: <i>Es <b>lebe</b> die Freiheit! Gott <b>sei</b> Dank!</i>;</li>
  <li><b>инструкции, рецепты</b> (устар.): <i>Man <b>nehme</b> 200 g Mehl …</i> — «Возьмите 200 г муки»;</li>
  <li><b>допущения в науке</b>: <i>Die Strecke AB <b>sei</b> 5 cm lang.</i> — «Пусть отрезок AB равен 5 см».</li>
</ul>

<h3 class="sub">4. Суффиксы -ung и -schaft</h3>
<p>Оба образуют существительные <b>ж. р.</b>. <b>-ung</b> — от глаголов, действие или результат (= «-ние, -ка»): <i>buchen → die Buchung, reservieren → die Reservierung, erklären → die Erklärung, rechnen → die Rechnung</i>.
  <b>-schaft</b> — от существительных, совокупность или состояние: <i>der Freund → die Freundschaft, der Gast → die Gastfreundschaft, der Bürger → die Bürgerschaft, die Mannschaft</i> (команда).</p>
`,

  words: [
    { group: 'Гостиница', items: [
      ['das Hotel, die Hotels', 'гостиница', 'Das Hotel liegt direkt am See.', 'Гостиница прямо у озера.'],
      ['die Unterkunft, die Unterkünfte', 'жильё', 'Wir suchen eine günstige Unterkunft.', 'Мы ищем недорогое жильё.'],
      ['das Einzelzimmer / das Doppelzimmer', 'одноместный / двухместный номер', 'Ich hätte gern ein Doppelzimmer.', 'Я бы хотел двухместный номер.'],
      ['die Übernachtung, die Übernachtungen', 'ночёвка', 'Eine Übernachtung kostet 90 Euro.', 'Одна ночь стоит 90 евро.'],
      ['übernachten', 'ночевать', 'Wir übernachten zwei Nächte in Salzburg.', 'Мы ночуем две ночи в Зальцбурге.'],
      ['die Reservierung / reservieren', 'бронирование / бронировать', 'Ich habe eine Reservierung auf den Namen Petrow.', 'У меня бронь на фамилию Петров.'],
      ['ausgebucht', 'полностью забронирован', 'Leider sind wir ausgebucht.', 'К сожалению, у нас всё занято.'],
      ['die Rezeption, die Rezeptionen', 'ресепшен', 'Bitte melden Sie sich an der Rezeption.', 'Обратитесь, пожалуйста, на ресепшен.'],
      ['einchecken ↔ auschecken', 'заселяться ↔ выселяться', 'Bis wann muss ich auschecken?', 'До которого часа нужно выселиться?'],
      ['der Schlüssel / die Schlüsselkarte', 'ключ / ключ-карта', 'Die Schlüsselkarte funktioniert nicht.', 'Ключ-карта не работает.'],
      ['das Frühstück inklusive', 'завтрак включён', 'Ist das Frühstück inklusive?', 'Завтрак включён?'],
      ['die Klimaanlage', 'кондиционер', 'Die Klimaanlage ist kaputt.', 'Кондиционер сломан.'],
      ['das WLAN', 'Wi-Fi', 'Wie ist das WLAN-Passwort?', 'Какой пароль от Wi-Fi?'],
      ['die Beschwerde / sich beschweren', 'жалоба / жаловаться', 'Ich möchte mich über den Lärm beschweren.', 'Я хотел бы пожаловаться на шум.'],
      ['der Lärm', 'шум', 'Wegen des Lärms konnte ich nicht schlafen.', 'Из-за шума я не мог спать.'],
      ['die Aussicht', 'вид', 'Ein Zimmer mit Aussicht auf die Berge, bitte.', 'Номер с видом на горы, пожалуйста.'],
      ['die Gastfreundschaft', 'гостеприимство', 'Vielen Dank für Ihre Gastfreundschaft!', 'Большое спасибо за гостеприимство!'],
      ['die Bewertung, die Bewertungen', 'отзыв, оценка', 'Das Hotel hat gute Bewertungen.', 'У гостиницы хорошие отзывы.'],
    ]},
    { group: 'Связки', items: [
      ['sodass', 'так что', 'Es regnete, sodass wir im Hotel blieben.', 'Шёл дождь, так что мы остались в гостинице.'],
      ['so … dass', 'настолько …, что', 'Das Bett war so bequem, dass ich verschlafen habe.', 'Кровать была настолько удобной, что я проспал.'],
      ['zu … als dass', 'слишком …, чтобы', 'Es ist zu spät, als dass wir noch essen könnten.', 'Слишком поздно, чтобы ещё поесть.'],
      ['also', 'итак, значит (не «тоже»!)', 'Das Hotel war voll, also fuhren wir weiter.', 'Гостиница была полна, так что мы поехали дальше.'],
      ['folglich / daher', 'следовательно / поэтому', 'Der Flug fiel aus, folglich mussten wir übernachten.', 'Рейс отменили, следовательно, пришлось заночевать.'],
      ['Gott sei Dank!', 'Слава богу!', '', ''],
    ]},
  ],

  text: {
    title: 'Eine Nacht im Hotel „Zur Post“',
    paras: [
      ['Wegen eines Schneesturms war die Autobahn gesperrt, sodass Familie Kraus in einem kleinen Dorf übernachten musste. Das einzige Hotel hieß „Zur Post“ und sah so alt aus, dass die Kinder nervös wurden.',
        'Из-за снежной бури автобан перекрыли, так что семье Краус пришлось заночевать в маленькой деревне. Единственная гостиница называлась «У почты» и выглядела настолько старой, что дети занервничали.'],
      ['An der Rezeption saß eine ältere Dame. „Haben Sie noch Zimmer frei?“, fragte Herr Kraus. „Sie haben Glück – ein Gast hat gerade storniert. Allerdings nur ein Doppelzimmer mit Zustellbett.“ Also nahmen sie es.',
        'На ресепшене сидела пожилая дама. «У вас есть свободные номера?» — спросил господин Краус. «Вам повезло — один гость только что отменил бронь. Правда, только двухместный номер с дополнительной кроватью». Так что они его взяли.'],
      ['Das Zimmer war klein, aber sauber, und die Heizung funktionierte so gut, dass sie das Fenster öffnen mussten. WLAN gab es keins. „Gott sei Dank“, sagte Frau Kraus, „dann reden wir endlich mal miteinander.“',
        'Номер был маленький, но чистый, а отопление работало настолько хорошо, что пришлось открыть окно. Wi-Fi не было. «Слава богу, — сказала госпожа Краус, — наконец-то поговорим друг с другом».'],
      ['Beim Abendessen erzählte die Wirtin, das Hotel sei über 200 Jahre alt; früher habe hier die Postkutsche gehalten, und Goethe solle hier einmal übernachtet haben. „Ob das stimmt, weiß niemand“, lachte sie.',
        'За ужином хозяйка рассказала, что гостинице больше 200 лет; раньше здесь останавливалась почтовая карета, а Гёте якобы однажды здесь ночевал. «Правда ли это, никто не знает», — засмеялась она.'],
      ['Am nächsten Morgen war die Autobahn wieder frei. Beim Auschecken schrieb Herr Kraus ins Gästebuch: „Zu kurz, als dass wir alles hätten sehen können – wir kommen wieder.“ Auf der Bewertungsseite gab er fünf Sterne – für die Gastfreundschaft.',
        'На следующее утро автобан снова открыли. При выезде господин Краус написал в книге гостей: «Слишком коротко, чтобы всё увидеть, — мы вернёмся». На сайте отзывов он поставил пять звёзд — за гостеприимство.'],
    ],
    notes: [
      ['gesperrt', 'перекрыт, закрыт'],
      ['das Zustellbett', 'дополнительная кровать'],
      ['die Wirtin', 'хозяйка (гостиницы, трактира)'],
      ['die Postkutsche', 'почтовая карета'],
      ['solle … übernachtet haben', 'якобы ночевал (sollen = говорят, что)'],
    ],
  },

  dialogues: [
    { title: 'Жалоба на ресепшене', lines: [
      ['Gast', 'Guten Morgen. Ich muss mich leider beschweren.', 'Доброе утро. К сожалению, я должен пожаловаться.'],
      ['Rezeptionist', 'Oh, das tut mir leid. Was ist passiert?', 'О, мне очень жаль. Что случилось?'],
      ['Gast', 'Mein Zimmer liegt direkt über der Bar. Die Musik war so laut, dass ich bis zwei Uhr nicht schlafen konnte.', 'Мой номер прямо над баром. Музыка была такой громкой, что я до двух не мог уснуть.'],
      ['Rezeptionist', 'Das ist natürlich ärgerlich. Ich kann Ihnen ein ruhigeres Zimmer im dritten Stock anbieten.', 'Это, конечно, неприятно. Могу предложить вам более тихий номер на четвёртом этаже.'],
      ['Gast', 'Gern. Und die Klimaanlage funktioniert auch nicht.', 'С удовольствием. И кондиционер тоже не работает.'],
      ['Rezeptionist', 'Ich schicke sofort jemanden. Als Entschuldigung ist Ihr Frühstück heute kostenlos.', 'Сейчас же пришлю кого-нибудь. В качестве извинения завтрак сегодня бесплатно.'],
      ['Gast', 'Das ist sehr nett, danke.', 'Очень мило, спасибо.'],
    ]},
  ],

  sets: [
    { id: 'kons', type: 'choice', title: 'Следствие',
      items: [
        { q: 'Das Zimmer war laut, ___ ich nicht schlafen konnte.', opts: ['sodass', 'damit', 'obwohl'], a: 'sodass' },
        { q: 'Das Zimmer war ___ laut, dass ich nicht schlafen konnte.', opts: ['so', 'zu', 'sehr'], a: 'so' },
        { q: 'Das Hotel ist zu teuer, ___ wir dort übernachten könnten.', opts: ['als dass', 'sodass', 'damit'], a: 'als dass' },
        { q: 'Das Hotel war voll, ___ suchten wir ein anderes.', opts: ['also', 'sodass', 'auch'], a: 'also' },
        { q: 'Ich bin zu müde, ___ weiterzufahren.', opts: ['um', 'dass', 'als'], a: 'um' },
        { q: 'Es war ___ Lärm, dass alle aufwachten.', opts: ['ein solcher', 'so', 'zu viel'], a: 'ein solcher' },
      ] },
    { id: 'konj1', type: 'choice', title: 'Konjunktiv I',
      items: [
        { q: 'Er sagt, das Zimmer ___ schon bezahlt.', opts: ['sei', 'ist', 'wäre'], a: ['sei', 'ist', 'wäre'], note: 'В новостях и официально — sei; в разговоре — ist или wäre.' },
        { q: 'Sie sagt, sie ___ keine Zeit.', opts: ['habe', 'hat', 'haben'], a: ['habe', 'hat'] },
        { q: 'Gott ___ Dank!', opts: ['sei', 'ist', 'wäre'], a: 'sei' },
        { q: 'Es ___ die Freiheit!', opts: ['lebe', 'lebt', 'leben'], a: 'lebe' },
        { q: 'Man ___ 200 Gramm Mehl.', hint: 'рецепт', opts: ['nehme', 'nimmt', 'nähme'], a: 'nehme' },
        { q: 'Er meint, er ___ morgen kommen.', opts: ['könne', 'kann', 'konnte'], a: ['könne', 'kann'] },
      ] },
    { id: 'ung', type: 'choice', opts: ['-ung', '-schaft'], title: '-ung или -schaft?',
      items: [
        { q: 'buchen → die Buch___', a: '-ung' }, { q: 'der Freund → die Freund___', a: '-schaft' },
        { q: 'reservieren → die Reservier___', a: '-ung' }, { q: 'der Mann → die Mann___ (команда)', a: '-schaft' },
        { q: 'bewerten → die Bewert___', a: '-ung' }, { q: 'der Gast → die Gastfreund___', a: '-schaft' },
        { q: 'erklären → die Erklär___', a: '-ung' }, { q: 'der Nachbar → die Nachbar___', a: '-schaft' },
      ] },
    { id: 'order', type: 'order', title: 'Порядок слов',
      items: [
        { words: ['Es', 'regnete,', 'sodass', 'wir', 'im Hotel', 'blieben'], a: 'Es regnete, sodass wir im Hotel blieben' },
        { words: ['Das Bett', 'war', 'so', 'bequem,', 'dass', 'ich', 'verschlafen', 'habe'], a: 'Das Bett war so bequem, dass ich verschlafen habe' },
        { words: ['Das Hotel', 'war', 'voll,', 'also', 'fuhren', 'wir', 'weiter'], a: 'Das Hotel war voll, also fuhren wir weiter' },
      ] },
  ],

  sentences: [
    ['Номер был шумный, так что я не мог спать.', 'Das Zimmer war laut, sodass ich nicht schlafen konnte.'],
    ['Музыка была настолько громкой, что все проснулись.', 'Die Musik war so laut, dass alle aufgewacht sind.'],
    ['Гостиница слишком дорогая, чтобы мы могли там ночевать.', 'Das Hotel ist zu teuer, als dass wir dort übernachten könnten.'],
    ['Гостиница была полна, так что мы поехали дальше.', 'Das Hotel war voll, also sind wir weitergefahren.'],
    ['Я слишком устал, чтобы ехать дальше.', 'Ich bin zu müde, um weiterzufahren.'],
    ['У вас есть свободные номера?', 'Haben Sie noch Zimmer frei?'],
    ['У меня бронь на фамилию Петров.', 'Ich habe eine Reservierung auf den Namen Petrow.'],
    ['Завтрак включён?', 'Ist das Frühstück inklusive?'],
    ['До которого часа нужно выселиться?', 'Bis wann muss ich auschecken?'],
    ['Кондиционер не работает.', 'Die Klimaanlage funktioniert nicht.'],
    ['Я хотел бы пожаловаться на шум.', 'Ich möchte mich über den Lärm beschweren.'],
    ['Номер с видом на горы, пожалуйста.', 'Ein Zimmer mit Blick auf die Berge, bitte.'],
    ['К сожалению, у нас всё занято.', 'Leider sind wir ausgebucht.'],
    ['Слава богу, рейс не отменили!', 'Gott sei Dank ist der Flug nicht ausgefallen!'],
    ['Он говорит, что номер уже оплачен.', 'Er sagt, das Zimmer sei schon bezahlt.'],
    ['Большое спасибо за гостеприимство!', 'Vielen Dank für Ihre Gastfreundschaft!'],
    ['У гостиницы хорошие отзывы.', 'Das Hotel hat gute Bewertungen.'],
    ['Мы ночуем две ночи в Зальцбурге.', 'Wir übernachten zwei Nächte in Salzburg.'],
  ],
});
