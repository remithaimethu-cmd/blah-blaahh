const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  let b = await chromium.launch({ channel: "chrome" });
  try {
    const context = await b.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      colorScheme: "dark",
    });
    let p = await context.newPage(); p.setDefaultTimeout(30000);
    p.on("pageerror", error => { throw error });
    const c = await p.context().newCDPSession(p);
    await p.goto(require("url").pathToFileURL("Trip Sri Lanka.html").href);
    assert.equal(await p.getAttribute("html", "data-theme"), "dark");
    for (const id of ["#travelBook", "#tradeBook", "#stories"]) {
      let target = id + (id === "#stories" ? " .viewport" : " .bookstage");
      await p.evaluate(
        (s) =>
          document
            .querySelector(s)
            .scrollIntoView({ block: "center", behavior: "instant" }),
        target,
      );
      await p.waitForTimeout(900);
      const pos = await p.locator(target).boundingBox();
      for (let [type, x] of [
        ["touchStart", 280],
        ["touchMove", 248],
        ["touchMove", 135],
        ["touchMove", 54],
        ["touchEnd", 0],
      ])
        await c.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: x ? [{ x, y: pos.y + pos.height * 0.46 }] : [],
        });
      await p.waitForTimeout(600);
      let label = await p.innerText(
        id + (id === "#stories" ? " .storyControls span" : " output"),
      );
      console.log(id, label);
      assert.match(label, /^2/);
    }
    // Keep synthetic CDP swipe momentum separate from Playwright tap tests.
    await c.detach();
    const fresh = await p.context().newPage();
    await fresh.goto(p.url());
    await p.close();
    p = fresh;
    p.on("pageerror", error => { throw error });
    for (const lang of ["fr", "ru", "it", "es", "en"]) {
      await p.selectOption("#language", lang);
      await p.evaluate(async () => {
        await document.fonts.ready;
        window.scrollTo({top:0,behavior:"instant"});
        await new Promise(resolve => requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      await p.locator('header [data-act="plan"]').tap();
      await p.waitForSelector("#brief");
      await p.locator("#advance").tap();
      await p.waitForSelector("#customer");
      await p.locator("dialog .close").tap();
      console.log(
        lang,
        await p.evaluate(async () => {
          for (let i = 0; i < 7; i++) {
            document.querySelector('[data-act="vibe ' + i + '"]').click();
            for (const s of Array.from(
              document.querySelectorAll(".destTabs button"),
            ).map((el) => el.dataset.act)) {
              document.querySelector('.mini [data-act="' + s + '"]').click();
              const photo = document.querySelector(".window img");
              photo.loading = "eager";
              await photo.decode();
              if (
                document.querySelector(".spotBody h3").innerText !==
                document.querySelector(".destTabs [aria-pressed=true]")
                  .innerText
              )
                throw Error(s);
            }
          }
          return [
            document.documentElement.scrollWidth,
            document.querySelectorAll(".rating").length,
            document.querySelectorAll(".noRating").length,
          ];
        }),
      );
    }
  } finally {
    await b.close();
  }
})();

