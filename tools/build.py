#!/usr/bin/env python3
"""Build the page of the course from its sources.

    python3 tools/build.py

Reads   course/   the text of the course: settings.json, 00-intro.md and one file per part
        page/     the page: template, styles, scripts
        vendor/   KaTeX, the library that typesets the formulas
Writes  build/course.json   the course as data, exactly what the page shows
        build/index.html    the page: one self-contained file

The sources are checked first. If anything is wrong, the problems are listed with file and line, and nothing is written.
Python 3.8 or later is enough; no packages are needed. If Node.js is installed, every formula is also compiled with
KaTeX and the scripts of the page are checked for syntax. CLAUDE.md describes the format of the sources.
"""
import base64
import json
import re
import shutil
import subprocess
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSE, PAGE, KATEX, OUT = ROOT / "course", ROOT / "page", ROOT / "vendor" / "katex", ROOT / "build"
INTRO_FILE = "00-intro.md"
ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"]
ID = re.compile(r"[a-z]{2}\.[A-Za-z0-9]+")
KEYS = ("id", "kind", "tag", "graph label", "rests on", "also from", "stated", "status", "sources")
STATUS = {"established": 0, "hypothesis": 1, "speculation": 2}
# A tag that only repeats the kind of the idea is not shown again in the panel of the graph.
PLAIN_TAGS = {"definition", "postulate", "requirement", "experiment", "hypothesis", "example", "convention", "definitions"}
# How firm an idea is by its kind: 0 established, 1 hypothesis, 2 speculation. The other kinds (consequence, special case,
# summary) are as firm as the weakest idea they rest on.
OWN_STATUS = {"post": 0, "def": 0, "req": 0, "exp": 0, "hyp": 1, "spec": 2}
ROW = re.compile(r"\|.*\|")
ITEM = re.compile(r"\d+\. ")
MENTION = re.compile(r"\bParts? ([IVXL]+(?:(?:, | and | or | to )[IVXL]+)*)\b")

problems = []


def problem(where, text):
    problems.append(f"{where}: {text}")


def stop_if_problems():
    if problems:
        print(f"{len(problems)} problem(s) in the sources; nothing was written:")
        for p in problems:
            print("  -", p)
        sys.exit(1)


# ---------------------------------------------------------------- reading the sources

def parse_blocks(lines, file):
    """[(line number, line)] -> blocks: ['p', text] | ['f', tex] | ['ul', [items]] | ['ol', [items]] | ['tb', rows]."""
    out, i = [], 0
    while i < len(lines):
        no, ln = lines[i]
        at = f"{file}:{no}"
        if not ln.strip():
            i += 1
        elif ln.startswith("```"):
            j, tex = i + 1, []
            while j < len(lines) and not lines[j][1].startswith("```"):
                tex.append(lines[j][1])
                j += 1
            closed = j < len(lines) and lines[j][1] == "```"
            if not closed:
                problem(at, "the formula block that opens here is not closed: a line ``` is missing after the formula")
            if ln != "```math":
                problem(at, "a formula block opens with the line ```math")
            if not "\n".join(tex).strip():
                problem(at, "an empty formula")
            out.append(["f", "\n".join(tex).strip()])
            i = j + 1 if closed else j
        elif ln[0] in " \t":
            problem(at, "the line starts with a space; a paragraph, a list item and a table row each take one line and start at its beginning")
            i += 1
        elif ROW.fullmatch(ln):
            rows = []
            while i < len(lines) and ROW.fullmatch(lines[i][1]):
                cells = [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", lines[i][1][1:-1])]
                if not all(re.fullmatch(r":?-{3,}:?", c) for c in cells):      # the line | --- | --- | under the head row
                    rows.append(cells)
                i += 1
            if len({len(r) for r in rows}) > 1:
                problem(at, "the rows of this table have different numbers of cells; a bar inside a cell is written \\|")
            out.append(["tb", rows])
        elif ln.startswith("- "):
            items = []
            while i < len(lines) and lines[i][1].startswith("- "):
                items.append(lines[i][1][2:].strip())
                i += 1
            out.append(["ul", items])
        elif ITEM.match(ln):
            items = []
            while i < len(lines) and ITEM.match(lines[i][1]):
                items.append(ITEM.sub("", lines[i][1], count=1).strip())
                i += 1
            out.append(["ol", items])
        else:
            if ln.startswith("#"):
                problem(at, "a heading is '# ', '## ' or '### ' followed by text; to start a paragraph with #, put a backslash before it")
            out.append(["p", (ln[1:] if ln.startswith("\\") else ln).strip()])
            i += 1
    return out


def read_lines(path):
    return [ln.rstrip() for ln in path.read_text(encoding="utf-8").split("\n")]


def split_headings(path):
    """The lines of a file as (level, heading, line number, [(line number, line)]) groups; level 0 holds what stands before the first heading."""
    groups, fence = [(0, "", 0, [])], False
    for no, ln in enumerate(read_lines(path), 1):
        m = re.fullmatch(r"(#{1,3}) (.+)", ln)
        if ln.startswith("```"):
            fence = not fence if ln == "```" else True
        elif m and fence:
            fence = False                 # a formula block left open: parse_blocks reports it; the heading is still a heading
        if m and not fence:
            groups.append((len(m.group(1)), m.group(2).strip(), no, []))
        else:
            groups[-1][3].append((no, ln))
    return groups


def parse_intro(path):
    """The course title and subtitle precede the generated contents."""
    file = path.relative_to(ROOT).as_posix()
    groups = split_headings(path)
    if len(groups) != 2 or groups[1][0] != 1 or any(ln.strip() for _, ln in groups[0][3]):
        problem(file, "expected a single '# <title>' heading and one subtitle paragraph")
        return "", ""
    sub = parse_blocks(groups[1][3], file)
    if len(sub) != 1 or sub[0][0] != "p":
        problem(file, "the title is followed by one subtitle paragraph")
        return groups[1][1], ""
    return groups[1][1], sub[0][1]


def parse_idea(name, no, lines, file, kind_id):
    """'### name', the lines '- key: value' up to the first empty line, then the text."""
    at = f"{file}:{no}"
    meta, k = {}, 0
    while k < len(lines) and lines[k][1].strip():
        m = re.fullmatch(r"- ([a-z ]+): (.+)", lines[k][1])
        if not m or m.group(1) not in KEYS:
            problem(f"{file}:{lines[k][0]}", "expected '- key: value' with one of the keys " + ", ".join(KEYS)
                    + "; an empty line separates these lines from the text of the idea")
        elif m.group(1) in meta:
            problem(f"{file}:{lines[k][0]}", f"'{m.group(1)}' is given twice")
        else:
            meta[m.group(1)] = m.group(2).strip()
        k += 1
    r = {"id": meta.get("id", ""), "where": at, "b": parse_blocks(lines[k:], file), "tag": meta.get("tag", ""),
         "p": [], "forced": set(), "soft": [], "lead": False, "at": "", "status": None, "k": ""}
    if "sources" in meta:
        sources = []
        for link in meta["sources"].split(" · "):
            match = re.fullmatch(r'\[([^\]]+)\]\((https://[^\s"<>()]+)\)', link)
            if match:
                sources.append(list(match.groups()))
            else:
                problem(at, "each source must be a Markdown link with an HTTPS address")
        r["sources"] = sources
    if not ID.fullmatch(r["id"]):
        problem(at, f"'{name}' needs '- id: xx.name': two lower-case letters, a full stop, then letters and digits")
        r["id"] = r["id"] or f"?{no}"
    if meta.get("kind") not in kind_id:
        problem(at, f"'{name}' needs '- kind:' with one of: " + ", ".join(kind_id))
    else:
        r["k"] = kind_id[meta["kind"]]
    for token in [t.strip() for t in meta.get("rests on", "").split(",") if t.strip()]:
        forced = token.endswith("!")
        token = token.rstrip("!").strip()
        if not ID.fullmatch(token):
            problem(at, f"'rests on' lists identifiers separated by commas; '{token}' is not one")
        r["p"].append(token)
        if forced:
            r["forced"].add(token)
    for token in [t.strip() for t in meta.get("also from", "").split(",") if t.strip()]:
        if not ID.fullmatch(token):
            problem(at, f"'also from' lists identifiers separated by commas; '{token}' is not one")
        r["soft"].append(token)
    for p, n in Counter(r["p"] + r["soft"]).items():
        if n > 1 or p == r["id"]:
            problem(at, f"{r['id']} names {p} " + ("as its own prerequisite" if p == r["id"] else "twice"))
    stated = meta.get("stated")
    if stated == "in the lead":
        r["lead"] = True
    elif stated and re.fullmatch(r"inside " + ID.pattern, stated):
        r["at"] = stated[7:]
    elif stated:
        problem(at, "'stated' is 'in the lead' or 'inside <id of the idea directly above>'")
    if stated:                        # such an idea has no statement of its own in the notes, so it has only a label
        r["name"], r["l"] = "", name
        if "graph label" in meta or "tag" in meta:
            problem(at, "an idea with 'stated' has no name of its own in the notes, so it takes neither 'graph label' nor 'tag'")
    else:
        r["name"], r["l"] = name, meta.get("graph label", name)
    if "status" in meta:
        if meta["status"] not in STATUS:
            problem(at, "'status' is one of: " + ", ".join(STATUS))
        else:
            r["status"] = STATUS[meta["status"]]
    return r


def parse_part(path, index, kind_id):
    """A part: '# Part N. name', one paragraph that describes it, then '## section' with its lead and '### idea' blocks."""
    file = path.relative_to(ROOT).as_posix()
    groups = split_headings(path)
    part = {"name": "", "d": "", "secs": [], "file": file}
    if any(ln.strip() for _, ln in groups[0][3]):
        problem(file, "text before the first heading")
    if len(groups) < 2 or groups[1][0] != 1:
        problem(file, "the file opens with '# Part N. <name>'")
        return part
    if not re.fullmatch(r"\d\d-[a-z0-9-]+\.md", path.name) or int(path.name[:2]) != index + 1:
        problem(file, f"this is part {index + 1} by the order of the files, so its name starts with '{index + 1:02d}-'")
    m = re.fullmatch(r"Part ([IVXL]+)\. (.+)", groups[1][1])
    if not m or m.group(1) != ROMAN[index]:
        problem(f"{file}:{groups[1][2]}", f"this is part {index + 1} by the order of the files, so its heading is '# Part {ROMAN[index]}. <name>'; "
                "when parts change numbers, correct the mentions of them ('Part N') in the texts too")
    part["name"] = m.group(2) if m else groups[1][1]
    d = parse_blocks(groups[1][3], file)
    if len(d) != 1 or d[0][0] != "p":
        problem(f"{file}:{groups[1][2]}", "the heading of a part is followed by exactly one paragraph that says what the part covers")
    else:
        part["d"] = d[0][1]
    for level, text, no, lines in groups[2:]:
        if level == 1:
            problem(f"{file}:{no}", "a second '# ' heading: one file holds one part")
        elif level == 2:
            part["secs"].append({"t": text, "lead": parse_blocks(lines, file), "ideas": [], "where": f"{file}:{no}"})
        elif not part["secs"]:
            problem(f"{file}:{no}", "an idea before the first '## section'")
        else:
            part["secs"][-1]["ideas"].append(parse_idea(text, no, lines, file, kind_id))
    if not part["secs"]:
        problem(file, "a part needs at least one '## section'")
    return part


def load_sources():
    settings = json.loads((COURSE / "settings.json").read_text(encoding="utf-8"))
    area_of = {}
    for a in settings["areas"]:
        for prefix in a["prefixes"]:
            if prefix in area_of:
                problem("course/settings.json", f"the prefix '{prefix}' is listed in two areas")
            area_of[prefix] = a["id"]
    kind_id = {k["name"]: k["id"] for k in settings["kinds"]}
    title, sub = parse_intro(COURSE / INTRO_FILE)
    files = sorted(p for p in COURSE.glob("*.md") if p.name != INTRO_FILE)
    if not files or len(files) > len(ROMAN):
        problem("course/", f"expected 1 to {len(ROMAN)} part files beside {INTRO_FILE}")
    parts = [parse_part(p, i, kind_id) for i, p in enumerate(files[:len(ROMAN)])]
    return settings, area_of, title, sub, parts


# ---------------------------------------------------------------- the course as data

def first_text(blocks):
    return next((b[1] for b in blocks if b[0] == "p"), "")


def texts(blocks):
    for b in blocks:
        if b[0] == "p":
            yield b[1]
        elif b[0] in ("ul", "ol"):
            yield from b[1]
        elif b[0] == "tb":
            for row in b[1]:
                yield from row


def check_mentions(where, strings, n_parts):
    for t in strings:
        for m in MENTION.finditer(t):
            for num in re.findall(r"[IVXL]+", m.group(1)):
                if num not in ROMAN[:n_parts]:
                    problem(where, f"'{m.group(0)}': there is no Part {num}")


def derive(settings, area_of, title, sub, src):
    """Everything the page shows that is not written in the sources: numbers, direct links, status, counts."""
    nodes, secs, parts, order = [], [], [], {}
    forced, soft, status, where, rests = {}, set(), {}, {}, {}
    check_mentions(f"course/{INTRO_FILE}", [sub], len(src))
    for pi, P in enumerate(src):
        parts.append({"n": ROMAN[pi], "name": P["name"], "d": P["d"]})
        check_mentions(P["file"], [P["d"]], len(src))
        for k, S in enumerate(P["secs"]):
            ideas = S["ideas"]
            s = {"t": S["t"], "p": pi, "c": f"{ROMAN[pi]}.{k + 1}", "ids": [r["id"] for r in ideas]}
            check_mentions(S["where"], texts(S["lead"]), len(src))
            if not ideas:
                problem(S["where"], f"the section '{S['t']}' has no ideas")
            if ideas and ideas[0]["lead"]:
                s["lead_idea"] = ideas[0]["id"]
                if S["lead"]:
                    problem(S["where"], f"the lead of this section is the idea {ideas[0]['id']}, so no other text stands between the heading and that idea")
            elif S["lead"]:
                s["lead"] = S["lead"]
            prev_name = prev_id = ""
            for n_in_sec, r in enumerate(ideas):
                nid, at = r["id"], r["where"]
                if nid in order:
                    problem(at, f"the identifier {nid} is already used at {where[nid]}")
                    continue
                if nid[:2] not in area_of:
                    problem(at, f"{nid}: the prefix '{nid[:2]}' belongs to no area; add it to an area in course/settings.json")
                    continue
                for d in r["p"] + r["soft"]:
                    if d not in order:
                        problem(at, f"{nid} rests on {d}, which " + ("does not stand above it: an idea is stated only after everything it rests on"
                                                                     if any(d == x["id"] for Q in src for T in Q["secs"] for x in T["ideas"]) else "does not exist"))
                if r["lead"] and n_in_sec:
                    problem(at, f"{nid} is stated 'in the lead', so it is the first idea of its section")
                if r["at"] and (not nodes or nodes[-1]["id"] != r["at"]):
                    problem(at, f"{nid} is stated inside {r['at']}, so it stands directly below it")
                check_mentions(at, list(texts(r["b"])) + [r["tag"]], len(src))
                p = r["p"] + r["soft"]
                rests[nid] = set(p).union(*(rests.get(d, set()) for d in p))
                node = {"id": nid, "l": r["l"], "k": r["k"], "tr": area_of[nid[:2]], "p": p, "b": r["b"]}
                if r.get("sources"):
                    node["sources"] = r["sources"]
                if r["name"] and r["name"] != r["l"]:
                    node["nm"] = r["name"]
                if r["tag"]:
                    node["g"] = how = r["tag"]
                    if "the above" in how and "all of the above" not in how:
                        if prev_id not in rests[nid]:
                            problem(at, f"the tag of {nid} says 'the above', which is the idea directly above it in the section"
                                    + (f" ({prev_id}); list {prev_id} in 'rests on' or name the idea meant" if prev_id else "; there is none"))
                        how = how.replace("the above", "“" + prev_name + "”")
                    if how.lower() in PLAIN_TAGS:
                        how = ""
                    if how != r["tag"]:
                        node["hw"] = how          # the same tag for the panel of the graph, where nothing stands "above"
                if r["lead"]:
                    node["lead"] = 1
                if r["at"]:
                    node["at"] = r["at"]
                if r["name"]:
                    prev_name, prev_id = r["name"], nid
                forced[nid] = r["forced"]
                soft.update((d, nid) for d in r["soft"])
                if r["status"] is not None:
                    status[nid] = r["status"]
                where[nid] = at
                order[nid] = len(nodes)
                nodes.append(node)
            secs.append(s)
    stop_if_problems()

    # only the direct prerequisites stay: a link is dropped when another prerequisite already rests on its source
    anc = {}
    for n in nodes:
        a = set()
        for p in n["p"]:
            if (p, n["id"]) not in soft:
                a.add(p)
                a |= anc[p]
        anc[n["id"]] = a
    dropped = 0
    for n in nodes:
        keep = [p for p in n["p"] if p in forced[n["id"]] or (p, n["id"]) in soft
                or not any(p in anc[q] for q in n["p"] if q != p and (q, n["id"]) not in soft)]
        dropped += len(n["p"]) - len(keep)
        n["p"] = keep
    level = {}
    for n in nodes:
        level[n["id"]] = 1 + max((level[p] for p in n["p"]), default=-1)

    # how firm the ground is; "on" names the nearest hypotheses or speculations that decide it
    lv, on = {}, {}
    for n in nodes:
        i = n["id"]
        if i in status:
            lv[i], on[i] = status[i], []
        elif n["k"] in OWN_STATUS:
            lv[i] = OWN_STATUS[n["k"]]
            on[i] = [i] if lv[i] else []
        else:
            lv[i] = max((lv[p] for p in n["p"]), default=0)
            on[i] = sorted({q for p in n["p"] if lv[p] == lv[i] for q in on[p]}, key=lambda q: order[q]) if lv[i] else []
            if lv[i]:
                n["on"] = on[i]
        if lv[i]:
            n["lv"] = lv[i]
    used = Counter(p for n in nodes for p in n["p"])
    stats = {"nodes": len(nodes), "edges": sum(len(n["p"]) for n in nodes), "depth": max(level.values()) + 1,
             "roots": sum(1 for n in nodes if not n["p"]), "sinks": sum(1 for n in nodes if not used[n["id"]])}
    by_id = {n["id"]: n for n in nodes}
    for s in secs:
        if first_text(s.get("lead", [])):
            s["d"] = first_text(s["lead"])
        else:
            labels = [by_id[i]["l"] for i in s["ids"]]
            s["d"] = "; ".join(labels[:4]) + ("; …" if len(labels) > 4 else "")
    course = {"title": title, "sub": sub, "nodes": nodes,
              "tracks": [{"id": a["id"], "name": a["name"], "short": a["short"]} for a in settings["areas"]],
              "kinds": [{"id": k["id"], "name": k["name"], "pl": k["plural"], "what": k["what"]} for k in settings["kinds"]],
              "stats": stats, "parts": parts, "secs": secs}
    report = (f"course: {stats['nodes']} ideas, {stats['edges']} links ({dropped} implied links dropped), {len(parts)} parts, {len(secs)} sections, "
              f"longest chain {stats['depth']}, {stats['sinks']} ideas that nothing rests on\n"
              "status: " + ", ".join(f"{sum(1 for n in nodes if n.get('lv', 0) == v)} {name}" for name, v in STATUS.items())
              + f" ({sum(1 for n in nodes if 'on' in n)} of them inherit it)")
    return course, report


# ---------------------------------------------------------------- the page

def data_lines(g):
    """The data as it stands in the page: one idea per line, one section per line, so that the page can be read in parts."""
    def d(v):
        return json.dumps(v, ensure_ascii=False, separators=(",", ":"))
    rows = []
    for k, v in g.items():
        if isinstance(v, list) and v and all(isinstance(x, dict) for x in v) and len(d(v)) > 4000:
            rows.append(d(k) + ":[\n" + ",\n".join(d(x) for x in v) + "\n]")
        else:
            rows.append(d(k) + ":" + d(v))
    text = "{\n" + ",\n".join(rows) + "\n}"
    assert json.loads(text) == g
    return text.replace("</", "<\\/")


def katex_parts():
    """KaTeX for a page that needs nothing from the network for its formulas: the script, and the style sheet with its fonts inside."""
    version = (KATEX / "VERSION").read_text(encoding="utf-8").strip()
    licence = (KATEX / "LICENSE").read_text(encoding="utf-8").strip()
    js = (KATEX / "katex.min.js").read_text(encoding="utf-8").strip()
    css = (KATEX / "katex.min.css").read_text(encoding="utf-8").strip()
    assert "*/" not in licence and all(bad not in js.lower() for bad in ("</script", "<!--", "<script")) and "</style" not in css.lower()
    fonts = []

    def font(m):
        name = re.search(r"url\(fonts/([A-Za-z0-9_-]+)\.woff2\)", m.group(0)).group(1)
        fonts.append(name)
        return ("src:url(data:font/woff2;base64," + base64.b64encode((KATEX / "fonts" / f"{name}.woff2").read_bytes()).decode("ascii")
                + ') format("woff2")')

    css = re.sub(r"src:url\(fonts/[^}]*?(?=[;}])", font, css)
    assert len(fonts) == css.count("@font-face") and "url(fonts/" not in css, fonts
    note = f"KaTeX {version} (https://katex.org), the library that typesets the formulas, with its style sheet and fonts.\n\n{licence}"
    return {"KATEX_VERSION": version, "KATEX_NOTE": note, "KATEX_CSS": css, "KATEX_JS": js}


def embed_text_fonts(css):
    """Keep the text fonts and their licence with the offline page."""
    fonts = ROOT / "vendor" / "fonts"
    licence = (fonts / "LICENSE").read_text(encoding="utf-8").strip()

    def font(match):
        data = (fonts / match.group(1)).read_bytes()
        return "url(data:font/woff;base64," + base64.b64encode(data).decode("ascii") + ")"

    css = re.sub(r"url\(\.\./vendor/fonts/([A-Za-z0-9_-]+\.woff)\)", font, css)
    return f"/*\n{licence}\n*/\n{css}"


def build_page(course):
    def read(name):
        return (PAGE / name).read_text(encoding="utf-8").rstrip("\n")
    title = course["title"].replace("&", "&amp;").replace("<", "&lt;")
    fill = {"TITLE": title, "STYLE": embed_text_fonts(read("style.css")), "DATA": data_lines(course), "VIEWER": read("viewer.js"), "ROUTER": read("router.js")}
    fill.update(katex_parts())
    for name in ("STYLE", "VIEWER", "ROUTER"):
        closing = "</style" if name == "STYLE" else "</script"
        assert closing not in fill[name].lower(), f"page/{name.lower()}: the text {closing} would end the block it stands in"
    template = read("page.html")
    missing = set(fill) ^ set(re.findall(r"\{\{([A-Z_]+)\}\}", template))
    assert not missing, f"page/page.html and tools/build.py disagree about the placeholders {sorted(missing)}"
    return re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: fill[m.group(1)], template) + "\n"


def run_node(args):
    """Run a check with Node.js; None when Node.js is not installed."""
    node = shutil.which("node")
    if not node:
        return None
    return subprocess.run([node] + args, capture_output=True, text=True, cwd=ROOT)


def main():
    course, report = derive(*load_sources())
    OUT.mkdir(exist_ok=True)
    data = OUT / "course.json"
    data.write_text(json.dumps(course, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(report)
    checks = [("tools/check_formulas.js", ["tools/check_formulas.js", str(data)])] + [(f"page/{f}", ["--check", f"page/{f}"]) for f in ("viewer.js", "router.js")]
    for name, args in checks:
        done = run_node(args)
        if done is None:
            print("NOT CHECKED: Node.js is not installed, so the formulas were not compiled and the scripts of the page were not parsed.")
            print("             Run the build again where Node.js is available before publishing.")
            break
        if done.returncode:
            (OUT / "index.html").unlink(missing_ok=True)
            print((done.stdout + done.stderr).strip())
            print(f"{name} failed; the page was not written.")
            sys.exit(1)
        if done.stdout.strip():
            print(done.stdout.strip())
    page = build_page(course)
    (OUT / "index.html").write_text(page, encoding="utf-8")
    print(f"page: build/index.html, {len(page.encode('utf-8')):,} bytes")


if __name__ == "__main__":
    main()
