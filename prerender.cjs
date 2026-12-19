const fs = require("node:fs"),
  { chromium } = require("playwright");
const base = new URL(
  process.env.SITE_URL || "https://remithaimethu-cmd.github.io/blah-blaahh/",
).href.replace(/\/?$/, "/");
const template = fs.readFileSync("index.html", "utf8");
const aliases = {
  "about-us": "about",
  "our-teams": "our-team",
  "contact-us-page": "contact",
  faqs: "faq",
  trip: "tours",
};
for (const [i, k] of [
  "best-of-srilanka",
  "tropical-beach-escape",
  "glimpse-of-srilanka",
  "sl-cultural-triangle",
  "srilanka-ocean-wellness",
  "honeymoon-retreat",
].entries())
  aliases["trip/" + k] =
    "tours/" +
    [
      "best-of-sri-lanka",
      "tropical-beach-escape",
      "glimpse-of-sri-lanka",
      "cultural-triangle",
      "ocean-wellness",
      "honeymoon-retreat",
    ][i];
function write(k, html) {
  if (k) fs.mkdirSync(k, { recursive: true });
  fs.writeFileSync((k ? k + "/" : "") + "index.html", html);
}
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" });
    let html, err;
    p.on("pageerror", (e) => (err = e));
    await p.route("**/*", (r) => {
      const x = r.request().url().slice(base.length);
      if (r.request().isNavigationRequest())
        return r.fulfill({ contentType: "text/html", body: html });
      if (/^site\/index-[\w-]+\.js$/.test(x)) return r.fulfill({ path: x });
      return r.fulfill({ status: 204 });
    });
    const keys = [""];
    for (const k of keys) {
      const rel = k ? "../".repeat(k.split("/").length) : "./",
        url = base + (k ? k + "/" : "");
      html = template
        .replaceAll('="./', '="' + rel)
        .replace(
          "<html ",
          '<html data-root="' + rel + '" data-page="' + k + '" ',
        );
      await p.goto(url);
      if (err) throw Error(k + " " + err);
      const data = await p.evaluate(() => ({
        keys: window.pages,
        body: document.querySelector("main").innerHTML,
        title: document.title,
        description: (
          document.querySelector(".journal p")?.textContent ||
          document.querySelector("meta[name=description]").content
        ).slice(0, 145),
        image: document.querySelector('.journal .scenePhoto')?.src,
      }));
      if (!data.keys || data.body.includes(">undefined<"))
        throw Error("Bad route " + k);
      if (!k) keys.push(...data.keys.filter(Boolean));
      const title = esc(data.title),
        desc = esc(
          (k ? data.title.split(" |")[0] + " · " : "") + data.description,
        );
      const json = {
        "@context": "https://schema.org",
        "@type": k ? "WebPage" : "TravelAgency",
        name: k ? data.title : "Trip Sri Lanka",
        url,
        ...(k
          ? {
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [base, url].map((item, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item,
                  name: i ? data.title : "Trip Sri Lanka",
                })),
              },
            }
          : { telephone: "+94773507005", email: "serenev@sltnet.lk" }),
      };
      write(
        k,
        html
          .replace(/<title>.*?<\/title>/, "<title>" + title + "</title>")
          .replace(
            /<meta\s+name="description"[^>]*>/,
            `<meta name="description" content="${desc}"><link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${data.image || base + "public/0.jpg"}"><script type="application/ld+json">${JSON.stringify(json)}</script>`,
          )
          .replace("<main></main>", () => "<main>" + data.body + "</main>"),
      );
    }
    for (const [k, target] of Object.entries(aliases)) {
      const dest = "../".repeat(k.split("/").length) + target + "/";
      write(
        k,
        `<!doctype html><html lang="en"><title>Trip Sri Lanka</title><link rel="canonical" href="${base + target}/"><meta http-equiv="refresh" content="0;url=${dest}"><a href="${dest}">Trip Sri Lanka → ${target}</a></html>`,
      );
    }
    fs.writeFileSync(
      "sitemap.xml",
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        keys
          .map((k) => "<url><loc>" + base + (k ? k + "/" : "") + "</loc></url>")
          .join("\n") +
        "\n</urlset>",
    );
    fs.writeFileSync(
      "robots.txt",
      "User-agent: *\nAllow: /\nSitemap: " + base + "sitemap.xml\n",
    );
    fs.writeFileSync(
      "404.html",
      `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page missing | Trip Sri Lanka</title><body style="text-align:center;background:#f7f3e8;color:#2b2623;padding:10vh 1em;font:20px Georgia"><img width="160" src="${base}public/brand.png" alt="Trip Sri Lanka"><h1>404 · Off the map</h1><p>We couldn't find that page.</p><a href="${base}">Home</a> · <a href="${base}tours/">Tours</a> · <a href="${base}contact/">Contact</a></body></html>`,
    );
    console.log(keys.length, "routes", Object.keys(aliases).length, "aliases");
  } finally {
    await browser.close();
  }
})();
