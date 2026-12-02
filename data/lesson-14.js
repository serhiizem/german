/* Урок 14 · по книге: урок XV (Ein Krankenbesuch). */
COURSE.lesson({
  id: 'L14',
  num: 14,
  title: 'Цель: damit, um…zu; lassen',
  intro: 'Придаточные цели (damit) и обороты um/ohne/statt + zu; все значения lassen; selbst/selber; суффиксы -heit, -keit. Тема: здоровье, врач, визит к больному.',

  grammar: `
<h3 class="sub">1. Цель: um … zu или damit</h3>
<table class="rule small">
  <thead><tr><th></th><th>когда</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>um … zu + Inf</th><td>субъект <b>один и тот же</b></td><td>Ich gehe zum Arzt, <b>um</b> mich untersuchen <b>zu</b> lassen.</td></tr>
    <tr><th>damit + придаточное</th><td>субъекты <b>разные</b> (или по желанию)</td><td>Der Arzt gibt mir Tabletten, <b>damit</b> ich schneller gesund <b>werde</b>.</td></tr>
  </tbody>
</table>
<p class="cmp">Как русское «чтобы» + инфинитив / «чтобы» + прошедшее: «пошёл, чтобы провериться» / «дал, чтобы я поправился». Англ. <i>in order to / so that</i>.
  В придаточном с damit <b>не</b> используют модальные wollen/sollen (цель уже выражена): <s>damit ich gesund werden soll</s>.</p>
<p>Вопрос о цели: <i>Wozu? / Wofür?</i> — Зачем? (<i>Warum?</i> — почему, о причине).</p>

<h3 class="sub">2. ohne … zu, (an)statt … zu</h3>
<p><b>ohne … zu</b> = «не делая, без того чтобы»: <i>Er ging, <b>ohne</b> sich <b>zu</b> verabschieden</i> — «Он ушёл не попрощавшись».
  <b>statt … zu</b> = «вместо того чтобы»: <i><b>Statt</b> zum Arzt <b>zu</b> gehen, trinkt er nur Tee.</i></p>
<p>При разных субъектах — <i>ohne dass, statt dass</i>: <i>Er ging, ohne dass ich es merkte.</i></p>

<h3 class="sub">3. Глагол lassen</h3>
<p>lassen (lässt, ließ, gelassen) + инфинитив <b>без zu</b>. Основные значения:</p>
<table class="rule small">
  <tbody>
    <tr><th>поручать сделать (каузатив)</th><td>Ich <b>lasse</b> mein Auto <b>reparieren</b>. — Я отдаю машину в ремонт.</td><td>англ. <i>have something done</i></td></tr>
    <tr><th>позволять</th><td>Die Eltern <b>lassen</b> das Kind lange <b>schlafen</b>. — Родители дают ребёнку долго поспать.</td><td><i>let</i></td></tr>
    <tr><th>оставлять</th><td><b>Lass</b> den Schlüssel auf dem Tisch! / Ich habe mein Handy zu Hause <b>gelassen</b>.</td><td><i>leave</i></td></tr>
    <tr><th>sich lassen = можно</th><td>Das <b>lässt sich</b> leicht erklären. — Это легко объяснить.</td><td><i>can be done</i></td></tr>
    <tr><th>Lass uns … !</th><td><b>Lass uns</b> gehen! — Давай пойдём!</td><td><i>let's</i></td></tr>
  </tbody>
</table>
<p>В Perfekt с инфинитивом — «двойной инфинитив»: <i>Ich <b>habe</b> mein Auto reparieren <b>lassen</b></i> (не gelassen!).</p>

<h3 class="sub">4. selbst / selber</h3>
<p><b>selbst</b> (разг. <b>selber</b>) после слова = «сам»: <i>Ich habe den Kuchen <b>selbst</b> gebacken.</i> Не склоняется.
  <b>selbst</b> перед словом = «даже»: <i><b>Selbst</b> der Arzt wusste keinen Rat.</i></p>

<h3 class="sub">5. Суффиксы -heit, -keit</h3>
<p>Образуют существительные <b>ж. р.</b> из прилагательных (обычно = русск. «-ость», «-ота»): <i>gesund → die Gesund<b>heit</b>, krank → die Krank<b>heit</b>, frei → die Frei<b>heit</b></i>.
  <b>-keit</b> — после -ig, -lich, -bar, -sam: <i>möglich → die Möglich<b>keit</b>, müde → die Müdig<b>keit</b>, schwierig → die Schwierig<b>keit</b>, freundlich → die Freundlich<b>keit</b></i>.</p>
`,

  words: [
    { group: 'Здоровье и врач', items: [
      ['die Gesundheit', 'здоровье', 'Gesundheit! — Danke!', 'Будь здоров! (при чихании) — Спасибо!'],
      ['die Krankheit, die Krankheiten', 'болезнь', 'Das ist keine schwere Krankheit.', 'Это не тяжёлая болезнь.'],
      ['krank ↔ gesund', 'больной ↔ здоровый', 'Ich bin seit drei Tagen krank.', 'Я болею уже три дня.'],
      ['der Arzt / die Ärztin', 'врач', 'Du musst zum Arzt gehen.', 'Тебе нужно сходить к врачу.'],
      ['die Praxis, die Praxen', 'врачебный кабинет, практика', 'Die Praxis ist mittwochs geschlossen.', 'По средам практика закрыта.'],
      ['das Krankenhaus, die Krankenhäuser', 'больница', 'Er liegt im Krankenhaus.', 'Он лежит в больнице.'],
      ['die Schmerzen (Pl.)', 'боль', 'Ich habe starke Kopfschmerzen.', 'У меня сильно болит голова.'],
      ['wehtun + D', 'болеть', 'Mir tut der Rücken weh.', 'У меня болит спина.'],
      ['das Fieber', 'температура (повышенная)', 'Das Kind hat hohes Fieber.', 'У ребёнка высокая температура.'],
      ['die Erkältung / sich erkälten', 'простуда / простудиться', 'Ich habe mich erkältet.', 'Я простудился.'],
      ['der Husten / der Schnupfen', 'кашель / насморк', 'Ich habe Husten und Schnupfen.', 'У меня кашель и насморк.'],
      ['das Medikament, die Medikamente', 'лекарство', 'Nehmen Sie das Medikament dreimal täglich.', 'Принимайте лекарство три раза в день.'],
      ['die Tablette, die Tabletten', 'таблетка', 'Hast du eine Tablette gegen Kopfschmerzen?', 'Есть таблетка от головной боли?'],
      ['das Rezept, die Rezepte', 'рецепт', 'Das Medikament gibt es nur auf Rezept.', 'Лекарство только по рецепту.'],
      ['die Apotheke, die Apotheken', 'аптека', 'Die Apotheke ist gleich um die Ecke.', 'Аптека прямо за углом.'],
      ['untersuchen', 'обследовать, осматривать', 'Der Arzt untersucht den Patienten.', 'Врач осматривает пациента.'],
      ['sich krankmelden', 'брать больничный', 'Ich habe mich krankgemeldet.', 'Я взял больничный.'],
      ['die Krankschreibung', 'больничный лист', 'Ich brauche eine Krankschreibung.', 'Мне нужен больничный.'],
      ['Gute Besserung!', 'Выздоравливай!', '', ''],
    ]},
    { group: 'Тело', items: [
      ['der Kopf, die Köpfe', 'голова', 'Mir ist schwindlig im Kopf.', 'У меня кружится голова.'],
      ['der Hals, die Hälse', 'горло, шея', 'Ich habe Halsschmerzen.', 'У меня болит горло.'],
      ['der Bauch, die Bäuche', 'живот', 'Der Bauch tut mir weh.', 'У меня болит живот.'],
      ['der Rücken, die Rücken', 'спина', 'Er hat Probleme mit dem Rücken.', 'У него проблемы со спиной.'],
      ['das Bein / der Arm', 'нога / рука', 'Sie hat sich das Bein gebrochen.', 'Она сломала ногу.'],
      ['der Zahn, die Zähne', 'зуб', 'Ich muss zum Zahnarzt.', 'Мне нужно к зубному.'],
    ]},
    { group: 'Грамматика урока', items: [
      ['um … zu / damit', 'чтобы', 'Ich trinke viel Tee, damit der Husten weggeht.', 'Я пью много чая, чтобы кашель прошёл.'],
      ['ohne … zu', 'не делая', 'Er ist gegangen, ohne etwas zu sagen.', 'Он ушёл, ничего не сказав.'],
      ['statt … zu', 'вместо того чтобы', 'Statt zu schlafen, arbeitet er.', 'Вместо того чтобы спать, он работает.'],
      ['lassen (lässt)', 'поручать; позволять; оставлять', 'Lass mich in Ruhe!', 'Оставь меня в покое!'],
      ['selbst / selber', 'сам; (перед словом) даже', 'Das mache ich selbst.', 'Это я сделаю сам.'],
      ['die Möglichkeit, die Möglichkeiten', 'возможность', 'Es gibt mehrere Möglichkeiten.', 'Есть несколько вариантов.'],
    ]},
  ],

  text: {
    title: 'Ein Krankenbesuch',
    paras: [
      ['Als Paul hörte, dass sein Kollege Martin im Krankenhaus lag, kaufte er Blumen und eine Schachtel Pralinen, um ihn nach der Arbeit zu besuchen.',
        'Когда Пауль услышал, что его коллега Мартин лежит в больнице, он купил цветы и коробку конфет, чтобы навестить его после работы.'],
      ['Martin hatte sich beim Fußball das Bein gebrochen. „Statt mich zu schonen, habe ich noch zehn Minuten weitergespielt“, erzählte er. „Selbst der Arzt konnte das kaum glauben.“',
        'Мартин сломал ногу на футболе. «Вместо того чтобы поберечь себя, я ещё десять минут доиграл», — рассказал он. «Даже врач в это с трудом поверил».'],
      ['Die Ärzte haben das Bein operiert, damit es richtig zusammenwächst. Martin muss noch eine Woche bleiben. „Das Schlimmste ist die Langeweile“, sagte er. „Und das Essen.“',
        'Врачи прооперировали ногу, чтобы она правильно срослась. Мартину нужно остаться ещё на неделю. «Хуже всего скука, — сказал он. — И еда».'],
      ['Paul hatte daran gedacht: In der Tasche hatte er nicht nur Pralinen, sondern auch ein Buch und ein Ladekabel – Martin hatte sein Ladegerät zu Hause gelassen. „Du bist ein echter Freund!“',
        'Пауль об этом подумал: в сумке у него были не только конфеты, но и книга и зарядный кабель — Мартин забыл зарядку дома. «Ты настоящий друг!»'],
      ['Bevor Paul ging, ließ Martin ihn noch einen Gruß an das Team ausrichten: „Sag ihnen, sie sollen nicht ohne mich gewinnen!“ Paul lachte. „Gute Besserung – und nächstes Mal hörst du auf, wenn es wehtut.“',
        'Прежде чем Пауль ушёл, Мартин попросил передать привет команде: «Скажи им, чтобы не выигрывали без меня!» Пауль засмеялся: «Выздоравливай — и в следующий раз остановись, если больно».'],
    ],
    notes: [
      ['sich schonen', 'беречь себя'],
      ['zusammenwachsen', 'срастаться'],
      ['die Langeweile', 'скука'],
      ['einen Gruß ausrichten', 'передать привет'],
    ],
  },

  dialogues: [
    { title: 'У врача', lines: [
      ['Ärztin', 'Guten Tag, Herr Kowalski. Was fehlt Ihnen?', 'Добрый день, господин Ковальски. На что жалуетесь?'],
      ['Patient', 'Ich habe seit drei Tagen Halsschmerzen und Fieber.', 'Уже три дня у меня болит горло и температура.'],
      ['Ärztin', 'Wie hoch ist das Fieber?', 'Какая температура?'],
      ['Patient', 'Gestern Abend 38,5.', 'Вчера вечером 38,5.'],
      ['Ärztin', 'Machen Sie bitte den Mund auf … Ja, der Hals ist sehr rot. Ich schreibe Ihnen etwas auf.', 'Откройте, пожалуйста, рот… Да, горло очень красное. Я вам кое-что выпишу.'],
      ['Patient', 'Brauche ich ein Antibiotikum?', 'Мне нужен антибиотик?'],
      ['Ärztin', 'Nein, das ist ein Virus. Trinken Sie viel und bleiben Sie im Bett, damit es schnell besser wird.', 'Нет, это вирус. Пейте больше и лежите, чтобы быстрее стало лучше.'],
      ['Patient', 'Und können Sie mich krankschreiben?', 'А можете выписать мне больничный?'],
      ['Ärztin', 'Ja, bis Freitag. Wenn es nicht besser wird, kommen Sie wieder. Gute Besserung!', 'Да, до пятницы. Если не станет лучше, приходите снова. Выздоравливайте!'],
    ]},
  ],

  sets: [
    { id: 'final', type: 'choice', opts: ['um', 'damit'], title: 'um … zu или damit?',
      help: 'Один и тот же субъект → um … zu. Разные → damit.',
      items: [
        { q: 'Ich gehe zum Arzt, ___ mich untersuchen zu lassen.', a: 'um' },
        { q: 'Der Arzt gibt mir Tabletten, ___ ich schneller gesund werde.', a: 'damit' },
        { q: 'Sie trinkt viel Tee, ___ der Husten weggeht.', a: 'damit' },
        { q: 'Er lernt Deutsch, ___ in Berlin zu arbeiten.', a: 'um' },
        { q: 'Ich erkläre es noch einmal, ___ alle es verstehen.', a: 'damit' },
        { q: 'Wir stehen früh auf, ___ den Zug nicht zu verpassen.', a: 'um' },
      ] },
    { id: 'ohne', type: 'choice', opts: ['um', 'ohne', 'statt'], title: 'um, ohne или statt + zu',
      items: [
        { q: 'Er ging, ___ sich zu verabschieden.', a: 'ohne' },
        { q: '___ zum Arzt zu gehen, trinkt er nur Tee.', a: 'statt' },
        { q: 'Ich spare Geld, ___ ein Auto zu kaufen.', a: 'um' },
        { q: 'Sie hat das Medikament genommen, ___ den Arzt zu fragen.', a: 'ohne' },
        { q: '___ zu lernen, sieht er fern.', a: 'statt' },
      ] },
    { id: 'lassen', type: 'choice', title: 'lassen',
      items: [
        { q: 'Ich ___ mein Auto reparieren.', opts: ['lasse', 'lässt', 'lass'], a: 'lasse' },
        { q: 'Er ___ sich die Haare schneiden.', opts: ['lässt', 'lasst', 'lasse'], a: 'lässt' },
        { q: '___ uns gehen!', opts: ['Lass', 'Lässt', 'Lasse'], a: 'Lass' },
        { q: 'Ich habe mein Handy zu Hause ___.', opts: ['gelassen', 'lassen', 'gelasst'], a: 'gelassen' },
        { q: 'Ich habe mein Auto reparieren ___.', opts: ['lassen', 'gelassen', 'gelasst'], a: 'lassen', note: 'Двойной инфинитив: haben + Inf + lassen.' },
        { q: 'Das ___ sich leicht erklären.', opts: ['lässt', 'lasst', 'lassen'], a: 'lässt' },
      ] },
    { id: 'heit', type: 'choice', opts: ['-heit', '-keit'], title: '-heit или -keit?',
      items: [
        { q: 'gesund → die Gesund___', a: '-heit' }, { q: 'möglich → die Möglich___', a: '-keit' },
        { q: 'krank → die Krank___', a: '-heit' }, { q: 'freundlich → die Freundlich___', a: '-keit' },
        { q: 'frei → die Frei___', a: '-heit' }, { q: 'schwierig → die Schwierig___', a: '-keit' },
        { q: 'sicher → die Sicher___', a: '-heit' }, { q: 'pünktlich → die Pünktlich___', a: '-keit' },
      ] },
  ],

  sentences: [
    ['Я иду к врачу, чтобы провериться.', 'Ich gehe zum Arzt, um mich untersuchen zu lassen.'],
    ['Врач дал мне таблетки, чтобы я быстрее поправился.', 'Der Arzt hat mir Tabletten gegeben, damit ich schneller gesund werde.'],
    ['Он ушёл, не попрощавшись.', 'Er ist gegangen, ohne sich zu verabschieden.'],
    ['Вместо того чтобы пойти к врачу, он пьёт только чай.', 'Statt zum Arzt zu gehen, trinkt er nur Tee.'],
    ['Я отдал машину в ремонт.', 'Ich habe mein Auto reparieren lassen.'],
    ['Я забыл телефон дома.', 'Ich habe mein Handy zu Hause gelassen.'],
    ['Давай пойдём домой!', 'Lass uns nach Hause gehen!'],
    ['Оставь меня в покое!', 'Lass mich in Ruhe!'],
    ['Я испёк этот торт сам.', 'Ich habe den Kuchen selbst gebacken.'],
    ['Даже врач не знал, что делать.', 'Selbst der Arzt wusste nicht, was zu tun ist.'],
    ['У меня болит голова и горло.', 'Ich habe Kopfschmerzen und Halsschmerzen.'],
    ['Я простудился и взял больничный.', 'Ich habe mich erkältet und mich krankgemeldet.'],
    ['У ребёнка высокая температура.', 'Das Kind hat hohes Fieber.'],
    ['Принимайте лекарство три раза в день.', 'Nehmen Sie das Medikament dreimal täglich.'],
    ['Это лекарство продаётся только по рецепту.', 'Das Medikament gibt es nur auf Rezept.'],
    ['Он сломал ногу на футболе.', 'Er hat sich beim Fußball das Bein gebrochen.'],
    ['Выздоравливай!', 'Gute Besserung!'],
    ['Зачем тебе это нужно?', 'Wozu brauchst du das?'],
  ],
});
