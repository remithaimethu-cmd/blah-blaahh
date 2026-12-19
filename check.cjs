const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [1440, 390]) {
      const p = await b.newPage({
        viewport: { width, height: 930 },
        deviceScaleFactor: width === 390 ? 1 : 0.6,
        reducedMotion: "reduce",
      });
      p.setDefaultTimeout(20000);
      p.setDefaultNavigationTimeout(60000);
      let errors = [];
      p.on("pageerror", (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.on("requestfailed", (r) => errors.push(r.url().slice(0, 100)));
      await p.goto(pathToFileURL("Trip Sri Lanka.html").href);
      await p.evaluate(() => document.fonts.ready);
      const click = (act) =>
        p
          .locator('[data-act="' + act + '"]:visible')
          .first()
          .click();
      await p.screenshot({ path: width + ".jpg" });
      await p.evaluate(() => document.querySelector("#guide").scrollIntoView());
      await p.screenshot({ path: width + "map.jpg", fullPage: false });
      await p.evaluate(() =>
        window.scrollTo(
          0,
          document.querySelector(".atlas").getBoundingClientRect().top +
            scrollY -
            100,
        ),
      );
      await p.screenshot({ path: width + "atlas.jpg" });
      await p.evaluate(() =>
        document.querySelector("#reviews").scrollIntoView(),
      );
      await p.screenshot({ path: width + "reviews.jpg" });
      assert.equal(await p.locator("#stories a").count(), 0);
      assert.equal(await p.locator("#stories .badge,#stories .note").count(),0)
      assert.equal(await p.locator("footer .social[aria-label] i.fa-brands").count(),4)
      assert.doesNotMatch(await p.innerText("footer"),/Serene Vacations|↗/i)
      assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector("header summary"),"::after").content),"none")
      await p.click('[data-read="0"]');
      assert.equal(await p.locator("dialog .reviewPage small,dialog .reviewPage a").count(),0)
      await p.keyboard.press("Escape");
      for (const id of ["#travelers", "#fairs", "#destinations", "footer"]) {
        await p.evaluate(
          (id) => document.querySelector(id).scrollIntoView(),
          id,
        );
        await p.waitForTimeout(320);
        await p.screenshot({ path: width + id.replace("#", "") + ".jpg" });
      }
      for (const id of ["#travelBook", "#tradeBook"]) {
        await p.click(id + ' [data-turn="1"]');
        assert.match(await p.innerText(id + " output"), /^2/);
        await p.locator(id + " .bookstage").press("ArrowLeft");
        await p.locator(id + ' [data-open="0"]').click();
        await p.keyboard.press("Escape");
      }
      await click("vibe 1");
      await click("spot 10");
      await click("stop 10");
      await click("carry 10");
      assert.match(await p.innerText("#quote"), /Yala/);
      await click("plan");
      assert.match(await p.innerText("#summary"), /Yala/);
      await p.keyboard.press("Escape");
      await click("reset");
      assert.equal(await p.locator(".belt article").count(), 14);
      await p.click('[data-move="1"]');
      await p.locator(".viewport").press("ArrowRight");
      assert.match(await p.innerText(".storyControls span"), /^3/);
      await p.locator(".viewport").press("Home");
      const pos = await p.locator(".viewport").boundingBox();
      await p.mouse.move(pos.x + 250, pos.y + 180);
      await p.mouse.down();
      await p.mouse.move(pos.x + 50, pos.y + 180, { steps: 6 });
      await p.mouse.up();
      assert.match(await p.innerText(".storyControls span"), /^2/);
      await p.locator("#about").screenshot({ path: "about.jpg" });
      await p.click("#theme");
      for (let lang of ["fr", "ru", "it", "es", "en"]) {
        await p.selectOption("#language", lang);
        assert.equal(await p.getAttribute("html", "lang"), lang);
        await p.evaluate(() => window.scrollTo(0, 0));
        if (lang === "ru") await p.screenshot({ path: width + "dark.jpg" });
        const overflow = await p.evaluate(() =>
          [
            ...document.querySelectorAll(
              "header,.intro,.choices,#vibes button,.tools,.activity,.sitemap",
            ),
          ]
            .filter((e) => e.scrollWidth > e.clientWidth + 4)
            .map((e) => [e.className, e.scrollWidth, e.clientWidth]),
        );
        assert.deepEqual(overflow, []);
        await click("plan");
        assert.ok(await p.isVisible("#brief"));
        await p.keyboard.press("Escape");
      }
      await p.selectOption("#language", "fr");
      await p.reload();
      assert.equal(await p.getAttribute("html", "lang"), "fr");
      assert.equal(await p.getAttribute("html", "data-theme"), "dark");
      await p.selectOption("#language", "en");
      if (width === 390) {
        await click("menu");
        await p.click("dialog summary");
        await p.keyboard.press("Escape");
      }
      for (let i = 0; i < 12; i++) {
        await click("period " + i);
        assert.equal(await p.locator("#pins button").count(), 12);
        assert.match(await p.innerText(".metrics"), /mm/);
      }
      await click("mode 1");
      assert.equal(await p.locator(".metrics").count(), 0);
      await click("mode 2");
      await click("region 1");
      assert.equal(await p.locator(".compare button").count(), 5);
      await p.locator(".land .z4").dispatchEvent("click");
      assert.equal(await p.innerText(".inspector h3"), "Jaffna");
      await click("mode 0");
      await click("pin 10");
      await p.evaluate(() =>
        window.scrollTo(
          0,
          document.querySelector(".atlas").getBoundingClientRect().top +
            scrollY -
            100,
        ),
      );
      await p.screenshot({ path: width + "night.jpg" });
      await click("add");
      assert.match(await p.innerText("#summary"), /Yala/);
      await p.keyboard.press("Escape");
      for (let s of [
        "next",
        "next",
        "vibe 3",
        "type 2",
        "size 0",
        "size 2",
        "size 1",
        "reset",
        "plan",
        "pick whale",
      ])
        await click(s);
      await p.fill("#from", "2027-03-10");
      await p.fill("#to", "2027-03-22");
      assert.match(await p.innerText("#summary"), /2027-03-22/);
      await p.keyboard.press("Escape");
      await click("help");
      await click("close");
      if (width === 390) {
        await click("menu");
        await click("hotels");
      } else await click("plan");
      if (width === 390) await click("hotel 1");
      await p.keyboard.press("Escape");
      assert.deepEqual(
        await p.evaluate(() =>
          [...document.querySelectorAll('a[href^="#"]')]
            .filter((a) => a.hash && !document.querySelector(a.hash))
            .map((a) => a.hash),
        ),
        [],
      );
      await p.evaluate(async () => {
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      console.log(
        width,
        errors,
        await p.evaluate(() =>
          [...document.images]
            .filter((i) => !i.naturalWidth)
            .map((i) => i.src.slice(0, 50)),
        ),
      );
      assert.deepEqual(errors, []);
    }
  } finally {
    await b.close();
  }
})();
