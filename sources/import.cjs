const fs = require("fs");
const html = fs.readFileSync("sources/operator1.html", "utf8");
const people = [
  ...html.matchAll(
    /font-bold text-sm text-stone-900.>([^<]+)<\/div><div class=.text-xs text-stone-500.>([^<]+)/g,
  ),
].map((m) => [m[1].replaceAll("&amp;", "&"), m[2]]);
const reviews = [
  ...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gs),
]
  .map((m) => JSON.parse(m[1]))
  .find(Array.isArray);
const legacy = require("./legacy.json");
const output = reviews.map((entry, i) => {
  const [name, country] = people[i];
  if (entry.author.name !== name || entry.reviewRating.bestRating !== 5)
    throw Error(name);
  const match = name.includes("Bolger") ? legacy[4] : null;
  return {
    name: match?.name || name,
    country,
    year: match?.year || null,
    rating: entry.reviewRating.ratingValue,
    source: "Serene Vacations Lanka",
    url: "https://serenevacation.com/reviews",
    context: match?.context || "",
    excerpt: match?.excerpt || "",
    text: entry.reviewBody,
    legacy: match ? 4 : null,
  };
});
legacy
  .slice(0, 4)
  .forEach((e, i) =>
    output.push({
      ...e,
      url: "",
      source: "Trip Sri Lanka",
      text: "",
      legacy: i,
    }),
  );
fs.writeFileSync("reviews.json", JSON.stringify(output, null, 2));
