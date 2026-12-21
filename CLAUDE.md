# Instructions for agents

This file is the instruction for every change in this repository. The repository is the source of one page, the course “Physics from first principles”, shown as notes and as a graph of ideas. To change the course, change the files here, build, check and publish. Never edit `build/` or a published page by hand: the next build replaces it.

`README.md` is for readers of the repository: a short public description of the course and the link to the page. It holds no instructions; keep it that way.

- Change `course/` for the text and the structure, `page/` for the look and behaviour of the page.
- After a change run `python3 tools/build.py`. Run `python3 tools/test_page.py` as well when the structure or anything in `page/` changed.
- Publishing replaces the live page. Publish only a build that passed, from committed sources.

## What is where

| Path | What it holds |
| --- | --- |
| `course/` | The text of the course. `00-intro.md`: title and subtitle. One file per part. `settings.json`: the areas and the kinds of ideas. |
| `page/` | The page. `page.html`: the template. `style.css`. `viewer.js`: notes, graph, panel, search. `router.js`: addresses, the two views, the theme. |
| `vendor/fonts/` | Text fonts and their licence. |
| `vendor/katex/` | KaTeX 0.19.1, which typesets the formulas: files of its npm package, unchanged. |
| `tools/` | `build.py`, `check_formulas.js`, `test_page.py`. |
| `build/` | What a build writes. Not committed. |
| `README.md` | The public description of the course. |
| `CLAUDE.md` | This instruction. |
| `.github/workflows/pages.yml` | Builds the page on every push to `main` and publishes it on GitHub Pages. |

## The steps of every change

1. Edit `course/` to change the text or the structure, `page/` to change how the page looks or behaves.
2. Build: `python3 tools/build.py`. It checks the sources and writes `build/index.html` and `build/course.json`. If something is wrong it lists every problem with file and line and writes nothing. It needs Python 3.8 or later and no packages. If Node.js is installed, it also compiles every formula with KaTeX; do not publish a build that printed `NOT CHECKED`.
3. Test: `python3 tools/test_page.py`. It opens the page in a browser and checks the notes, the graph and the addresses. It needs `pip install playwright` and Chrome or Chromium. Run it after any change of structure and any change in `page/`; for a change of wording the build is enough.
4. Open `build/index.html` in a browser and read what you changed.
5. Commit, then publish (see the end of this file).

## Only the present state

Describe the course as it stands. Keep the history in Git. Use a single short line for each commit message and pull request description.

## What goes into the course

The course leads to the two most fundamental theories of physics, quantum field theory and general relativity, and to what is built on them: cosmology, quantum gravity and the universe as one quantum system. These are the target parts, V to IX. Classical mechanics, quantum mechanics, statistical mechanics, and special relativity with classical fields are the supporting parts, I to IV: each gives its subject at the most fundamental level, and only as far as the target parts need it. These rules decide what a part holds and how it is built.

- **The supporting parts serve the target parts.** An idea of a supporting part stays only if an idea of a target part rests on it, directly or through other ideas: in Parts I to IV no idea is left that nothing rests on. In a target part an idea may stand for its own sake.
- **The map of parts is the map of the theories.** A part rests on another part only when its subject does: quantum mechanics on classical mechanics alone, statistical mechanics on those two, special relativity and classical fields on classical mechanics alone, quantum field theory on quantum mechanics and on special relativity and classical fields, gravity on classical mechanics and on special relativity and classical fields. A part stands as early as the parts it rests on allow.
- **An idea that needs two subjects goes where they meet.** What needs quantum mechanics together with relativity or electromagnetism (the relativistic phase, the gauge phase, identical particles, atoms) is stated in quantum field theory, not in quantum mechanics. What needs statistical mechanics together with quantum fields (a hot gas of quanta, thermal radiation) is stated in cosmology, where it is first used, so that quantum field theory does not come to rest on statistical mechanics. What needs a quantized metric (primordial gravitational waves) is stated in quantum gravity, not in cosmology. That a single quantum state describes the whole universe is a hypothesis of the last part, and nothing in quantum mechanics rests on it.
- **Parts and sections follow the theory, not the systems it is applied to.** Quantum mechanics is one part: alternatives and their weights, symmetries and evolution, composite systems and their records, and the quantum form of a coordinate with its momentum. A particle is not a subject of its own; particles as such appear in quantum field theory, as quanta.
- **From first principles to consequences.** A part starts from its postulates and requirements, as few as possible, and derives the rest. Each postulate, requirement or observed fact that other ideas use is an idea of its own, with its kind; it is not stated inside the text of another idea. A condition that a proposed theory has to meet is not a premise of the proposal. The sections follow the logical structure of the subject at the most fundamental level, not its history and not the order of a textbook. Each section is one step in the argument. State a framework before its applications and a law before its solutions. When a deeper structure is found, rebuild the part around it, completely if need be.
- **One set of principles for the whole course.** The postulates of all parts hold together: none contradicts another and none follows from the others. The action of a field is a consequence of its symmetries, locality and the lowest order in derivatives, not a postulate. A limiting case is derived in the part whose theory it is a limit of: motion at low speeds in special relativity, Newton’s law of gravity in general relativity, where it fixes the coupling. Classical mechanics therefore states no Galilean relativity.
- **One structure, one form.** A structure that returns in another theory is stated there in the same order and in the same words. Gauge fields and gravity both go from a local symmetry to connection, curvature, action, field equations, conservation of the source, constraints with a charge at the boundary, and polarizations. The classical form of a structure stands in a classical part; the quantum part states only what is quantum about it. The quantum forms run in one order too: the constraint on the physical states, the quanta, and from the quanta back to the symmetry.
- **Compact.** State as a consequence only what a later idea uses, in this part or in a later one, and derive it in the most fundamental way. What reduces to the principles and is not used again is left out.
- **No examples and no caveats.** No illustrative examples and no remarks on idealizations, such as friction being neglected. State a particular case only when later ideas depend on it.
- **Inside its own subject.** A part does not look ahead: it does not mention later parts and does not say what an idea will become there. It states each concept in its own terms; the deeper meaning is stated in the part where it belongs. Looking back is free.
- **One idea at a time.** Every idea, principle and convention is stated where it first applies, and nothing is announced beforehand. The contents list the parts and sections in their logical order.
- **Only the notes and the graph.** The course holds statements and what they rest on. No commentary on how the course or a part is built, no reading guide, no notes for the author. What an agent has to know about forming the course is written in this file.

## How the course is written

A part is one file. Its name starts with the number of the part, and that number is also in its heading.

````markdown
# Part II. Quantum mechanics

One paragraph that says what the part covers.

## Title of a section

### Name of the idea, as the notes print it
- id: qp.example
- kind: consequence
- graph label: A shorter name for the node
- rests on: qp.state, qp.born

State the idea in a single short paragraph, with its essential conditions.

```math
\langle A\rangle = \langle\psi|\hat A|\psi\rangle
```
````

The lines `- key: value` follow the heading directly; an empty line separates them from the text.

| Key | Meaning |
| --- | --- |
| `id` | Required. Two small letters, a full stop, then letters and digits. It must be unique. The two letters are the prefix of a topic; `course/settings.json` assigns each prefix to an area, which gives the colour. The id is also the address of the idea (`#i-qp-example`, `#g-qp-example`), so do not change the id of an existing idea without need. |
| `kind` | Required. Choose `postulate`, `definition`, `requirement`, `experiment`, `hypothesis`, `speculation` or `consequence`. A consequence inherits the least certain status of its premises. |
| `tag` | Optional derivation label in the graph panel. The build checks that `the above` refers to a prerequisite directly above the idea in the same section. |
| `sources` | Optional HTTPS links in Markdown, separated by ` · `. The graph panel displays the references for that idea. |
| `graph label` | The label of the node, when the name is too long for it. Keep labels under about 55 characters. |
| `rests on` | The ids of the ideas this one uses directly, separated by commas. Each must stand above it in the notes. List what the text really uses. The build drops a link that another one already implies, so the graph shows only direct prerequisites; `id!` keeps a link on the graph even when it is implied. |
| `also from` | A second, independent route to the idea. It is drawn as a link, but the build does not count it when it decides which links are implied. |
| `stated` | Rare. `in the lead`: the idea is the lead of its section; it is the first idea there and the section has no other lead. `inside <id>`: the idea is stated inside the text of the idea directly above it and appears on its own only on the graph. Such an idea has neither `tag` nor `graph label`. |
| `status` | Rare. `established` marks an idea as established although it rests on a hypothesis. |

The text:

- One paragraph is one line, with no line breaks inside and no spaces at its start. An empty line separates blocks.
- A list is consecutive lines `- item`; a numbered list is `1. item`. Lists do not nest.
- A table is rows `| a | b |`. The first row is the head; the row `| --- | --- |` follows it. Inside a cell a bar is written `\|`.
- A displayed formula is TeX between the lines ` ```math ` and ` ``` `, one formula per block. `\qquad` between the parts of a formula marks where a narrow screen may break it.
- Inside a line: `**bold**`, `[text](https://…)`, and small formulas as plain text with Unicode symbols: `E_n`, `x^2`, `e^(iφ)`, `T_{μν}`. An index is the run of letters and digits after `_` or `^`; use braces for anything longer.
- To start a paragraph with `- `, `1. ` or `#`, put a backslash before it.
- A mention of another idea (`← Name`) or of a part (`Part IV`) is plain text. After renaming an idea or renumbering parts, search `course/` for the old words.

`00-intro.md` contains the title (`# …`) and one subtitle paragraph. The page generates the contents from the part and section headings.

## What the build works out

Do not write these by hand; the build derives them and the page shows them.

- The numbers of parts and sections, and all counts.
- The links of the graph: only direct prerequisites stay.
- The status of every idea. A hypothesis or a speculation marks everything built on it: in the notes by the mark beside the statement, on the graph by the outline of the node.
- The checks: every `rests on` points up, ids are unique, tags with `the above` still point at the right idea, every `Part N` in the text exists, every formula compiles.

## Common changes

- **Change wording or a formula.** Edit the text and build.
- **Add an idea.** Put a new `###` block where it belongs in the reasoning: below everything it rests on, above everything that will rest on it. Take the prefix of its topic and a new id. Add the id to `rests on` of the ideas that use it.
- **Remove an idea.** Delete its block. The build lists the ideas that rested on it; decide for each what it rests on now.
- **Move an idea or a section.** Move the block and build. An order that breaks “only after everything it rests on” is reported.
- **Rename an idea.** Change the heading, keep the id, and search `course/` for mentions of the old name.
- **Rebuild a part.** Write its sections in the order of the reasoning. Keep the id of every idea that survives, so that its address and the ideas that rest on it still hold. The build lists every idea of the other parts that rested on a removed one; decide for each what it rests on now. Then search `course/` for the names of the ideas and sections that were removed or renamed.
- **Add a part.** Add a file `NN-name.md`, renumber the files and headings after it, and correct every `Part N` in the texts, the introduction included.
- **Add an area.** Add it to `course/settings.json` with its prefixes, and give it a colour `--t<id>` in `page/style.css`: once for the light theme and in both dark blocks. The kinds of ideas are fixed by the page, which draws a shape for each; `settings.json` only names and describes them.

## The page

- The page is a self-contained HTML file. The build embeds scripts, styles, typefaces and their licences.
- It is shown in a sandboxed frame. `alert`, `confirm`, `prompt`, printing and downloads do not work there. Browser storage may be missing: every use of it is inside `try`/`catch`, and the page works without it.
- An address is a name of letters, digits and hyphens in `location.hash`: `#i-qp-state` (an idea in the notes), `#g-qp-state` (its node), `#s12` (a section), `#p3` (a part), `#g` (the graph). Keep to that form: the frame passes nothing else.
- `page.html` has placeholders `{{…}}` that `tools/build.py` fills. Add or rename one in both places.
- After any change here run `tools/test_page.py`.

## Publishing

The page is published on GitHub Pages. Every push to `main` runs `.github/workflows/pages.yml`: it builds the page and publishes `build/` at https://goananda.github.io/physics/. A build that fails or prints `NOT CHECKED` publishes nothing. Nothing has to be done by hand.

This works only while the repository's Pages source is “GitHub Actions” (Settings → Pages → Build and deployment → Source). If it is “Deploy from a branch”, GitHub renders `README.md` with Jekyll and publishes that instead of the page.

## Writing rules

- Use English throughout, including comments, metadata and maintenance notes. Give each idea a name and a concise statement.
- State an idea only after everything it rests on. If something is missing, add it above first.
- Say how firm an idea is. Use `hypothesis` and `speculation` where they apply; the build then marks everything built on them.
- Verify claims that depend on recent results and cite them in the `sources` field.
- Units and conventions: SI units, with ħ, c and G written out. From Part III on, temperature is measured in energy units (k_B = 1). Part V uses natural units ħ = c = 1; Parts VI to IX write the constants out again. The metric signature is (−, +, +, +), and repeated indices are summed. The text states each of them where it first applies.
