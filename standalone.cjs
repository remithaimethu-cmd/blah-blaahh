const fs = require("node:fs");
const read = (f) => fs.readFileSync("dist/" + f, "utf8");
const assets = Object.fromEntries(
  fs
    .readdirSync("dist/assets")
    .map((f) => "assets/" + f)
    .concat(fs.readdirSync("public"))
    .map((f) => {
      const ext = f.split(".").pop();
      return [
        f,
        "data:" +
          {
            jpg: "image/jpeg",
            png: "image/png",
            svg: "image/svg+xml",
            webp: "image/webp",
            webmanifest: "application/manifest+json",
            woff: "font/woff",
            woff2: "font/woff2",
          }[ext] +
          ";base64," +
          fs.readFileSync("dist/" + f).toString("base64"),
      ];
    }),
);
const manifest = JSON.parse(read("site.webmanifest"));
manifest.icons.forEach((i) => (i.src = assets[i.src]));
assets["site.webmanifest"] =
  "data:application/manifest+json;base64," +
  Buffer.from(JSON.stringify(manifest)).toString("base64");
const page = read("index.html")
  .replace(/href="\/([^"]+?)"/g, (raw, name) =>
    !name.includes("/") && assets[name] ? 'href="' + assets[name] + '"' : raw,
  )
  .replace(/<script .*?src="\/(.*?)"><\/script>/, (_, f) => {
    const js = read(f)
      .replace(
        /src="\/([\w-]+\.png)"/g,
        (_, name) => 'src="' + assets[name] + '"',
      )
      .replace(/"\/([\w-]+\.(?:jpg|png|webp))"/g, (raw, key) =>
        assets[key] ? "localFiles[" + JSON.stringify(key) + "]" : raw,
      )
      .replace(
        /\/(trip|fair)?\$\{([^}]+)\}\.(png|jpg|webp)/g,
        (_, prefix, expr, ext) =>
          '${localFiles["' +
          (prefix || "") +
          '"+(' +
          expr +
          ")" +
          '+".' +
          ext +
          '"]}',
      );
    return (
      '<script type="module">const localFiles=' +
      JSON.stringify(
        Object.fromEntries(
          Object.entries(assets).filter(([f]) => !f.includes("/")),
        ),
      ) +
      ";" +
      js +
      "</script>"
    );
  })
  .replace(
    /<link rel="stylesheet".*?href="\/(.*?)">/,
    (_, f) =>
      "<style>" +
      read(f).replace(/url\(\/?([^()]+)\)/g, (raw, path) =>
        assets[path] ? "url(" + assets[path] + ")" : raw,
      ) +
      "</style>",
  );
fs.writeFileSync("Trip Sri Lanka.html", page);
