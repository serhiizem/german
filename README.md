# Немецкий: интенсивный курс-повторение (A1 → B2)

A fast-paced refresher that follows the plan of Завьялова & Ильина, «Практический курс
немецкого языка» (24 lessons; the phonetic course is squeezed into lesson 0, book lessons
I–II are merged into lesson 1). Static pages, no build step, no server: open `index.html`.
Explanations are in Russian; nearly every exercise works by tapping, with no typing.

```
index.html          course map with progress, links to the tools
lesson.html?n=N     one lesson: grammar → words → text + dialogue → exercises → translation drills
rektion.html        separate track "Управление и формы": verbs with cases/prepositions by topic,
                    adjectives/nouns with prepositions, prepositions by case;
                    ?sec=r-auf opens one topic with generated exercises
verbs.html          separate track "Неправильные глаголы": Präsens (er), Präteritum, Partizip II,
                    haben/sein — by vowel pattern (?sec=v-e) or by level (?sec=lvl-A1)
cards.html          flashcards (lessons: words / sentences; any track topic), ★ = hard cards
drive.html          hands-free audio trainer: RU prompt → pause → DE answer (headset buttons work)

assets/course.js    data registry, card building, speech (browser TTS, de-DE / ru-RU)
assets/lesson.js    exercise engine (choice / order / say), progress in localStorage
assets/picker.js    source + kind chips shared by cards and drive
assets/style.css    styles (light + dark)
data/curriculum.js  the 24-lesson plan (title, level, book lesson, grammar, theme)
data/lesson-NN.js   lesson content: intro, grammar (HTML), words, text, dialogues, sets, sentences
data/reference.js   the track's data: rektion, adj, preps, strong verbs
```

## Editing content

Everything lives in data files; pages render from them.

- **Lesson**: `data/lesson-NN.js`, `COURSE.lesson({ id: 'L05', num: 5, title, intro, grammar, words, text, dialogues, sets, sentences })`.
  - `words`: groups of `[german, russian, example, example translation]`. Write nouns with article and plural: `'der Tisch, die Tische'`.
  - `sentences`: `[russian, german]`. Each one automatically becomes a block-building item (with 1–2 trap blocks: wrong article, case or pronoun), an oral self-check item, a card and an audio-trainer item.
  - `sets`: exercises. `type: 'choice'` (`q` has one `___`, `opts`, `a`; `a` may be an array), `'order'` (`words` = blocks, `a` = sentence), `'say'` (reveal + self-grade). Optional per item: `hint`, `note` (shown after answering), `say` (text for 🔊). Give each set an `id` so progress survives reordering.
  - Checking ignores case, punctuation and umlaut spelling (`ae` = `ä`, `ss` = `ß`). That's why options must never differ only in capitalization.
- **Track** (verbs with cases etc.): `data/reference.js`. A verb's topic is derived from its government (the last preposition before `+`, otherwise `+ D` / two objects).
- **Irregular verbs**: `strong` in `data/reference.js`, `[infinitive, er-form, Präteritum, Perfekt, russian, level, group]`; group = vowel pattern `ei, ie, i, e, a, x` or `m` (modal). Separable verbs: `'fliegt ab'`, `'flog ab'`, `'ist abgeflogen'`. Exercises and their distractors (weak forms, wrong vowels, wrong ge-) are generated in `verbs.html`. Mention "слабый" in the translation when the weak form is also correct (hängen), so it is not offered as a wrong option.
- **New lesson**: add the file `data/lesson-NN.js`. It is listed in `data/curriculum.js` already.

## Phone / commute

The pages work from any static host. To use them on a phone, publish the folder
— it is on GitHub Pages: https://serhiizem.github.io/german/ (update with `./publish.sh "message"`). The audio trainer uses the
phone's built-in voices: on Android, install the German and Russian voices under
Settings → Text-to-speech → Google. The screen stays on while it plays.
