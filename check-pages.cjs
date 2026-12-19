const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");

(async () => {
  if (!process.argv.includes("--live")) await require("./matrix.cjs")();
  const live = process.argv.includes("--live");
  const base = "https://remithaimethu-cmd.github.io/blah-blaahh/";
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [390, 1440]) {
      const p = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      if (!live)
        await p.route("**/*", (route) => {
          const url = route.request().url();
          const file = url.startsWith(base)
            ? url.slice(base.length) || "index.html"
            : "";
          return file && !file.includes("..") && fs.existsSync(file)
            ? route.fulfill({ path: file })
            : route.fulfill({ status: 404 });
        });
      await p.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
      assert.equal(await p.getAttribute("html", "data-assets"), "./public/");
      await p.waitForSelector(".photo img");
      await p.click(".photo");
      await p.click('[data-act="vibe 1"]');
      await p.click('[data-act="period 5"]');
      await p.click('[data-act="pin 10"]');
      await p.click('[data-act="add"]');
      assert.match(await p.innerText("#summary"), /Yala/);
      await p.keyboard.press("Escape");
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      assert.equal(await p.locator(".belt article").count(), 14);
      assert.deepEqual(errors, []);
      console.log(live ? "Live" : "Local", width, "passed");
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
