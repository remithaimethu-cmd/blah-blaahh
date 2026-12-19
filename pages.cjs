// GitHub Pages serves main at the repository root. Keep the editable HTML in app/.
const fs = require("node:fs");
const read = (file) => fs.readFileSync(file, "utf8");
const files = fs.readdirSync("dist/assets");
fs.mkdirSync("site", { recursive: true });
for (const file of files)
  fs.copyFileSync("dist/assets/" + file, "site/" + file);
const page = read("dist/index.html")
  .replace('<html lang="en">', '<html lang="en" data-assets="./public/">')
  .replaceAll('="./assets/', '="./site/')
  .replace(
    /href="\.\/((?:icon[^"]*|apple-touch-icon)\.(?:png|svg))"/g,
    'href="./public/$1"',
  );
if (!page.includes('src="./site/') || !page.includes("data-assets=")) {
  throw Error("Check the Vite output paths before publishing.");
}
const manifest = JSON.parse(read("public/site.webmanifest"));
manifest.icons.forEach((icon) => (icon.src = "./public/" + icon.src));
fs.writeFileSync("site.webmanifest", JSON.stringify(manifest, null, 2) + "\n");
fs.writeFileSync("index.html", page);
for (const file of fs.readdirSync("site")) {
  if (/^index-[\w-]+\.(js|css)$/.test(file) && !files.includes(file))
    fs.unlinkSync("site/" + file);
}
require("./prerender.cjs");
