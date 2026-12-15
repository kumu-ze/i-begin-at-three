"""Exercise the local player. Requires Node 20+ and Playwright, no media needed."""
import os
import subprocess
from pathlib import Path
from urllib.request import urlopen
from urllib.error import HTTPError

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def run(url):
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("MV_BROWSER"), headless=True)
        page = browser.new_page(viewport={"width": 1366, "height": 838})
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("request", lambda req: None if req.url.startswith(url) else errors.append("Non-local request"))
        page.goto(url+"?frame=1097")
        page.locator("#loading").wait_for(state="hidden")
        assert page.evaluate("window.__error") is None, page.evaluate("window.__error")
        assert page.locator("#panel").input_value() == "C05a"
        assert page.locator("#mode").is_disabled()
        page.keyboard.press("ArrowRight")
        assert page.locator("#frame").input_value() == "1098"
        page.keyboard.press("]")
        assert page.locator("#panel").input_value() == "C06a"
        page.locator("#scene").select_option("C17")
        assert page.locator("#frame").input_value() == "3339"
        page.locator("#panel").select_option("C17c")
        assert page.locator("#frame").input_value() == "3426"
        page.locator("#segment").select_option("D09")
        page.locator("#play").click()
        expect(page.locator("#bar")).to_have_value("11013")
        expect(page.locator("#play")).to_have_text("播放")
        page.locator("#lyrics").set_input_files(
            {"name": "sample.txt", "mimeType": "text/plain", "buffer": b"one line"})
        page.locator("#notice").wait_for(state="visible")
        assert not page.evaluate("window.__mv.hasLyrics()")
        if os.getenv("MV_TEST_LYRICS"):
            page.locator("#lyrics").set_input_files(os.environ["MV_TEST_LYRICS"])
            expect(page.locator("#mode")).to_be_enabled()
            assert "歌词版" in page.locator("#status").text_content()
            page.locator("#mode").click()
            assert "剧情版" in page.locator("#status").text_content()
            page.locator("#mode").click()
            assert "歌词版" in page.locator("#status").text_content()
            assert not page.locator("#notice").is_visible()
        if os.getenv("MV_TEST_AUDIO"):
            page.locator("#audio").set_input_files(os.environ["MV_TEST_AUDIO"])
            expect(page.locator("#sound")).to_have_text("更换音乐")
            page.locator("#play").click()
            expect(page.locator("#bar")).not_to_have_value("11013")
            page.locator("#play").click()
        page.locator("#scene").select_option("END")
        assert page.locator("#frame").input_value() == "12740"
        with page.expect_download() as event:
            page.locator("#save").click()
        assert event.value.path().read_bytes()[:8] == b"\x89PNG\r\n\x1a\n"
        for width in (320, 390, 768, 1024, 1366):
            page.set_viewport_size({"width": width, "height": 880})
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), width
        page.reload()
        page.locator("#loading").wait_for(state="hidden")
        assert not page.evaluate("window.__mv.hasLyrics()")
        assert page.locator("#status").text_content() == "静音 · 剧情版"
        page.goto(url)
        page.locator("#poster").wait_for(state="visible")
        assert page.locator("#frame").input_value() == "0"
        page.locator("#poster").click()
        expect(page.locator("#play")).to_have_text("暂停")
        expect(page.locator("#bar")).not_to_have_value("0")
        page.locator("#play").click()
        assert int(page.locator("#frame").input_value()) < 1097
        assert not errors, errors
        browser.close()


if __name__ == "__main__":
    with subprocess.Popen(["node", "preview.mjs", "0"], cwd=ROOT, stdout=subprocess.PIPE, text=True) as server:
        try:
            site = server.stdout.readline().strip()
            assert site.startswith("http://127.0.0.1:")
            for path in (".git/config", "local/lyrics.txt", "src/../package.json", "character/Codex.png"):
                try:
                    urlopen(site+path)
                except HTTPError as err:
                    assert err.code == 404
                else:
                    raise AssertionError(path)
            run(site)
        finally:
            server.terminate()
    print("OK · player, local files, keyboard, PNG, 5 viewport widths")
