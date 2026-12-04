#!/usr/bin/env python3
"""Open the built chapter in a browser and check that the page and its figures work.

    python3 textbook/01-state-and-law/checks/test_chapter.py [--shots DIR]

Needs Playwright (pip install playwright) and Chromium or Chrome: the first one found among $CHROME, google-chrome,
chromium, chromium-browser on PATH is used, otherwise the browser that `python3 -m playwright install chromium` gives.
Run textbook/tools/build.mjs first. The chapter is opened as a file. KaTeX, which the chapter takes from a CDN, is served
from vendor/katex and the text fonts are left out, so the checks need no network. They take about two minutes; the
exit code is 0 only if every check passed.

What is checked: every figure is drawn and every formula is typeset, in a wide and in a narrow window, with nothing wider
than the window; every control of every figure can be used without an error; an action taken while a step is still being
animated takes effect at once (figures 3, 4, 7, 8, 10); an arrow of figure 7 can be moved by dragging it, by dragging the
circle it leaves and by two clicks or two taps, also in a browser that cannot capture the pointer; the buttons that go
back restore what their names say (figures 3, 4, 10, 11); the figures behave the same when the reader's system asks for
reduced motion. With --shots DIR a picture of every figure is saved there, in the light and in the dark theme.
"""
import os
import re
import shutil
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHAPTER = Path(__file__).resolve().parent.parent
PAGE = CHAPTER / "index.html"
KATEX = CHAPTER.parent.parent / "vendor" / "katex" / "katex.min.js"
SHOTS = Path(sys.argv[sys.argv.index("--shots") + 1]).resolve() if "--shots" in sys.argv else None
NBSP = chr(160)

failed, errors = [], []


def check(name, ok, detail=""):
    print(("  ok    " if ok else "  FAIL  ") + name + ("" if ok else f"   {detail}"))
    if not ok:
        failed.append(name)


def same(name, got, want):
    check(name, got == want, f"got {got!r}, expected {want!r}")


def launch(p):
    exe = os.environ.get("CHROME") or next((w for w in map(shutil.which, ("google-chrome", "chromium", "chromium-browser")) if w), None)
    return p.chromium.launch(executable_path=exe, args=["--no-sandbox"]) if exe else p.chromium.launch(args=["--no-sandbox"])


def new_page(browser, tag, width=1100, height=900, scheme="light", script=None, **context):
    """A page with the chapter open in it, its formulas typeset and its figures drawn."""
    ctx = browser.new_context(viewport={"width": width, "height": height}, color_scheme=scheme, **context)
    katex = KATEX.read_bytes()

    def outside(route):                      # nothing leaves the machine: KaTeX comes from vendor/, the text fonts are left out
        url = route.request.url
        if url.endswith("/katex.min.js"):
            route.fulfill(status=200, content_type="text/javascript", body=katex)
        elif "fonts.googleapis.com" in url:
            route.fulfill(status=200, content_type="text/css", body="")
        else:
            route.abort()

    ctx.route(re.compile(r"^https?://"), outside)
    page = ctx.new_page()
    if script:
        page.add_init_script(script)
    page.on("console", lambda m: m.type == "error" and errors.append(f"{tag}: {m.text[:300]}"))
    page.on("pageerror", lambda e: errors.append(f"{tag}: uncaught: {str(e)[:300]}"))
    page.goto(PAGE.as_uri(), wait_until="load")
    page.wait_for_function("document.fonts.status === 'loaded' && !document.documentElement.classList.contains('math-wait')"
                           " && [...document.querySelectorAll('[data-w]')].every(e => e.childElementCount > 0)", timeout=15000)
    page.wait_for_timeout(400)
    return page


def fig(page, n):
    f = page.locator(f"#fig-{n}")
    f.scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    return f


def button(page, n, text):
    return page.locator(f"#fig-{n}").get_by_role("button", name=text, exact=True)


def node(page, n, i):
    """The circle of state number i in the diagram of figure n."""
    return page.locator(f"#fig-{n} svg.gs g.nd").nth(i)


def centre(locator):
    b = locator.bounding_box()
    return b["x"] + b["width"] / 2, b["y"] + b["height"] / 2


def current(page, n):
    """The states that the diagram of figure n marks as the present one."""
    return page.evaluate(f"[...document.querySelectorAll('#fig-{n} svg.gs g.nd')].map((g, i) => g.classList.contains('cur') ? i : -1).filter(i => i >= 0)")


def last(page, n):
    """The last column of the history under figure n."""
    return page.evaluate(f"[...(document.querySelector('#fig-{n} .strip .cell.last') || document.body).children].map(d => d.textContent)")


def running(page, n):
    """How many dots are on their way along an arrow in figure n."""
    return page.locator(f"#fig-{n} svg.gs circle.run").count()


def midstep(page, n):
    page.wait_for_selector(f"#fig-{n} svg.gs circle.run", state="attached", timeout=4000)


def slide(page, input_id, value):
    page.evaluate("([id, v]) => { const r = document.getElementById(id); r.value = v; r.dispatchEvent(new Event('input')); }", [input_id, value])


def whole_page(browser):
    print("The page")
    for width in (1100, 390, 360):
        page = new_page(browser, f"{width} px", width=width)
        r = page.evaluate("""() => {
            const stages = [...document.querySelectorAll('[data-w]')];
            const failed = (s) => [...s.children].some(c => c.matches('p.note.warn') && c.textContent.includes('не удалось построить'));
            return { stages: stages.length, drawn: stages.filter(s => s.querySelector('canvas, svg') && !failed(s)).length,
                     small: [...document.querySelectorAll('canvas')].filter(c => c.width < 50).length,
                     formulas: document.querySelectorAll('.m, .eq').length, typeset: document.querySelectorAll('.m.done, .eq.done').length,
                     wide: document.documentElement.scrollWidth - innerWidth,
                     spill: [...document.querySelectorAll('.eq, .eqs')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.slice(0, 30)) }; }""")
        check(f"{width} px: every figure is drawn", r["stages"] > 0 and r["drawn"] == r["stages"] and not r["small"], str(r))
        check(f"{width} px: every formula is typeset", r["formulas"] > 0 and r["typeset"] == r["formulas"], str(r))
        check(f"{width} px: nothing is wider than the window", r["wide"] <= 0, f"{r['wide']} px wider")
        check(f"{width} px: every displayed formula fits", not r["spill"], "; ".join(r["spill"]))
        page.context.close()


def every_control(browser):
    print("Every control")
    page = new_page(browser, "controls")
    before = len(errors)
    used = 0
    for k in range(page.locator("figure.fig").count()):
        page.locator("figure.fig").nth(k).scroll_into_view_if_needed()
        used += page.evaluate("""async (k) => {
            const f = document.querySelectorAll('figure.fig')[k], wait = (ms) => new Promise(r => setTimeout(r, ms));
            const press = async () => { let n = 0; for (const b of [...f.querySelectorAll('button')]) if (b.isConnected && !b.disabled) { b.click(); n++; await wait(120); } return n; };
            let n = await press();
            for (const r of f.querySelectorAll('input[type=range]'))
                for (const v of [r.min, r.max, String(Math.round((+r.min + +r.max) / 2))]) { r.value = v; r.dispatchEvent(new Event('input')); n++; await wait(80); }
            for (const c of f.querySelectorAll('input[type=checkbox]')) { c.click(); await wait(200); c.click(); n += 2; }
            for (const s of f.querySelectorAll('select'))
                for (const o of [...s.options]) if (o.value) { s.value = o.value; s.dispatchEvent(new Event('change')); n++; await wait(120); }
            return n + await press(); }""", k)
        page.wait_for_timeout(300)
    broken = page.evaluate("[...document.querySelectorAll('[data-w]')].filter(s => !s.querySelector('canvas, svg')).length")
    check(f"{used} uses of the buttons, sliders, boxes and lists of the figures: no error", len(errors) == before and not broken, "; ".join(errors[before:]))
    page.context.close()


def during_animation(browser):
    print("An action during an animation")
    page = new_page(browser, "during animation")

    f = fig(page, 3)                                # the coin
    coin = f.locator("button.coin")
    button(page, 3, "Не менять").click()
    button(page, 3, "Пуск").click()
    midstep(page, 3)
    node(page, 3, 1).click()
    same("figure 3: a state chosen while the dot runs becomes the present state", [current(page, 3), last(page, 3), coin.inner_text()], [[1], ["0", "Р"], "Р"])
    page.wait_for_timeout(1300)
    same("figure 3: and stays chosen when the step would have ended", last(page, 3)[1], "Р")
    button(page, 3, "Пауза").click()
    page.wait_for_timeout(700)
    button(page, 3, "Переворачивать").click()
    page.wait_for_timeout(100)
    s0 = current(page, 3)[0]
    button(page, 3, "Шаг").click()
    page.wait_for_timeout(40)
    node(page, 3, s0).click()
    page.wait_for_timeout(700)
    same("figure 3: choosing the state the step started from cancels the step", [current(page, 3), last(page, 3), coin.inner_text(), running(page, 3)], [[s0], ["0", "ОР"[s0]], "ОР"[s0], 0])
    for pause, when in ((260, "after it has turned"), (30, "before it has turned")):
        button(page, 3, "Шаг").click()
        page.wait_for_timeout(pause)
        shown = page.evaluate("(() => { const c = document.querySelector('#fig-3 button.coin'), t = c.textContent; c.click(); return t; })()")
        page.wait_for_timeout(700)
        other = "Р" if shown == "О" else "О"
        same(f"figure 3: a click on the coin during a step, {when}, turns over the side that is shown", [coin.inner_text(), last(page, 3)], [other, ["0", other]])
    for _ in range(5):
        button(page, 3, "Шаг").click()
    page.wait_for_timeout(700)
    same("figure 3: five quick presses of the step button make five steps", last(page, 3)[0], "5")

    f = fig(page, 4)                                # the wheel
    formula = lambda: f.locator("p.note").inner_text().split("\n")[1].replace(NBSP, " ")
    button(page, 4, "Ещё один шаг").click()
    page.wait_for_timeout(50)
    slide(page, "wheel-n", 10)
    page.wait_for_timeout(700)
    same("figure 4: the slider moved during a step decides the number of steps", [current(page, 4), formula(), page.evaluate("document.getElementById('wheel-n').value")], [[2], "(4 + 10) mod 6 = 14 mod 6 = 2", "10"])
    button(page, 4, "В начало").click()
    for _ in range(4):
        button(page, 4, "Ещё один шаг").click()
    page.wait_for_timeout(700)
    same("figure 4: four quick presses make four steps", [current(page, 4), formula()], [[2], "(4 + 4) mod 6 = 8 mod 6 = 2"])
    button(page, 4, "Ещё один шаг").click()
    page.wait_for_timeout(50)
    node(page, 4, 1).click()
    page.wait_for_timeout(700)
    same("figure 4: a state chosen during a step becomes the start", [current(page, 4), formula()], [[1], "(1 + 0) mod 6 = 1 mod 6 = 1"])
    slide(page, "wheel-n", 119)
    for _ in range(4):
        button(page, 4, "Ещё один шаг").click()
    page.wait_for_timeout(700)
    same("figure 4: quick presses do not pass the end of the slider", page.evaluate("document.getElementById('wheel-n').value"), "120")

    f = fig(page, 7)                                # the builder of laws
    law = lambda: page.evaluate("[...document.querySelectorAll('#fig-7 select[id^=bld-f]')].map(s => s.value).join('')")
    occupied = lambda: f.locator("p.note", has_text="Жетоны занимают").inner_text().replace(NBSP, " ")[:26]
    f.locator("#bld-preset").select_option("ring")
    page.wait_for_timeout(100)
    button(page, 7, "Шаг вперёд").click()
    page.wait_for_timeout(60)
    f.locator("#bld-f0").select_option("3")
    page.wait_for_timeout(700)
    same("figure 7: the table changes the law during a step", law(), "323450")
    button(page, 7, "Шаг вперёд").click()
    page.wait_for_timeout(700)
    button(page, 7, "Шаг вперёд").click()
    page.wait_for_timeout(60)
    button(page, 7, "Вернуть жетоны на места").click()
    page.wait_for_timeout(700)
    same("figure 7: the tokens go home during a step", occupied(), "Жетоны занимают 6 состояни")
    button(page, 7, "Шаг вперёд").click()
    page.wait_for_timeout(60)
    f.locator("#bld-preset").select_option("pairs")
    page.wait_for_timeout(700)
    same("figure 7: a ready law is set during a step", [law(), occupied()], ["345012", "Жетоны занимают 6 состояни"])
    for _ in range(3):
        button(page, 7, "Шаг вперёд").click()
    page.wait_for_timeout(700)
    same("figure 7: after three quick steps all six tokens are on the diagram", page.locator("#fig-7 svg.gs g.tk").count(), 6)
    button(page, 7, "Шаг вперёд").click()
    page.wait_for_timeout(60)
    a, b = centre(node(page, 7, 0)), centre(node(page, 7, 4))
    page.mouse.move(*a)
    page.mouse.down()
    page.mouse.move(*b, steps=8)
    page.mouse.up()
    page.wait_for_timeout(700)
    same("figure 7: an arrow is moved during a step", law(), "445012")

    f = fig(page, 8)                                # the cycles
    steps = lambda: int(f.locator("p.note").inner_text().split("Сделано шагов: ")[1].split(".")[0])
    button(page, 8, "Пуск").click()
    midstep(page, 8)
    button(page, 8, "По циклам").click()
    page.wait_for_timeout(1500)
    midstep(page, 8)
    node(page, 8, 6).click()
    chosen = current(page, 8)
    button(page, 8, "Пауза").click()
    page.wait_for_timeout(900)
    same("figure 8: a state chosen during a step becomes the present state", chosen, [6])
    same("figure 8: the layout changed during a step leaves no dot behind", [running(page, 8), len(current(page, 8))], [0, 1])
    button(page, 8, "Шаг").click()
    page.wait_for_timeout(60)
    button(page, 8, "Вперемешку").click()
    page.wait_for_timeout(1100)
    same("figure 8: nor does the change back", [running(page, 8), len(current(page, 8))], [0, 1])
    before = steps()
    for _ in range(3):
        button(page, 8, "Шаг").click()
    page.wait_for_timeout(700)
    same("figure 8: three quick presses make three steps", steps() - before, 3)

    f = fig(page, 10)                               # the coins in a ring
    for _ in range(3):
        button(page, 10, "Шаг").click()
    page.wait_for_timeout(900)
    same("figure 10: three quick presses make three steps", [last(page, 10)[:2], running(page, 10)], [["3", "ОРР"], 0])
    button(page, 10, "Шаг").click()
    page.wait_for_timeout(60)
    node(page, 10, 3).click()
    page.wait_for_timeout(900)
    same("figure 10: a state chosen during a step becomes the start", [current(page, 10), last(page, 10)[:2], running(page, 10)], [[3], ["0", "РОО"], 0])
    same("figure 10: the table of coins is not left turned", page.evaluate("getComputedStyle(document.querySelector('#fig-10 svg.gs g[style*=transform-origin]')).transform"), "matrix(1, 0, 0, 1, 0, 0)")
    page.context.close()


LAW = "[...document.querySelectorAll('#fig-7 select[id^=bld-f]')].map(s => s.value).join('')"
# What a moved arrow may leave behind: a marked circle, the arrow in the hand, the mark of carrying, a faded arrow, the hint.
TRACES = """(() => { const s = document.querySelector('#fig-7 svg.gs');
    return [s.querySelectorAll('.nd.target').length, s.querySelectorAll('.ed.tmp').length, s.classList.contains('carrying'),
            s.querySelectorAll('.ed.ghost, .ed.held').length, document.querySelector('#fig-7 p.note.mu') ? 'idle' : 'busy']; })()"""
CLEAN = [0, 0, False, 0, "idle"]
POINT = """([i, part]) => { const svg = document.querySelector('#fig-7 svg.gs'), g = svg.querySelectorAll('g.ed.grab')[i], r = svg.getBoundingClientRect();
    if (part >= 1) { const c = g.querySelector('circle.hit'); return [r.left + +c.getAttribute('cx'), r.top + +c.getAttribute('cy')]; }
    const p = g.querySelector('path'), q = p.getPointAtLength(p.getTotalLength() * part); return [r.left + q.x, r.top + q.y]; }"""


def arrows(browser):
    """Figure 7. Every case starts from the law 0 → 1 → 2 → 3 → 4 → 5 → 0, which the table shows as 123450."""
    print("Moving an arrow")
    no_capture = "Element.prototype.setPointerCapture = function () { throw new DOMException('no capture', 'NotFoundError'); };"
    for tag, touch, script in (("mouse", False, None), ("mouse, no pointer capture", False, no_capture), ("touch", True, None)):
        page = new_page(browser, tag, has_touch=touch, script=script)
        f = fig(page, 7)
        law = lambda: page.evaluate(LAW)
        traces = lambda: page.evaluate(TRACES)
        on_node = lambda i: centre(node(page, 7, i))
        on_arrow = lambda i, part=0.5: tuple(page.evaluate(POINT, [i, part]))      # part 0.5 is the middle of the arrow that leaves state i, 1 its head
        nowhere = lambda: centre(f.locator("svg.gs"))                             # the middle of the ring: no circle and no arrow is there

        def ring():
            f.locator("#bld-preset").select_option("ring")
            page.wait_for_timeout(120)

        if touch:
            def tap(point):
                page.touchscreen.tap(*point)
                page.wait_for_timeout(200)
            ring(); tap(on_arrow(1)); held = traces()[2]; tap(on_node(4))
            same(f"{tag}: a tap on an arrow, then on a circle", [law(), held, traces()], ["143450", True, CLEAN])
            ring(); tap(on_node(5)); tap(on_node(2))
            same(f"{tag}: a tap on a circle, then on another", [law(), traces()], ["123452", CLEAN])
            ring(); tap(on_arrow(0)); tap(nowhere())
            same(f"{tag}: a tap on an arrow, then beside every circle, changes nothing", [law(), traces()], ["123450", CLEAN])
            page.context.close()
            continue

        def drag(a, b, midway=None):
            page.mouse.move(*a)
            page.mouse.down()
            page.mouse.move(a[0] + 4, a[1] + 7, steps=2)
            page.mouse.move((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, steps=6)
            if midway:
                midway()
            page.mouse.move(*b, steps=6)
            page.mouse.up()
            page.wait_for_timeout(150)

        def click(point):
            page.mouse.click(*point)
            page.wait_for_timeout(120)

        ring(); drag(on_node(0), on_node(4))
        same(f"{tag}: dragging from the circle the arrow leaves", [law(), traces()], ["423450", CLEAN])
        seen = {}
        ring(); drag(on_arrow(1), on_node(5), midway=lambda: seen.update(v=traces()))
        same(f"{tag}: dragging the arrow by its middle", [law(), traces()], ["153450", CLEAN])
        same(f"{tag}: on the way the arrow follows the pointer and its old place fades", [seen["v"][1], seen["v"][2], seen["v"][3]], [1, True, 1])
        ring(); drag(on_arrow(2, 1), on_node(0))
        same(f"{tag}: dragging the arrow by its head", [law(), traces()], ["120450", CLEAN])
        ring(); drag(on_arrow(3, 0.2), nowhere())
        same(f"{tag}: an arrow dropped beside every circle goes back", [law(), traces()], ["123450", CLEAN])
        ring(); click(on_arrow(3)); held = traces(); click(on_node(1))
        same(f"{tag}: a click on an arrow, then on a circle", [law(), held[2], held[4], traces()], ["123150", True, "busy", CLEAN])
        ring(); click(on_node(4)); click(on_node(2))
        same(f"{tag}: a click on a circle, then on another", [law(), traces()], ["123420", CLEAN])
        ring(); click(on_arrow(5)); click(nowhere())
        same(f"{tag}: a click on an arrow, then beside every circle, changes nothing", [law(), traces()], ["123450", CLEAN])
        ring(); click(on_arrow(5)); page.keyboard.press("Escape"); page.wait_for_timeout(100)
        same(f"{tag}: Escape lets the arrow go", [law(), traces()], ["123450", CLEAN])
        ring(); a = on_node(2); page.mouse.move(*a); page.mouse.down(); page.mouse.move(a[0] + 6, a[1] + 6, steps=3); page.mouse.up(); page.wait_for_timeout(150)
        same(f"{tag}: a small slip on a circle does not make a loop", [law(), traces()], ["123450", CLEAN])
        ring(); a, m = on_node(0), on_arrow(0); page.mouse.move(*m); page.mouse.down(); page.mouse.move(m[0] + 30, m[1] - 5, steps=4); page.mouse.move(*a, steps=6); page.mouse.up(); page.wait_for_timeout(150)
        same(f"{tag}: an arrow brought back to its own circle makes a loop", [law(), traces()], ["023450", CLEAN])
        ring(); page.mouse.dblclick(*on_node(3)); page.wait_for_timeout(500); after = law(); click(nowhere())
        same(f"{tag}: a double click on a circle changes nothing", [after, law(), traces()], ["123450", "123450", CLEAN])
        ring(); click(on_arrow(0)); click(on_arrow(2)); held = traces(); click(on_node(5))
        same(f"{tag}: with one arrow in the hand, a click on another arrow takes that one instead", [law(), held[2], traces()], ["125450", True, CLEAN])
        ring(); click(on_arrow(1)); button(page, 7, "Шаг вперёд").click(); page.wait_for_timeout(600)
        same(f"{tag}: a button pressed with an arrow in the hand lets the arrow go and works", [law(), traces()], ["123450", CLEAN])
        ring(); m = on_arrow(4); page.mouse.move(*m); page.mouse.down(); page.mouse.move(m[0] + 20, m[1] + 20, steps=3)
        page.evaluate("window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', buttons: 0, clientX: 300, clientY: 300, bubbles: true }))")
        held = traces(); page.mouse.up(); page.wait_for_timeout(100); click(on_node(1))
        same(f"{tag}: if the release of the button never reaches the page, the arrow stays in the hand and the next click places it", [held[2], law(), traces()], [True, "123410", CLEAN])
        page.context.close()


def going_back(browser):
    print("The buttons that go back")
    page = new_page(browser, "going back")

    f = fig(page, 11)                               # the planets
    off = lambda: [button(page, 11, "Вернуть на старт").is_disabled(), button(page, 11, "Вернуть исходные скорости").is_disabled()]
    row = lambda i: f.locator("tbody tr").nth(i).inner_text()
    rows = lambda: [row(0), row(1), row(2)]
    start = rows()
    same("figure 11: at the start there is nothing to go back to, both buttons are off", off(), [True, True])
    button(page, 11, "Пуск").click()
    page.wait_for_timeout(1500)
    button(page, 11, "Пауза").click()
    page.wait_for_timeout(200)
    moved = rows()
    same("figure 11: after the planets have moved, the button that returns them is on", [off(), moved != start], [[False, True], True])
    button(page, 11, "Вернуть на старт").click()
    page.wait_for_timeout(200)
    same("figure 11: it puts the planets back at the start", [rows() == start, off()], [True, [True, True]])
    a = centre(f.locator("button.hd").nth(2))
    page.mouse.move(*a)
    page.mouse.down()
    page.mouse.move(a[0] + 30, a[1] - 40, steps=6)
    page.mouse.up()
    page.wait_for_timeout(200)
    changed = row(2)
    same("figure 11: after a velocity is changed, the button that restores the velocities is on", [off(), changed != start[2]], [[True, False], True])
    button(page, 11, "Пуск").click()
    page.wait_for_timeout(1200)
    button(page, 11, "Пауза").click()
    button(page, 11, "Вернуть на старт").click()
    page.wait_for_timeout(200)
    same("figure 11: the return to the start keeps the velocity the reader set", [row(2) == changed, off()], [True, [True, False]])
    button(page, 11, "Пуск").click()
    page.wait_for_timeout(800)
    button(page, 11, "Пауза").click()
    button(page, 11, "Вернуть исходные скорости").click()
    page.wait_for_timeout(200)
    same("figure 11: the original velocities bring back the figure as it was at first", [rows() == start, off()], [True, [True, True]])

    f = fig(page, 3)
    node(page, 3, 1).click()
    page.wait_for_timeout(100)
    for _ in range(3):
        button(page, 3, "Шаг").click()
    page.wait_for_timeout(600)
    away = [current(page, 3), last(page, 3)]
    button(page, 3, "В начало").click()
    page.wait_for_timeout(300)
    same("figure 3: the button returns the state of step 0", [away, current(page, 3), last(page, 3), f.locator("button.coin").inner_text()], [[[0], ["3", "О"]], [1], ["0", "Р"], "Р"])

    fig(page, 4)
    for _ in range(3):
        button(page, 4, "Ещё один шаг").click()
    page.wait_for_timeout(600)
    away = current(page, 4)
    button(page, 4, "В начало").click()
    page.wait_for_timeout(200)
    same("figure 4: the button returns the state of step 0", [away, current(page, 4)], [[1], [4]])

    fig(page, 10)
    first, coins = current(page, 10), last(page, 10)[1]
    for _ in range(2):
        button(page, 10, "Шаг").click()
    page.wait_for_timeout(800)
    away = [current(page, 10) != first, last(page, 10)[0]]
    button(page, 10, "В начало").click()
    page.wait_for_timeout(300)
    same("figure 10: the button returns the state of step 0", [away, current(page, 10) == first, last(page, 10)[:2]], [[True, "2"], True, ["0", coins]])
    page.context.close()


def reduced_motion(browser):
    print("Reduced motion")
    page = new_page(browser, "reduced motion", reduced_motion="reduce")
    f = fig(page, 3)
    for _ in range(3):
        button(page, 3, "Шаг").click()
    node(page, 3, 0).click()
    button(page, 3, "Шаг").click()
    page.wait_for_timeout(300)
    same("figure 3: after a step the coin shows the new state", [current(page, 3), last(page, 3), f.locator("button.coin").inner_text()], [[1], ["1", "Р"], "Р"])
    fig(page, 8)
    button(page, 8, "По циклам").click()
    button(page, 8, "Шаг").click()
    button(page, 8, "Шаг").click()
    page.wait_for_timeout(200)
    same("figure 8: two steps leave one present state and no dot on the way", [len(current(page, 8)), running(page, 8)], [1, 0])
    fig(page, 10)
    button(page, 10, "Шаг").click()
    button(page, 10, "Шаг").click()
    page.wait_for_timeout(200)
    same("figure 10: after two steps the table of coins is drawn as it stands", [last(page, 10)[0], page.evaluate("document.querySelector('#fig-10 svg.gs g[style*=transform-origin]').style.transform")], ["2", "rotate(0deg)"])
    page.context.close()


def shots(browser):
    SHOTS.mkdir(parents=True, exist_ok=True)
    for scheme in ("light", "dark"):
        page = new_page(browser, f"pictures, {scheme}", scheme=scheme)
        for k in range(page.locator("figure.fig").count()):
            f = page.locator("figure.fig").nth(k)
            f.scroll_into_view_if_needed()
            page.wait_for_timeout(250)
            f.screenshot(path=str(SHOTS / f"fig-{k + 1:02d}-{scheme}.png"))
        page.context.close()
    print(f"pictures of the figures: {SHOTS}")


def main():
    if not PAGE.exists():
        sys.exit(f"{PAGE} is missing: run textbook/tools/build.mjs first")
    with sync_playwright() as p:
        browser = launch(p)
        whole_page(browser)
        every_control(browser)
        during_animation(browser)
        arrows(browser)
        going_back(browser)
        reduced_motion(browser)
        if SHOTS:
            shots(browser)
        browser.close()
    check("no error in the console of the page", not errors, "; ".join(errors[:5]))
    print("\n" + (f"FAILED: {len(failed)}" if failed else "all checks passed"))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
