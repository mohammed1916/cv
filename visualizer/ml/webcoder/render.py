"""Renders visualizer modules in a real browser through the app's own Vite dev server.

Each case is copied to <case>/render/ with `../../` imports rewritten to `/src/`, so generated code is
loaded exactly as if it lived in src/problems/<Name>/ without writing anything into src/.
"""
import os
import re
import shutil
import signal
import socket
import subprocess
import time
from pathlib import Path
from urllib.parse import quote

from common import REPO

PROBLEM_RELATIVE = re.compile(r"""(['"])\.\./\.\./""")
VISIBLE_STATE = """() => ({
  status: window.__harness?.status ?? 'no-harness',
  errors: window.__harness?.errors ?? [],
  nodes: document.querySelectorAll('#root *').length,
  text: (document.querySelector('#root')?.innerText ?? '').length,
  buttons: document.querySelectorAll('#root button').length,
  harness_error: !!document.getElementById('harness-error'),
})"""


def materialize(case_dir):
    case_dir = Path(case_dir)
    render_dir = case_dir / "render"
    shutil.rmtree(render_dir, ignore_errors=True)
    render_dir.mkdir(parents=True)
    for source in case_dir.iterdir():
        # Skip dotfiles, including the ._ metadata copies macOS writes on non-APFS volumes.
        if source.is_file() and not source.name.startswith(".") and source.suffix in (".jsx", ".js", ".mjs", ".css"):
            text = source.read_text(encoding="utf-8")
            if source.suffix != ".css":
                text = PROBLEM_RELATIVE.sub(lambda m: f"{m.group(1)}/src/", text)
            (render_dir / source.name).write_text(text, encoding="utf-8")
    return render_dir / "index.jsx"


def module_url(path):
    return "/" + Path(path).resolve().relative_to(REPO).as_posix()


def port_open(port):
    with socket.socket() as sock:
        sock.settimeout(0.5)
        return sock.connect_ex(("127.0.0.1", port)) == 0


class ViteServer:
    """Starts `vite` (not `npm run dev`, whose predev step regenerates files in src/) unless one is running."""

    def __init__(self, port=3099, log_path=None):
        self.port, self.proc, self.log_path = port, None, log_path

    def __enter__(self):
        if port_open(self.port):
            return self
        log = open(self.log_path or os.devnull, "w", encoding="utf-8")
        command = ["node", str(REPO / "node_modules" / "vite" / "bin" / "vite.js"), "--port", str(self.port), "--strictPort", "--host", "127.0.0.1"]
        group = {"creationflags": subprocess.CREATE_NEW_PROCESS_GROUP} if os.name == "nt" else {"start_new_session": True}
        self.proc = subprocess.Popen(command, cwd=REPO, stdout=log, stderr=subprocess.STDOUT, **group)
        deadline = time.time() + 90
        while not port_open(self.port):
            if self.proc.poll() is not None or time.time() > deadline:
                raise RuntimeError(f"vite did not start on port {self.port}; see {self.log_path}")
            time.sleep(0.5)
        return self

    def __exit__(self, *exc):
        if not self.proc:
            return
        if os.name == "nt":
            subprocess.run(["taskkill", "/PID", str(self.proc.pid), "/T", "/F"], capture_output=True)
        else:
            os.killpg(self.proc.pid, signal.SIGTERM)
        self.proc.wait(timeout=20)


def _launch(playwright):
    try:
        return playwright.chromium.launch(channel="chrome")
    except Exception:  # no Google Chrome: fall back to Playwright's own Chromium
        return playwright.chromium.launch()


def _step_forward(page):
    """Clicks a 'next step' style control and reports whether the page's text changed.
    The whole page is searched: the shared playback panel floats in a portal outside #root."""
    page_text = "() => document.body.innerText"
    before = page.evaluate(page_text)
    candidates = [
        page.get_by_role("button", name=re.compile(r"^\s*(next|next step|step forward|forward)\s*$", re.I)),
        page.locator("button[aria-label*='next' i], button[title*='next' i], button[aria-label*='forward' i]"),
        page.locator("button").filter(has_text=re.compile(r"next|step|forward|▶|›|→", re.I)),
    ]
    for locator in candidates:
        for index in range(min(locator.count(), 3)):
            try:
                locator.nth(index).click(timeout=1500)
                page.wait_for_timeout(700)
            except Exception:
                continue
            if page.evaluate(page_text) != before:
                return True
    return False


def render_cases(entries, port=3099, settle_ms=2500, timeout_s=30):
    """entries: list of (name, module_url, screenshot_path). Returns {name: result}."""
    from playwright.sync_api import sync_playwright
    results = {}
    with sync_playwright() as playwright:
        browser = _launch(playwright)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        for name, url, screenshot in entries:
            page = context.new_page()
            console = []
            page.on("console", lambda message: console.append(f"{message.type}: {message.text}"[:400]) if message.type == "error" else None)
            page.on("pageerror", lambda error: console.append(f"pageerror: {error}"[:400]))
            started = time.perf_counter()
            state = None
            for _attempt in range(2):  # Vite may reload the page once while it optimizes a new dependency
                page.goto(f"http://127.0.0.1:{port}/ml/webcoder/harness/index.html?module={quote(url)}", wait_until="domcontentloaded")
                try:
                    page.wait_for_function("window.__harness && window.__harness.status !== 'loading'", timeout=timeout_s * 1000)
                except Exception:
                    pass
                page.wait_for_timeout(settle_ms)
                try:
                    state = page.evaluate(VISIBLE_STATE)
                    break
                except Exception:  # navigation during evaluate
                    continue
            state = state or {"status": "no-harness", "errors": [], "nodes": 0, "text": 0, "buttons": 0, "harness_error": False}
            renders = (state["status"] == "mounted" and not state["harness_error"] and state["nodes"] >= 20
                       and not any(e.startswith("render") for e in state["errors"]))
            interactive = _step_forward(page) if renders else False
            Path(screenshot).parent.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=str(screenshot))
            results[name] = {**state, "errors": state["errors"][:10], "console_errors": console[:10], "renders": renders,
                             "interactive": interactive, "seconds": round(time.perf_counter() - started, 1),
                             "screenshot": Path(screenshot).resolve().relative_to(REPO).as_posix()}
            page.close()
        browser.close()
    return results
