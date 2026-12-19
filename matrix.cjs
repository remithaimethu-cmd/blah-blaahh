const assert = require("node:assert/strict"),
  fs = require("fs"),
  { chromium } = require("playwright");
const base = fs
  .readFileSync("robots.txt", "utf8")
  .split("Sitemap: ")[1]
  .trim()
  .replace("sitemap.xml", "");
const routes = [
  ...fs.readFileSync("sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
].map((m) => m[1]);
async function verify() {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const errors = [];
    for (const [i, width] of [320, 390, 768, 1024, 1440, 1920].entries()) {
      const p = await browser.newPage({
        viewport: { width, height: 900 },
        colorScheme: i % 2 ? "dark" : "light",
        reducedMotion: i % 2 ? "reduce" : "no-preference",
      });
      p.setDefaultTimeout(6000);
      p.on("pageerror", (e) => errors.push(e.message));
      await p.route("**/*", (r) => {
        let x = r.request().url().split(/[?#]/)[0];
        if (!x.startsWith(base)) throw Error(x);
        x = x.slice(base.length);
        if (!x || x.endsWith("/")) x += "index.html";
        if (!fs.existsSync(x)) {
          errors.push(x);
          return r.fulfill({ status: 404 });
        }
        return r.fulfill({ path: x });
      });
      const lang = ["en", "fr", "ru", "es", "it", "en"][i];
      await p.addInitScript(
        (l) => localStorage.setItem("trip-language", l),
        lang,
      );
      for (const url of new Set([
        base,
        base + "tours/",
        base + "tours/best-of-sri-lanka/",
        base + "travel-guide/island-by-the-month/",
        ...routes.filter((_, j) => j % 6 === i),
      ])) {
        await p.goto(url, { waitUntil: "domcontentloaded" });
        await p.waitForFunction(() => window.pages);
        assert.equal(await p.getAttribute("html", "lang"), lang);
        assert.equal(await p.getAttribute("link[rel=canonical]", "href"), url);
        const bad = await p.evaluate(() =>
          [
            ...document.querySelectorAll(
              "header .wrap,.journal,.tile,.pairs,.footerGrid",
            ),
          ]
            .filter((x) => x.scrollWidth > x.clientWidth + 5)
            .map(
              (x) => x.className + ":" + x.scrollWidth + "/" + x.clientWidth,
            ),
        );
        if (bad.length) errors.push([url, width, ...bad]);
      }
      await p.goto(base + "tours/best-of-sri-lanka/");
      await p.click('.journal [data-brief="0"]');
      const fill = (id, value) => p.fill("#" + id, value);
      await fill("adults", "3");
      assert.doesNotMatch(await p.innerText("#summary"), /US\$1,440/);
      await fill("adults", "2");
      assert.match(await p.innerText("#summary"), /1,440/);
      await fill("kids", "1");
      await fill("daily", "90");
      assert.match(await p.innerText("#summary"), /3240/);
      await p.click("#advance");
      await p.click("#advance");
      assert.equal(await p.locator("#send a").count(), 0);
      for (const [id, value] of Object.entries({
        customer: "Sample Guest",
        email: "example@example.com",
        country: "Test",
        phone: "12345678",
        age0: "7",
      }))
        await fill(id, value);
      await p.check("[name=consent]");
      await p.click("#advance");
      assert.match(
        await p.getAttribute("#send a.green", "href"),
        /^https:\/\/wa.me\/94773507005/,
      );
      assert.match(
        decodeURIComponent(
          await p.getAttribute("#send a[href^=mailto]", "href"),
        ),
        /Sample Guest/,
      );
      await p.keyboard.press("Escape");
      console.log(width, lang, "checked");
      await p.close();
    }
    assert.deepEqual(errors, []);
    console.log("Passed", routes.length, "direct routes");
  } finally {
    await browser.close();
  }
}
module.exports = verify;
if (require.main === module) verify();
