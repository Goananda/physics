#!/usr/bin/env python3
"""Open the built page in a browser and check that it works.

    python3 tools/test_page.py [--shots DIR]

Needs Playwright (pip install playwright) and Chromium or Chrome: the first one found among $CHROME, google-chrome,
chromium, chromium-browser on PATH is used, otherwise the browser that `python3 -m playwright install chromium` gives.
Run tools/build.py first. The checks pick their ideas and sections from build/course.json, so they follow the course
as it changes. They take two to three minutes; the exit code is 0 only if every check passed.

What is checked: the notes show every idea and every formula; on the graph no arrow points up and no nodes overlap, in both
layouts and after dragging; every mark leads to its node and back; the addresses (#i-…, #g-…, #s…, #p…) work when the page
is opened as a file, served over http and placed in a sandboxed frame, the way a hosted page is shown.
"""
import functools
import http.server
import json
import os
import shutil
import sys
import tempfile
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PAGE = ROOT / "build" / "index.html"
SHOTS = Path(sys.argv[sys.argv.index("--shots") + 1]).resolve() if "--shots" in sys.argv else None
course = json.loads((ROOT / "build" / "course.json").read_text(encoding="utf-8"))
NODES, SECS, PARTS = course["nodes"], course["secs"], course["parts"]
N_FORMULAS = sum(1 for n in NODES for b in n["b"] if b[0] == "f") + sum(1 for s in SECS for b in s.get("lead", []) if b[0] == "f")
REGULAR = [n["id"] for n in NODES if not n.get("at") and not n.get("lead")]       # ideas with a statement of their own in the notes
hid = lambda i: i.replace(".", "-")                                                # an idea in an address
A = REGULAR[len(REGULAR) // 2]
B = [REGULAR[len(REGULAR) // 4], REGULAR[len(REGULAR) // 3], REGULAR[2 * len(REGULAR) // 3]]
C, D, LAST = REGULAR[len(REGULAR) // 5], REGULAR[3 * len(REGULAR) // 5], REGULAR[-1]
used = {}
for n in NODES:
    for p in n["p"]:
        used[p] = used.get(p, 0) + 1
DRAG = max((n for n in NODES if n["id"] in REGULAR and n["p"] and used.get(n["id"])), key=lambda n: len(n["p"]) + used[n["id"]])["id"]
S_MID, S_EARLY, S_LAST, P_LAST = len(SECS) // 2 + 1, min(5, len(SECS)), len(SECS), len(PARTS)   # numbers as in the addresses #s… and #p…

failed, errors = [], []


def check(name, ok, detail=""):
    print(("  ok    " if ok else "  FAIL  ") + name + ("" if ok else f"   {detail}"))
    if not ok:
        failed.append(name)


def near_top(r):
    """The place stands under the bar at the top of the window; or the page is scrolled to its end and the place is in view."""
    return r is not None and (40 <= r["top"] <= 90 or (r["end"] and 0 <= r["top"] < r["h"]))


GRAPH_CHECK = """() => { const P = {}, H = {}, W = {};
  document.querySelectorAll('#gvNodes .node').forEach(g => { const m = /translate\\(([-\\d.]+),([-\\d.]+)\\)/.exec(g.getAttribute('transform')); const b = g.getBBox(); P[g.dataset.id] = [+m[1], +m[2]]; H[g.dataset.id] = b.height; W[g.dataset.id] = b.width; });
  let up = 0, overlaps = 0; const ids = Object.keys(P);
  GRAPH.nodes.forEach(n => n.p.forEach(q => { if (P[q][1] + H[q] / 2 > P[n.id][1] - H[n.id] / 2) up++; }));
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++){ const a = ids[i], b = ids[j];
    if (Math.abs(P[a][0] - P[b][0]) < (W[a] + W[b]) / 2 - 1 && Math.abs(P[a][1] - P[b][1]) < (H[a] + H[b]) / 2 - 1) overlaps++; }
  return {nodes: ids.length, edges: document.querySelectorAll('#gvEdges path').length, up, overlaps}; }"""
STATE = """() => ({hash: location.hash, href: location.href, gv: !document.querySelector('#gv').hidden,
  sel: (document.querySelector('#gvNodes .node.sel') || {dataset: {}}).dataset.id || null, y: Math.round(scrollY), alive: window.__alive, title: document.title})"""
TOP = """id => { const a = document.getElementById(id); if (!a) return null; const t = a.closest('[data-ideas]') || a;
  return {top: Math.round(t.getBoundingClientRect().top), end: scrollY + innerHeight >= document.documentElement.scrollHeight - 2, h: innerHeight}; }"""


def launch(p):
    exe = os.environ.get("CHROME") or next((w for w in map(shutil.which, ("google-chrome", "chromium", "chromium-browser")) if w), None)
    return p.chromium.launch(executable_path=exe, args=["--no-sandbox"]) if exe else p.chromium.launch(args=["--no-sandbox"])


def new_page(browser, tag, width=1500, height=950, scheme="light"):
    page = browser.new_context(viewport={"width": width, "height": height}, color_scheme=scheme).new_page()
    page.on("pageerror", lambda e: errors.append(f"{tag}: {str(e)[:200]}"))
    page.on("console", lambda m: errors.append(f"{tag}, console: {m.text[:200]}") if m.type == "error" and "ERR_" not in m.text else None)
    page.route("https://**/*", lambda r: r.abort())      # verify the page offline
    return page


def shot(page, name):
    if SHOTS:
        SHOTS.mkdir(parents=True, exist_ok=True)
        page.screenshot(path=str(SHOTS / name))


def notes_and_graph(browser, url):
    print("the notes and the graph")
    page = new_page(browser, "notes")
    page.goto(url)
    page.wait_for_selector("#bvBody .chap", timeout=20000)
    r = page.evaluate("""async () => { await document.fonts.ready; const B = document.querySelector('#bvBody');
      const ids = new Set([...B.querySelectorAll('.imark')].map(a => a.id.slice(2)));
      const right = document.querySelector('#bv .wrap').getBoundingClientRect().right + 1;
      return {sections: B.querySelectorAll('.chap').length, parts: B.querySelectorAll('.part').length, marks: ids.size,
        missing: GRAPH.nodes.filter(n => !ids.has(hid(n.id))).map(n => n.id), formulas: B.querySelectorAll('.tex').length, typeset: B.querySelectorAll('.tex.done').length,
        scrolling: [...B.querySelectorAll('.tex')].filter(l => l.scrollWidth > l.clientWidth + 1).length,
        past: [...B.querySelectorAll('.st, .sl, .tex, .tbwrap')].filter(e => e.getBoundingClientRect().right > right).length,
        gvHidden: document.querySelector('#gv').hidden, title: document.title}; }""")
    check("the notes show every part and section", r["parts"] == len(PARTS) and r["sections"] == len(SECS), r)
    check("every idea has its mark in the notes", r["marks"] == len(NODES) and not r["missing"], r["missing"][:5])
    check("every formula is typeset", r["formulas"] == r["typeset"] == N_FORMULAS, f"{r['typeset']} of {r['formulas']} typeset, {N_FORMULAS} in the course")
    check("no formula is wider than the column", r["scrolling"] == 0 and r["past"] == 0, f"{r['scrolling']} formula lines scroll, {r['past']} blocks stick out")
    check("the title of the page is the title of the course", r["title"] == course["title"] and r["gvHidden"], r["title"])
    shot(page, "notes-top.png")
    links = page.locator('#toc li a').evaluate_all("links => links.map(a => a.hash)")
    check("contents link to every section in order", links == [f"#s{i + 1}" for i in range(len(SECS))], links)
    check("the notes contain no illustrations", page.locator("#bvBody figure, #bvBody canvas, #bvBody img, #bvBody svg:not(.katex svg)").count() == 0)
    # an idea in the notes -> its node on the graph -> back to the idea
    page.evaluate("h => { location.hash = h; }", "i-" + hid(A))
    page.wait_for_timeout(500)
    shot(page, "notes-idea.png")
    page.click("a#i-" + hid(A))
    page.wait_for_selector("#gvNodes .node.sel", timeout=20000)
    page.wait_for_timeout(1200)
    s = page.evaluate(STATE)
    check("a mark in the notes opens its node on the graph", s["gv"] and s["sel"] == A and s["hash"] == "#g-" + hid(A) and s["title"] != course["title"], s)
    shot(page, "graph-node.png")
    g = page.evaluate(GRAPH_CHECK)
    check("layout 'By the notes': all nodes and links are drawn", g["nodes"] == len(NODES) and g["edges"] == course["stats"]["edges"], g)
    check("layout 'By the notes': no arrow points up, no nodes overlap", g["up"] == 0 and g["overlaps"] == 0, g)
    page.click("#gvPanel [data-read]")
    page.wait_for_timeout(600)
    s = page.evaluate(STATE)
    top = page.evaluate(TOP, "i-" + hid(A))
    flash = page.evaluate("id => document.getElementById(id).closest('[data-ideas]').classList.contains('flash')", "i-" + hid(A))
    check("'Read in the notes' leads back to the statement", not s["gv"] and s["hash"] == "#i-" + hid(A) and near_top(top) and flash and s["title"] == course["title"], [s, top, flash])
    page.click(f"h2#s{S_MID} + .pmeta .pm-graph")
    page.wait_for_timeout(1500)
    s = page.evaluate(STATE)
    check("'Graph' under a section heading opens the graph by the notes", s["gv"] and page.evaluate("() => document.querySelector('#gvLyBook').getAttribute('aria-pressed')") == "true", s)
    shot(page, "graph-section.png")
    page.click("#gvLyLayers")
    page.wait_for_timeout(1800)
    g = page.evaluate(GRAPH_CHECK)
    check("layout 'Layers': no arrow points up, no nodes overlap", g["nodes"] == len(NODES) and g["up"] == 0 and g["overlaps"] == 0, g)
    shot(page, "graph-layers.png")
    page.click("#gvLyBook")
    page.wait_for_timeout(1800)
    page.click("#gv [data-view=book]")
    page.wait_for_timeout(400)
    s = page.evaluate(STATE)
    check("the switch returns to the notes", not s["gv"] and s["hash"] == "", s)
    bad = page.evaluate("""() => GRAPH.nodes.filter(n => { const a = document.getElementById('i-' + hid(n.id));
      return !a || a.getAttribute('href') !== '#g-' + hid(n.id) || !/^[A-Za-z0-9-]+$/.test(a.id); }).map(n => n.id)""")
    check("every mark has an address made of letters, digits and hyphens", not bad, bad[:5])
    page.click("#bv [data-theme-set=dark]")
    page.evaluate("n => document.getElementById('p' + n).scrollIntoView()", P_LAST)
    page.wait_for_timeout(300)
    check("the dark theme switches on", page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "dark")
    shot(page, "notes-dark.png")
    page.context.close()

    print("a narrow screen")
    page = new_page(browser, "narrow", 420, 860)
    page.goto(url + "#i-" + hid(C))
    page.wait_for_selector("#bvBody .chap", timeout=20000)
    page.wait_for_timeout(700)
    w = page.evaluate("() => [document.documentElement.scrollWidth, innerWidth]")
    check("a link to an idea opens the notes at that idea", near_top(page.evaluate(TOP, "i-" + hid(C))), page.evaluate(TOP, "i-" + hid(C)))
    check("the notes fit a narrow screen", w[0] == w[1], w)
    shot(page, "narrow-notes.png")
    page.goto(url + "#g-" + hid(D))
    page.wait_for_selector("#gvNodes .node.sel", timeout=20000)
    page.wait_for_timeout(900)
    s = page.evaluate(STATE)
    check("a link to a node opens the graph at that node", s["gv"] and s["sel"] == D, s)
    shot(page, "narrow-graph.png")
    page.context.close()

    print("dragging and switching")
    page = new_page(browser, "drag")
    count_up = """() => { let up = 0; const P = {}, H = {}; document.querySelectorAll('#gvNodes .node').forEach(g => { const m = /translate\\(([-\\d.]+),([-\\d.]+)\\)/.exec(g.getAttribute('transform')); P[g.dataset.id] = +m[2]; H[g.dataset.id] = g.getBBox().height; });
      GRAPH.nodes.forEach(n => n.p.forEach(q => { if (P[q] + H[q] / 2 > P[n.id] - H[n.id] / 2) up++; })); return up; }"""
    for button, layout in (("gvLyLayers", "Layers"), ("gvLyBook", "By the notes")):
        page.goto(url + "#g-" + hid(DRAG))
        page.wait_for_selector("#gvNodes .node.sel", timeout=20000)
        page.click("#" + button)
        page.wait_for_timeout(1700)
        page.evaluate("id => window.GraphApp.open(id)", DRAG)
        page.wait_for_timeout(900)
        sel = f"#gvNodes .node[data-id='{DRAG}']"
        before = page.evaluate("s => document.querySelector(s).getAttribute('transform')", sel)
        box = page.locator(sel).bounding_box()
        x, y = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x + 90, y + 260, steps=8)
        page.mouse.up()
        page.wait_for_timeout(300)
        moved = page.evaluate("s => document.querySelector(s).getAttribute('transform')", sel) != before
        up = page.evaluate(count_up)
        page.click("#gvReset")
        page.wait_for_timeout(1200)
        back = page.evaluate("s => document.querySelector(s).getAttribute('transform')", sel) == before
        check(f"layout '{layout}': a dragged node moves, never above what it rests on, and 'Reset layout' puts it back", moved and up == 0 and back, [moved, up, back])
    page.evaluate("() => { try { localStorage.clear(); } catch (e) {} }")
    page.goto(url)
    page.wait_for_selector("#bvBody .chap", timeout=20000)
    page.evaluate("n => document.getElementById('s' + n).scrollIntoView()", S_MID)
    page.wait_for_timeout(300)
    y0 = page.evaluate("() => Math.round(scrollY)")
    page.click("#bv [data-view=graph]")
    page.wait_for_timeout(2500)
    heads = page.evaluate("() => [...document.querySelectorAll('#gvHeads .nbsn')].filter(t => { const r = t.getBoundingClientRect(); return r.top > 100 && r.top < 420; }).map(t => t.textContent)")
    check("from the middle of the notes the graph opens on the section being read", SECS[S_MID - 1]["c"] in heads, [SECS[S_MID - 1]["c"], heads])
    page.click("#gv [data-view=book]")
    page.wait_for_timeout(500)
    check("and the notes come back at the same place", page.evaluate("() => Math.round(scrollY)") == y0)
    page.context.close()


def frame_of(page):
    page.frame_locator("#f").locator("#bvBody .chap").first.wait_for(timeout=20000)
    return [f for f in page.frames if f != page.main_frame][0], page.frame_locator("#f")


def sandboxed_file(browser, tmp):
    print("in a sandboxed frame, opened as a file (no storage)")
    page = new_page(browser, "framed file", 1280, 800, "dark")
    page.goto("file://" + str(tmp / "wrap.html"))
    fr, loc = frame_of(page)
    loc.locator("a#i-" + hid(A)).click()
    page.wait_for_timeout(2200)
    s = fr.evaluate(STATE)
    storage = fr.evaluate("() => { try { localStorage.getItem('x'); return 'works'; } catch (e) { return 'throws'; } }")
    check("a mark opens its node", s["gv"] and s["sel"] == A and s["hash"] == "#g-" + hid(A), [s, storage])
    loc.locator("#gvPanel [data-read]").click()
    page.wait_for_timeout(700)
    s = fr.evaluate(STATE)
    check("the node leads back to the statement", not s["gv"] and s["hash"] == "#i-" + hid(A) and near_top(fr.evaluate(TOP, "i-" + hid(A))), s)
    loc.locator("#bv [data-view=graph]").click()
    page.wait_for_timeout(1500)
    g = fr.evaluate(STATE)
    loc.locator("#gv [data-view=book]").click()
    page.wait_for_timeout(500)
    s = fr.evaluate(STATE)
    check("the switch between the notes and the graph works", g["gv"] and g["hash"] == "#g" and not s["gv"], [g, s])
    shot(page, "framed.png")
    page.context.close()


def served(name, page, fr, loc):
    """The page served over http: every address is a real change of location.hash, which the frame around a hosted page follows."""
    print(name)
    loc.locator("#bvBody .chap").first.wait_for(timeout=20000)
    fr.evaluate("() => { window.__alive = 'yes'; }")
    s = fr.evaluate(STATE)
    check("the page opens on the notes", not s["gv"] and s["hash"] == "", s)
    loc.locator(f'.toc a[href="#s{S_EARLY}"]').first.click()
    page.wait_for_timeout(500)
    s = fr.evaluate(STATE)
    check("a line of the contents leads to its section", s["hash"] == f"#s{S_EARLY}" and near_top(fr.evaluate(TOP, f"s{S_EARLY}")), s)
    fr.evaluate("id => document.getElementById(id).scrollIntoView({block: 'center'})", "i-" + hid(A))
    page.wait_for_timeout(200)
    loc.locator("a#i-" + hid(A)).click()
    loc.locator("#gvNodes .node.sel").wait_for(timeout=20000)
    page.wait_for_timeout(1500)
    s = fr.evaluate(STATE)
    check("a mark opens its node and the address follows", s["gv"] and s["sel"] == A and s["hash"] == "#g-" + hid(A), s)
    h1 = fr.evaluate("() => history.length")
    seq = []
    for nid in B:
        fr.evaluate("id => window.GraphApp.open(id)", nid)
        page.wait_for_timeout(900)
        s = fr.evaluate(STATE)
        seq.append([s["hash"], s["sel"]])
    grew = fr.evaluate("() => history.length") - h1
    check("the address follows the node selected, and the history does not grow", seq == [["#g-" + hid(i), i] for i in B] and grew == 0, [seq, grew])
    loc.locator("#gvPanel [data-read]").click()
    page.wait_for_timeout(800)
    s = fr.evaluate(STATE)
    y_notes = s["y"]
    check("the node leads back to the statement", not s["gv"] and s["hash"] == "#i-" + hid(B[-1]) and near_top(fr.evaluate(TOP, "i-" + hid(B[-1]))), s)
    loc.locator("#bv [data-view=graph]").click()
    page.wait_for_timeout(1500)
    g = fr.evaluate(STATE)
    loc.locator("#gv [data-view=book]").click()
    page.wait_for_timeout(600)
    s = fr.evaluate(STATE)
    check("the switch: the graph is #g, the notes have no # in the address and come back at the same place",
          g["gv"] and g["hash"] == "#g" and not s["gv"] and "#" not in s["href"] and abs(s["y"] - y_notes) < 3, [g, s])
    back = []
    for _ in range(3):
        page.evaluate("() => history.back()")
        page.wait_for_timeout(900)
        s = fr.evaluate(STATE)
        back.append([s["hash"], s["gv"]])
    page.evaluate("() => history.forward()")
    page.wait_for_timeout(900)
    s = fr.evaluate(STATE)
    want = [["#g", True], ["#i-" + hid(B[-1]), False], ["#g-" + hid(B[-1]), True]]
    check("Back and Forward of the browser go through the views", back == want and [s["hash"], s["gv"]] == want[1], [back, s])
    # the address changed from outside, as the frame around a hosted page does it
    for h, graph, sel, top in ((f"g-{hid(LAST)}", True, LAST, None), (f"i-{hid(C)}", False, None, "i-" + hid(C)), (f"s{S_LAST}", False, None, f"s{S_LAST}"),
                               (f"g-s{S_MID}", True, None, None), (f"p{P_LAST}", False, None, f"p{P_LAST}"), (f"i-{hid(D)}", False, None, "i-" + hid(D)),
                               (f"g-{hid(D)}", True, D, None), ("g", True, None, None), ("", False, None, None)):
        fr.evaluate("h => { location.hash = h; }", h)
        page.wait_for_timeout(1300)
        s = fr.evaluate(STATE)
        ok = s["gv"] == graph and (sel is None or s["sel"] == sel) and (top is None or near_top(fr.evaluate(TOP, top)))
        check((f"the address #{h}" if h else "an empty address") + " set from outside shows " + ("the graph" if graph else "the notes"), ok, [s, fr.evaluate(TOP, top) if top else None])
    check("the page was never reloaded on the way", fr.evaluate("() => window.__alive") == "yes")
    names = fr.evaluate("""() => {
      const names = new Set([...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)));
      GRAPH.nodes.forEach(n => { names.add('g-' + hid(n.id)); names.add('i-' + hid(n.id)); });
      const kept = /^(settings|sidebar|customize|upgrade|downloads|comment-.*)$/, ids = new Set(GRAPH.nodes.map(n => hid(n.id))), bad = [], dead = [];
      names.forEach(h => {
        if (!/^[A-Za-z0-9-]+$/.test(h) || kept.test(h)) bad.push(h);
        if (h === 'g') return;
        if (h.indexOf('g-') === 0){ const t = h.slice(2); if (!ids.has(t) && !/^s\\d+$/.test(t)) dead.push(h); }
        else if (!document.getElementById(h)) dead.push(h);
      });
      const dup = [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i);
      return {count: names.size, bad, dead, dup: dup.slice(0, 5)}; }""")
    check("every address the page can produce is made of letters, digits and hyphens and leads somewhere", not names["bad"] and not names["dead"] and not names["dup"], names)


def main():
    if not PAGE.exists():
        sys.exit("build/index.html is missing: run python3 tools/build.py first")
    tmp = Path(tempfile.mkdtemp(prefix="course-page-"))
    shutil.copy(PAGE, tmp / "index.html")
    frame = '<!DOCTYPE html><title>frame</title><body style="margin:0"><iframe id="f" sandbox="allow-scripts" src="%s" style="border:0;width:1280px;height:800px"></iframe></body>'
    (tmp / "wrap.html").write_text(frame % "index.html", encoding="utf-8")
    (tmp / "wrap-node.html").write_text(frame % ("index.html#g-" + hid(LAST)), encoding="utf-8")

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(tmp)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}/"
    try:
        with sync_playwright() as p:
            browser = launch(p)
            notes_and_graph(browser, "file://" + str(tmp / "index.html"))
            sandboxed_file(browser, tmp)
            page = new_page(browser, "served", 1280, 800)
            page.goto(base + "index.html")
            served("served over http", page, page.main_frame, page)
            page.context.close()
            page = new_page(browser, "served, framed", 1280, 800)
            page.goto(base + "wrap.html")
            fr, loc = frame_of(page)
            served("served over http, in a sandboxed frame", page, fr, loc)
            shot(page, "served-framed.png")
            page.context.close()
            print("opened at an address")
            for h, graph, sel in ((f"g-{hid(LAST)}", True, LAST), (f"i-{hid(LAST)}", False, None), (f"s{S_LAST}", False, None), (f"p{P_LAST}", False, None),
                                  (f"g-s{S_MID}", True, None), ("g", True, None)):
                page = new_page(browser, "opened at #" + h, 1280, 800)
                page.goto(base + "index.html#" + h)
                page.locator("#bvBody .chap").first.wait_for(timeout=20000)
                page.wait_for_timeout(2500)
                s = page.evaluate(STATE)
                top = page.evaluate(TOP, h) if not graph else None
                check(f"#{h} opens " + ("the graph" if graph else "the notes at that place"), s["gv"] == graph and (sel is None or s["sel"] == sel) and (graph or near_top(top)), [s, top])
                page.context.close()
            page = new_page(browser, "framed, opened at a node", 1280, 800)
            page.goto(base + "wrap-node.html")
            page.frame_locator("#f").locator("#gvNodes .node.sel").wait_for(timeout=20000)
            page.wait_for_timeout(1500)
            s = [f for f in page.frames if f != page.main_frame][0].evaluate(STATE)
            check("a frame opened at a node shows that node", s["gv"] and s["sel"] == LAST, s)
            page.context.close()
            browser.close()
    finally:
        server.shutdown()
        shutil.rmtree(tmp, ignore_errors=True)
    check("no errors in the console of the page", not errors, errors[:6])
    print(f"\n{len(failed)} check(s) FAILED" if failed else "\nall checks passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
