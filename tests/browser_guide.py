"""Test the public interface on mobile and desktop without touching a real CMS."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import threading

from playwright.sync_api import sync_playwright, expect


def verify(browser, base, width):
    p=browser.new_page(viewport={"width":width,"height":844},has_touch=width<600)
    errors=[]
    p.on("pageerror", lambda err:errors.append(str(err)))
    p.route("**/api/data", lambda route:route.fulfill(json={"initialized":True,"data":{"projects":[],"blogs":[]}}))
    p.goto(base, wait_until="domcontentloaded")
    launch=p.locator("#guide-launch")
    expect(launch).to_be_visible()
    assert p.evaluate("typeof tailwind !== 'undefined'")
    if width<600:
        dock=p.locator("#mobile-dock").bounding_box()
        pos=launch.bounding_box()
        assert pos["y"]+pos["height"]<=dock["y"]
    launch.click()
    chat=p.locator("#guide-chat")
    expect(chat).to_be_visible()
    rect=chat.bounding_box()
    assert rect['x']>=0 and rect['x']+rect['width']<=width and rect['height']<=844
    def ask(text):
        p.fill("#guide-input",text)
        p.press("#guide-input","Enter")
    ask("PDF’ni ovozga o‘qish")
    expect(p.locator(".guide-answer").last).to_contain_text("SadoAI")
    ask("Demosi-chi?")
    expect(p.locator(".guide-actions").last.locator('a').first).to_have_attribute("href","https://abbosov-sadoai.static.hf.space/")
    ask("Как связаться?")
    expect(p.locator(".guide-answer").last).to_contain_text("@abbosovmm")
    ask("Who is Muhammadjon?")
    expect(p.locator(".guide-answer").last).to_contain_text("Abbosov")
    ask("<b>Hello</b>")
    assert not p.locator(".guide-question b").count()
    assert chat.evaluate("el=>el.scrollWidth <= el.clientWidth+1")
    p.click("#guide-reset")
    assert not p.locator(".guide-question").count()
    p.keyboard.press("Escape")
    expect(chat).not_to_be_visible()
    p.goto(base+"#blog/sadoai-studio")
    expect(p.locator("#detail-modal-body")).to_contain_text("samankankya")
    p.locator("#detail-modal button").first.click()
    expect(p.locator("#page-root article").first).to_contain_text("PDF’dan")
    p.locator("#page-root article").nth(1).click()
    p.get_by_text("Chatda sinash ↗",exact=True).click()
    expect(p.locator(".guide-answer").last).to_contain_text("BigSummarizer")
    p.click("#guide-close")
    p.click("#lang-toggle-btn")
    expect(launch).to_contain_text("Ask me")
    p.goto(base+"#blog/portfolio-chat")
    p.reload(wait_until="domcontentloaded")
    expect(p.locator("#detail-modal-body")).to_contain_text("FastAPI")
    p.keyboard.press("Escape")
    p.goto(base+"#admin")
    expect(launch).not_to_be_visible()
    assert not errors,errors
    print("PASS",width,"chat, navigation, posts, public data",flush=True)
    p.close()


with ThreadingHTTPServer(("127.0.0.1",0),SimpleHTTPRequestHandler) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(channel="chrome")
    try:
        for width in (375,1280):verify(browser,f"http://127.0.0.1:{server.server_port}/",width)
    finally:
        browser.close()
        server.shutdown()
