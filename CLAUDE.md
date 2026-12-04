# For agents

Read `README.md` first. It describes the sources, the build, the checks and publishing, and it is the instruction for every change in this repository.

- Change `course/` for the text and the structure, `page/` for the look and behaviour of the page. Never edit `build/` or the published page by hand.
- The textbook is in `textbook/`. Before any change there read `textbook/README.md`: it holds the principles of the textbook and its own sources, build, checks and publishing.
- After a change run `python3 tools/build.py`. Run `python3 tools/test_page.py` as well when the structure or anything in `page/` changed.
- Do not keep a description of changes: no changelog, no version notes, no mention of earlier versions in any file. A commit message and the text of a pull request are one short line.
- Publishing replaces the live page. Publish only a build that passed, from committed sources, to the existing artifact named in `README.md`.
