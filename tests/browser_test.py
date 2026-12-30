"""Mocked-network browser coverage for assets/ghl-v6/blf-v6.js.

Every external request is intercepted: either fulfilled from a local fixture
or local copy of this repo's own file, or aborted. Nothing here ever reaches
the real GHL webhook, the proxy, or the AppointmentCore booking calendar --
"production" scenarios below hit a route-mocked stand-in for the proxy URL,
never the network.

Run with: python3 tests/browser_test.py
Requires: pip install playwright && playwright install chromium
"""
import asyncio
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

from playwright.async_api import async_playwright

REPO = Path(__file__).resolve().parent.parent
FIXTURES = Path(__file__).resolve().parent / "fixtures"
JS = (REPO / "assets/ghl-v6/blf-v6.js").read_text()
CSS = (REPO / "assets/ghl-v6/blf-v6.css").read_text()

# Pulled out of the real script so this test breaks if the constant ever
# drifts back toward a hardcoded webhook instead of the proxy.
PROXY_URL = re.search(r"var BLF_PROXY_URL='([^']+)'", JS).group(1)
BOOKING_URL = re.search(r"var BLF_HEALTH_BOOKING_URL='([^']+)'", JS).group(1)
BANNED_SUBSTRINGS = ["webhook" + "-trigger", "/hooks/"]

for needle in BANNED_SUBSTRINGS:
    assert needle not in JS, f"blf-v6.js must not contain {needle!r}"

PAGES = {
    "contact-us": {
        "form": "form.form",
        "fields": {
            "full_name": "TEST Local",
            "email": "test-local@example.com",
            "phone": "5555550100",
            "how_can_we_help": "local mock test",
            "current_financial_stage": "test",
            "message": "local mock test",
        },
    },
    "affiliate-program": {
        "form": "form.form",
        "fields": {
            "full_name": "TEST Local",
            "business_name": "TEST Business",
            "email": "test-local@example.com",
            "phone": "5555550100",
            "referrer_name": "TEST Local",
            "referrer_email": "test-local2@example.com",
        },
    },
    "health-insurance": {
        "form": "form#josh-form",
        "fields": {
            "first_name": "TEST",
            "last_name": "Local",
            "phone": "5555550100",
            "email": "test-local@example.com",
        },
    },
}

results = []


def rec(name, ok, detail=""):
    results.append({"check": name, "pass": bool(ok)})
    print(("PASS " if ok else "FAIL ") + name + (" :: " + json.dumps(detail)[:300] if detail != "" else ""))


async def make_context(browser, host, path, fixture_slug, hang_proxy=False):
    """host/path form the pseudo-origin the page thinks it's on; the actual
    document, script and style requests are all served from local fixtures
    and this repo's own asset files via request interception."""
    html = (FIXTURES / f"{fixture_slug}.html").read_text(encoding="utf-8")
    ctx = await browser.new_context(viewport={"width": 1280, "height": 900}, service_workers="block")
    log = {"proxy": [], "banned": [], "nav": [], "info": []}

    async def route(r):
        req = r.request
        u = req.url
        pu = urlparse(u)
        if pu.scheme in ("http", "https") and pu.netloc == host and pu.path.rstrip("/") == "/" + path and req.resource_type == "document":
            await r.fulfill(status=200, content_type="text/html; charset=utf-8", body=html)
            return
        if pu.path.endswith("/blf-v6.js"):
            await r.fulfill(status=200, content_type="application/javascript", body=JS, headers={"access-control-allow-origin": "*"})
            return
        if pu.path.endswith("/blf-v6.css"):
            await r.fulfill(status=200, content_type="text/css", body=CSS)
            return
        if u == PROXY_URL or u.startswith(PROXY_URL):
            if req.method == "OPTIONS":
                await r.fulfill(status=204, headers={"access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST,OPTIONS"})
                return
            body = req.post_data or ""
            try:
                keys = sorted(json.loads(body).keys())
            except Exception:
                keys = ["<non-json>"]
            log["proxy"].append({"method": req.method, "payload_keys": keys})
            if hang_proxy:
                # Simulate an upstream that never responds, to exercise the
                # client's 12s AbortController timeout. Never resolved.
                await asyncio.sleep(60)
                return
            await r.fulfill(status=200, content_type="application/json", body=json.dumps({"ok": True}), headers={"access-control-allow-origin": "*"})
            return
        if any(b in u for b in BANNED_SUBSTRINGS):
            log["banned"].append({"method": req.method, "resource_type": req.resource_type})
            await r.abort()
            return
        if "appointmentcore.com" in u:
            log["nav"].append(u[:120])
            await r.fulfill(status=200, content_type="text/html", body="<html><body>mock booking page</body></html>")
            return
        await r.abort()

    await ctx.route("**/*", route)
    page = await ctx.new_page()
    await page.add_init_script(
        """
        (function(){
          var info = console.info;
          console.info = function(){
            if (arguments[0] === '[blf-v6] non-production host, live write skipped') window.__blfInfo(arguments[0]);
            return info.apply(this, arguments);
          };
        })();
        """
    )
    await page.expose_binding("__blfInfo", lambda src, x: log["info"].append(x))
    pushes = []
    await page.expose_binding("__blfRec", lambda src, x: pushes.append(x))
    await page.add_init_script(
        """
        (function(){
          var dl = window.dataLayer = window.dataLayer || [];
          var op = Array.prototype.push;
          dl.push = function(){
            for (var i=0;i<arguments.length;i++){
              var a = arguments[i];
              if (a && a.event === 'blf_form_success') { try { window.__blfRec(a); } catch(e){} }
            }
            return op.apply(this, arguments);
          };
        })();
        """
    )
    return ctx, page, log, pushes


async def fill_and_submit(page, cfg):
    for name, value in cfg["fields"].items():
        loc = page.locator(f"{cfg['form']} [name={name}]")
        assert await loc.count() == 1, f"Missing or duplicate field: {name}"
        await loc.fill(value)
    boxes = page.locator(f"{cfg['form']} input[type=checkbox]")
    for i in range(await boxes.count()):
        await boxes.nth(i).check()
    await page.locator(f"{cfg['form']} button[type=submit], {cfg['form']} button:not([type])").first.click()


async def scenario_production(browser, slug):
    cfg = PAGES[slug]
    label = f"{slug} production"
    ctx, page, log, pushes = await make_context(browser, "biglifefinancial.com", slug, slug)
    await page.goto(f"https://biglifefinancial.com/{slug}", wait_until="load", timeout=30000)
    await fill_and_submit(page, cfg)
    await page.locator(".blf-form-status").wait_for(state="visible")

    rec(f"{label}: exactly one proxy POST (not the real webhook)", len(log["proxy"]) == 1, log["proxy"])
    rec(f"{label}: never requested a webhook endpoint", len(log["banned"]) == 0, log["banned"])
    thanks_text = await page.evaluate("() => { const b = document.querySelector('.blf-form-status'); return b ? b.textContent : null }")
    rec(f"{label}: thank-you shown", bool(thanks_text), thanks_text)
    rec(f"{label}: no preview label in production", thanks_text is not None and "Preview only" not in thanks_text, thanks_text)
    rec(f"{label}: exactly one blf_form_success push", len(pushes) == 1, pushes)

    if slug == "health-insurance":
        await page.wait_for_timeout(2000)
        rec(f"{label}: redirected to the booking calendar (mocked)", any("appointmentcore" in n for n in log["nav"]), log["nav"])

    await ctx.close()


async def scenario_nonproduction(browser, slug, host, scheme="https"):
    cfg = PAGES[slug]
    label = f"{slug} nonprod [{scheme}://{host}]"
    ctx, page, log, pushes = await make_context(browser, host, slug, slug)
    await page.goto(f"{scheme}://{host}/{slug}", wait_until="load", timeout=30000)
    await fill_and_submit(page, cfg)
    await page.wait_for_timeout(1500)

    rec(f"{label}: no proxy request made", len(log["proxy"]) == 0, log["proxy"])
    rec(f"{label}: skipped-write message logged once", len(log["info"]) == 1, log["info"])
    rec(f"{label}: no blf_form_success push", len(pushes) == 0, pushes)
    thanks_text = await page.evaluate("() => { const b = document.querySelector('.blf-form-status'); return b ? b.textContent : null }")
    rec(f"{label}: thank-you shown", bool(thanks_text), thanks_text)
    rec(f"{label}: visible 'Preview only' label", thanks_text is not None and "Preview only" in thanks_text, thanks_text)

    if slug == "health-insurance":
        await page.wait_for_timeout(2000)
        rec(f"{label}: health form never navigates to AppointmentCore outside production", len(log["nav"]) == 0, log["nav"])

    await ctx.close()


async def scenario_honeypot(browser):
    slug = "contact-us"
    cfg = PAGES[slug]
    label = f"{slug} honeypot"
    ctx, page, log, pushes = await make_context(browser, "biglifefinancial.com", slug, slug)
    await page.goto(f"https://biglifefinancial.com/{slug}", wait_until="load", timeout=30000)
    hidden = await page.evaluate(
        f"""() => {{
          const el = document.querySelector("{cfg['form']} [name=blf_company_website]");
          if (!el) return null;
          const cs = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return {{
            tabindex: el.getAttribute('tabindex'),
            ariaHidden: el.getAttribute('aria-hidden'),
            autocomplete: el.getAttribute('autocomplete'),
            offscreen: rect.left < 0 || cs.opacity === '0',
          }};
        }}"""
    )
    rec(f"{label}: honeypot field exists and is hidden from real users", hidden is not None and hidden["tabindex"] == "-1" and hidden["ariaHidden"] == "true" and hidden["autocomplete"] == "off" and hidden["offscreen"], hidden)
    await ctx.close()


async def scenario_timeout(browser):
    slug = "contact-us"
    cfg = PAGES[slug]
    label = f"{slug} timeout"
    ctx, page, log, pushes = await make_context(browser, "biglifefinancial.com", slug, slug, hang_proxy=True)
    await page.goto(f"https://biglifefinancial.com/{slug}", wait_until="load", timeout=30000)
    btn_label_before = await page.evaluate(f"() => {{ const b = document.querySelector('{cfg['form']} button[type=submit], {cfg['form']} button:not([type])'); return b ? b.textContent : null }}")
    await fill_and_submit(page, cfg)
    await page.wait_for_timeout(500)
    disabled_during = await page.evaluate(f"() => {{ const b = document.querySelector('{cfg['form']} button[type=submit], {cfg['form']} button:not([type])'); return b ? b.disabled : null }}")
    rec(f"{label}: button disabled while sending", disabled_during is True, disabled_during)
    # The client aborts its fetch after 12s; give it margin before asserting recovery.
    await page.wait_for_timeout(13000)
    state_after = await page.evaluate(
        f"""() => {{
          const b = document.querySelector('{cfg['form']} button[type=submit], {cfg['form']} button:not([type])');
          const err = document.querySelector('{cfg['form']} .blf-form-error');
          return {{ disabled: b ? b.disabled : null, label: b ? b.textContent : null, errorShown: err ? !err.hidden : false }};
        }}"""
    )
    rec(f"{label}: button re-enabled after timeout", state_after["disabled"] is False, state_after)
    rec(f"{label}: button label restored after timeout", state_after["label"] == btn_label_before, state_after)
    rec(f"{label}: error message shown after timeout", state_after["errorShown"] is True, state_after)
    await ctx.close()


async def scenario_guard_without_root(browser):
    ctx, page, log, pushes = await make_context(browser, "preview.example", "contact-us", "contact-us")
    await page.goto("https://preview.example/contact-us")
    await page.evaluate("document.body.innerHTML = '<form><input name=email value=test@example.com><button>Send</button></form>'")
    await page.add_script_tag(content=JS)
    state = await page.evaluate("""() => {
        const form = document.querySelector('form');
        const event = new Event('submit', {bubbles: true, cancelable: true});
        form.dispatchEvent(event);
        return {method: form.method, prevented: event.defaultPrevented};
    }""")
    rec("form without #blf-v6: native GET guarded", state == {"method": "post", "prevented": True}, state)
    rec("form without #blf-v6: no writes", not log["proxy"] and not log["banned"])
    await ctx.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            args=["--proxy-server=http://127.0.0.1:9", "--proxy-bypass-list=<-loopback>", "--host-resolver-rules=MAP * ~NOTFOUND"],
        )
        try:
            for slug in PAGES:
                await scenario_production(browser, slug)
            for slug in PAGES:
                await scenario_nonproduction(browser, slug, "preview.example")
            # scheme/port guard: production hostname but wrong scheme or port must still be treated as non-production
            await scenario_nonproduction(browser, "contact-us", "biglifefinancial.com", scheme="http")
            await scenario_guard_without_root(browser)
            await scenario_honeypot(browser)
            await scenario_timeout(browser)
        finally:
            await browser.close()

    failed = [r for r in results if not r["pass"]]
    print(f"\nTOTAL {len(results)} failed {len(failed)}")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())
