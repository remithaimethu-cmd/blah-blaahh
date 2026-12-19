import creditsData from "./sources/photography.json";
import { media } from "./media";
import { hotels } from "./products";

// The order matches sites followed by the additional journal towns.
const places = [
  "3",
  "2",
  "0",
  "10",
  "9",
  "4",
  "5",
  "8",
  "jaffna",
  "6",
  "7",
  "colombo",
  "1",
  "udawalawe",
  "pinnawala",
  "peradeniya",
  "horton",
  "ramboda",
  "weligama",
  "pasikuda",
  "negombo",
  "bentota",
  "polonnaruwa",
  "hotel9",
];
const property = [
  "hotel0",
  "hotel1",
  "hotel2",
  null,
  "hotel4",
  null,
  "hotel6",
  null,
  "uga3",
  "hotel9",
];
const travel = [21, 28, 80, 87, 88, 78, 94, 95, 75, 27];
export function photography(
  ls: (k: string) => string[],
  t: (k: string) => string,
  towns: string[],
) {
  const photo = (key: string, alt: string) =>
    `<img loading="lazy" decoding="async" width="800" height="500" class="scenePhoto" src="${media(key + (/^\d+$/.test(key) ? ".jpg" : ".webp"))}" alt="${alt}">`;
  const img = (i: number) =>
    photo(
      places[i],
      i < 11 && i !== 8 ? ls("placeAlt")[i] : towns[i] + " · Sri Lanka",
    );
  const album = (i: number) =>
    photo("trip" + travel[i], ls("travelCaptions")[i]);
  const hotelPhoto = (i: number) => {
    const key = property[i];
    const town = hotels[i].split(" · ")[0];
    return key
      ? photo(key, hotels[i].split(" ★")[0])
      : img(towns.indexOf(town)) +
          `<span class="areaView">${t("areaView")} · ${town}</span>`;
  };
  const experience = (i: number) =>
    [
      () => img(1),
      () => img(10),
      () => img(0),
      () => img(2),
      () => album(6),
      () => img(3),
      () => album(4),
    ][i]();
  const tourPhoto = (i: number) => img([12, 18, 2, 7, 21, 1][i]);
  const guidePhoto = (i: number) =>
    i === 4
      ? album(7)
      : i === 10
        ? album(6)
        : img([11, 11, 11, 12, 0, 6, 1, 3, 2, 13, 1, 15][i]);
  const credits = () =>
    '<div class="credits">' +
    Object.entries(creditsData)
      .map(([key, x]) => {
        const name = property.includes(key)
          ? hotels[property.indexOf(key)].split(" ★")[0]
          : towns[places.indexOf(key)];
        return `<p><a href="${x.source}">${name}</a> · ${"author" in x ? x.author + ' · <a href="' + x.license + '">' + x.license.replace("https://creativecommons.org/licenses/", "CC ").replace("https://artlibre.org/licence/lal/en/", "Free Art License") + "</a>" : new URL(x.source).hostname} · WebP</p>`;
      })
      .join("") +
    "</div>";
  return { img, experience, tourPhoto, hotelPhoto, guidePhoto, credits };
}
// Side profiles, intentionally generic. No model or capacity promises.
export function vehicleArt(car: boolean) {
  const silhouette = car
    ? "M25 94 L28 72 Q30 64 76 58 L108 33 Q114 28 128 28 H173 Q184 28 215 54 L251 61 Q269 65 269 94 Z"
    : "M25 94 V31 Q25 20 39 20 H200 Q218 20 227 40 L240 60 L262 67 Q270 70 270 94 Z";
  const glass = car
    ? "M92 56 L117 35 H145 V56 Z M153 35 H174 L201 56 H153 Z"
    : "M37 30 H99 V59 H37 Z M107 30 H165 V59 H107 Z M173 30 H203 Q209 30 226 59 H173 Z";
  return `<svg class="vehicle" data-vehicle="${car ? "car" : "van"}" viewBox="0 0 300 130" aria-hidden="true"><g stroke="#2b2623" stroke-linejoin="round" stroke-width="3"><path d="${silhouette}" fill="${car ? "#3fa7b5" : "#e9b949"}"/><path d="${glass}" fill="#faf7f0"/><path d="M146 62V93m-22-24h11m24 0h11" fill="none"/>${[73, 222].map((x) => `<circle cx="${x}" cy="94" r="20" fill="#514a45"/><circle cx="${x}" cy="94" r="10" fill="#faf7f0"/>`).join("")}</g></svg>`;
}
