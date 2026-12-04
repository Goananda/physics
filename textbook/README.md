# The textbook

A textbook of physics in Russian, written from the course of this repository. A chapter covers one section of the course and is one page: text, formulas, and figures that the reader can work with.

| Chapter | Section of the course | Folder | Published page |
| --- | --- | --- | --- |
| 1. Состояние и закон | I.1 State and law | `01-state-and-law/` | https://claude.ai/artifact/1Cyuprc3yRHQL1DHfDnJTn |

This folder is the source of those pages. To change a chapter, change its sources, build, check and publish. Never edit `index.html` or `katex.css` of a chapter by hand: the next build replaces them.

## The principles

The author of the course set these for the textbook. Every chapter is written to them, and they come before everything else in this file.

1. **It follows the course.** The textbook covers the course completely, and a chapter covers its section completely: every idea of the section is stated and explained.
2. **It is an experiment.** The reader is a pupil in the last years of school who does not yet know advanced mathematics. The physics is nevertheless given at a modern, high theoretical level, from the very foundations.
3. **All the mathematics is there.** Every mathematical concept and every derivation is set out in as much detail as possible.
4. **Many figures.** The textbook is full of visualizations, interactive ones among them.
5. **It is not dry.** Wherever something formal can be explained by an intuitive, vivid example, it is.
6. **No exercises and no questions.** Everything the reader has to understand, the reader understands from the course itself: from its explanations and its figures.
7. **No preview.** A chapter does not begin by describing what lies ahead.
8. **In sequence.** The text goes step by step, so that the reader is never confused.
9. **In Russian, as an HTML page.**

## What follows from them

These are the working rules of a chapter. Each one applies a principle above.

- A chapter is one section of the course. Every idea of the section has its statement in the chapter, set apart in a box, under the name the course gives it and with a note on what kind of statement it is: a definition, a requirement, a consequence. A consequence that the chapter proves on its way may have such a box too. The summary at the end of the chapter repeats the statements of the course in the order of the course. Inside the chapter they come where the explanation needs them.
- Nothing is used before it is introduced: no word, symbol, notation or piece of mathematics. A figure obeys this too. Its labels, the rows of its tables and its controls show only what the text above the figure has already introduced.
- A piece of mathematics is introduced where it is first needed, not earlier. School mathematics is assumed; everything beyond it is explained when it appears, with how it is read aloud.
- An example is in a chapter because it carries an idea of that chapter. If the next example carries the same idea more directly, the first one is left out.
- The text asks the reader nothing and sets no tasks. It may say what a figure shows and what its controls do.
- A figure answers at once. An action of the reader takes effect immediately, also while something in the figure is still moving.
- A control does exactly what its label says. Two buttons that go back are named by what each of them restores.
- What the text says can be moved is moved by taking hold of the thing itself, with a mouse and with a finger, and there is a way to do the same without dragging.
- A number in the text is computed, not estimated: `checks/numbers.mjs` of the chapter recomputes it.
- Every figure works in the light and in the dark theme, on a wide screen and on a telephone, from the keyboard where that makes sense, and with reduced motion.

## What is where

| Path | What it holds |
| --- | --- |
| `NN-name/` | A chapter. `NN` is its number; the name is the title of its section of the course. |
| `NN-name/index.html` | The chapter as published. The build writes it. |
| `NN-name/katex.css` | The styles of KaTeX with its fonts inside. The build writes it. |
| `NN-name/src/template.html` | The frame of the page: the head, the fonts, and the places where the build puts the styles, the text and the scripts. |
| `NN-name/src/style.css` | The styles: colours for the light and the dark theme, the text, the figures. |
| `NN-name/src/body/` | The text, as fragments of HTML. The build joins them in the order of their names. |
| `NN-name/src/js/` | The scripts, joined in the order of their names. `00_core.js`: what the figures share (elements, the canvas, handles to drag, buttons and sliders, the colours of the theme). `10_graph.js`: the diagram of states and arrows. `90_main.js`: typesets the formulas and starts the figures. The files between them hold the figures. |
| `NN-name/checks/` | `test_chapter.py` tries the page and its figures in a browser. `numbers.mjs` recomputes the numbers of the text. |
| `tools/build.mjs` | Builds a chapter. |

The build output is committed here, unlike `build/` of the course, so that the repository holds each chapter as its readers see it.

## The steps of every change

1. Edit `src/` of the chapter.
2. Build: `node textbook/tools/build.mjs`. It checks the sources and writes `index.html` and `katex.css` of every chapter. If something is wrong it lists every problem and writes nothing. It needs Node.js 20.11 or later and no packages; KaTeX comes from `vendor/katex/`.
3. Test: `python3 textbook/NN-name/checks/test_chapter.py`. It opens the chapter in a browser and tries the page and every figure. It needs `pip install playwright` and Chrome or Chromium, and no network. Run it after any change in `src/js/`, `src/style.css` or `src/template.html`, and after adding, removing or moving a figure; for a change of wording the build is enough.
4. After a change of a number in the text or of a parameter of a figure, run `node textbook/NN-name/checks/numbers.mjs`.
5. Open `index.html` in a browser and read what you changed. The formulas and the text fonts need the network.
6. Commit the sources together with the `index.html` and `katex.css` that the build wrote, then publish.

The rule of the repository holds here as well: the files say what the textbook is now, with no description of changes anywhere.

## How a chapter is written

The text of a chapter is HTML in `src/body/`, in Russian. The build adds the typography: write ordinary spaces and hyphens, and the build puts no-break ones where Russian needs them.

- **Sections.** `<h2 id="name"><span class="num">1.8</span>Title</h2>`, with the same `name` in the menu of sections at the top of `00_head.html`. A subsection is `<h3>`. An id is a plain name of Latin letters: the frame that shows the page passes nothing else in an address.
- **A statement of the course** is `<div class="stmt">`: a first paragraph with `<span class="nm">` (the name) and `<span class="tg">` (the note), then the statement. `class="stmt req"` marks a requirement, `class="stmt thm"` a consequence with a proof below it.
- **A new term** is `<dfn class="term">` where it is defined.
- **A formula in a line** is `<span class="m">TeX</span>`. **A displayed formula** is `<div class="eq">TeX</div>`; `\tag{1.5}` numbers it. Several short formulas that may wrap on a narrow screen are `<span class="m">` inside `<div class="eqs">`. Inside TeX write `&amp;`, `&lt;` and `&gt;` for `&`, `<` and `>`. KaTeX typesets the formulas in the browser.
- **A figure** is `<figure class="fig" id="fig-7"><div class="stage" data-w="builder"></div><figcaption><b>Рис. 7.</b> …</figcaption></figure>`. The script of the figure is `W.builder = function (stage) { … }` in `src/js/`; it builds everything inside the stage. The caption says what the figure shows and how to work with it.
- **Numbers of figures and formulas** are written by hand. After adding or removing one, renumber those after it and search the text for mentions of the old numbers («рисунке 7», «(1.5)»).

The build checks that every formula compiles, that no id repeats, that every `data-w` has its script, and that the scripts parse.

## The page

- A chapter is two files, `index.html` and `katex.css`. The script of KaTeX comes from cdnjs, with jsDelivr as a second source, and the text fonts from Google Fonts. Without them the page still reads: the formulas stay as TeX and the text uses the fonts of the system.
- It is shown in a sandboxed frame. `alert`, `confirm`, `prompt`, printing and downloads do not work there, and it uses no browser storage.
- The colours follow the theme of the reader's system; `data-theme="light"` or `"dark"` on `<html>` overrides it.
- A figure that fails to start prints a line in its place and the rest of the chapter stays readable.

## Publishing

Each chapter is a Claude artifact that belongs to the owner of this repository; the table at the top names it. Only a Claude session of the owner can update it.

Publish `index.html` of the chapter as the file `index.html` of that same artifact, as a new version, and `katex.css` with it when the build changed it. Do not create a new artifact for a chapter that has one. With Claude's artifact tools: read the current version of the artifact (`get_artifact`), then `publish_files` with its `slug`, that version as `base_version`, and the files. Leave the title as it is.

Publish only what was built from committed sources and passed the build and the checks, so that the repository and the published chapter always agree. A new chapter gets a new artifact; add its row to the table at the top.
