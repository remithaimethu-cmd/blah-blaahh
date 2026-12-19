import geometry from "./geography.json";
import climate from "./climate.json";
import { translate } from "./locale";
// Longitude and latitude at the attraction, sticker, builder interest, region,
// climate station, leader side and row, recommended inclusive month window.
type Site = [
  string,
  number,
  number,
  string,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];
export const sites: Site[] = [
  ["Galle", 80.217, 6.027, "light", 3, 0, 340, 0, 462, 12, 4],
  ["Mirissa", 80.46, 5.948, "whale", 0, 0, 340, 0, 539, 11, 4],
  ["Sigiriya", 80.76, 7.957, "rock", 3, 2, 338, 1, 239, 1, 9],
  ["Nuwara Eliya", 80.77, 6.97, "tea", 6, 3, 343, 1, 341, 1, 4],
  ["Arugam Bay", 81.837, 6.84, "surf", 6, 1, 339, 1, 420, 5, 9],
  ["Nilaveli", 81.19, 8.68, "boat", 0, 1, 345, 1, 68, 5, 9],
  ["Minneriya", 80.89, 8.04, "elephant", 1, 2, 338, 1, 155, 7, 9],
  ["Dambulla", 80.65, 7.857, "lotus", 3, 2, 338, 0, 165, 1, 9],
  ["Jaffna", 80.01, 9.662, "tuk", 3, 4, 341, 0, 62, 2, 9],
  ["Kandy", 80.64, 7.29, "lotus", 3, 3, 342, 0, 268, 1, 3],
  ["Yala", 81.45, 6.38, "peacock", 1, 0, 43497, 1, 510, 2, 7],
  ["Colombo", 79.85, 6.93, "tuk", 3, 0, 227, 0, 368, 12, 3],
];
const districts = [
  [
    "Galle",
    "Hambantota",
    "Matara",
    "Colombo",
    "Gampaha",
    "Kalutara",
    "Puttalam",
    "Monaragala",
  ],
  ["Ampara", "Batticaloa", "Trincomalee"],
  ["Polonnaruwa", "Anuradhapura", "Kurunegala", "Matale"],
  ["Badulla", "Ratnapura", "Kandy", "Kegalle", "Nuwara Eliya"],
  ["Jaffna", "Kilinochchi", "Mannar", "Mullaitivu", "Vavuniya"],
];
const { west, north, scale, ratio } = geometry.projection;
const coord = ([, lon, lat]: Site) => [
  (lon - west) * scale * ratio,
  (north - lat) * scale,
];
const paths = districts.map(
  (names, i) =>
    `<path data-area="${i}" fill-rule="evenodd" d="${geometry.districts
      .filter((d) => names.includes(d.name))
      .map((d) => d.path)
      .join("")}"/>`,
);
const station = (id: number) => climate.find((c) => c.id === id)!;
export function inSeason(site: Site, month: number) {
  const [, , , , , , , , , a, b] = site;
  return a > b
    ? month + 1 >= a || month + 1 <= b
    : month + 1 >= a && month + 1 <= b;
}
export function suggested(month: number, region?: number) {
  const ranking = [1, 10, 3, 2, 4, 5, 6, 6, 4, 7, 11, 0];
  const choices = [ranking[month], ...sites.map((_, i) => i)].filter(
    (i) => region === undefined || sites[i][5] === region,
  );
  return choices.find((i) => inSeason(sites[i], month)) ?? choices[0];
}
export function atlas(
  lang: string,
  months: string[],
  month: number,
  selected: number,
  view: number,
  art: (s: string) => string,
) {
  const words = (key: string) => translate(lang, key).split(";");
  const areas = words("regions"),
    terms = words("season"),
    other = words("window");
  const site = sites[selected],
    [name, , , stamp, , region, id, , , start, end] = site;
  const season = [0, 0, 1, 1, 2, 2, 2, 2, 2, 3, 3, 0][month];
  const lookup = (id: number) => station(id).months[month].map(Math.round);
  const [min, max, rain] = lookup(id);
  const wet = rain >= 200 ? 2 : rain >= 100 ? 1 : 0;
  const best = inSeason(site, month);
  const weather = `<div class="metrics"><span>${terms[7]}<b>${station(id).name}</b></span><span>°C<b>${min}–${max}°</b></span><span>${terms[6]}<b>${rain} mm</b></span></div>`;
  const compare = areas
    .map((title, i) => {
      const index = i === region ? selected : suggested(month, i);
      const [place, , , , , , sid] = sites[index];
      const [low, high, mm] = lookup(sid);
      return `<button data-act="region ${i}" aria-pressed="${region === i}"><span>${title}<b>${place}</b>${station(sid).name !== place ? terms[7] + " · " + station(sid).name : ""}</span><strong>${low}–${high}°C</strong><strong>${mm} mm</strong></button>`;
    })
    .join("");
  const primary = words("activities")[selected],
    extra = words("extras")[selected];
  const sources =
    id === 43497
      ? '<a target="_blank" rel="noopener" href="https://openjicareport.jica.go.jp/pdf/11720414_02.pdf#page=9">JICA ↗</a> · <a target="_blank" rel="noopener" href="https://www.dwd.de/DWD/klima/beratung/ak/ak_434970_di.pdf">DWD ↗</a>'
      : `<a target="_blank" rel="noopener" href="https://worldweather.wmo.int/en/city.html?cityId=${id}">WMO · ${station(id).name} ↗</a>`;
  const recommended = `<div class="excursions"><b>${terms[5]}</b><ul><li>${best ? primary : extra}</li><li>${best ? extra : other[0] + " · " + months[start - 1] + " – " + months[end - 1] + " · " + primary}</li></ul></div>`;
  const context = `<div class="wind"><b>${words("monsoon")[season]}</b> · ${words("marine")[season]}</div>`;
  const panel = `<div class="inspector" aria-live="polite">
 <small>${months[month]} · ${areas[region]}</small><h3>${name}</h3>
 ${view === 2 ? `<div class="compare">${compare}</div>` : view === 0 ? weather : ""}
 <div class="reason"><b>${best ? "✦ " + terms[3] : other[0] + " · " + months[start - 1] + " – " + months[end - 1]}</b>
 ${best ? words("timing")[selected] + " " : ""}${view === 1 ? other[1] : terms[wet]}</div>
 ${view === 2 ? `<p>${best ? primary : extra}</p>` : recommended}
 <button class="btn coral" data-act="add">${terms[8]} →</button></div>`;
  const lines = sites
    .map((s, i) => {
      const [x, y] = coord(s);
      const side = s[7] ? 474 : 126;
      return `<g class="leader ${i === selected ? "chosen" : ""}"><path d="M${x} ${y} L${side} ${s[8]}"/><circle tabindex="-1" data-point="${i}" cx="${x}" cy="${y}" r="${i === selected ? 8 : 5}"/></g>`;
    })
    .join("");
  const pins = sites
    .map(
      (s, i) =>
        `<button class="callout ${inSeason(s, month) ? "prime" : ""}" style="top:${s[8] / 5.8}%;left:${s[7] ? 86 : 14}%" data-act="pin ${i}" aria-pressed="${selected === i}" title="${words("activities")[i]}">${art(s[3])}<span>${s[0]}</span></button>`,
    )
    .join("");
  return `${view !== 1 ? context : ""}<div class="atlas">${panel}
 <div class="chart"><div class="sheet">
 <svg viewBox="0 0 600 580" aria-hidden="true">
 <defs><pattern id="wavelets" width="49" height="34" patternUnits="userSpaceOnUse"><path d="M6 7q6 5 12 0t12 0" fill="none" stroke="currentColor" opacity=".16"/></pattern></defs>
 <rect width="600" height="580" fill="url(#wavelets)"/>
 <g class="land">${paths.map((p, i) => p.replace("<path", `<path class="zone z${i} ${i === region ? "current" : ""}"`)).join("")}</g>
 <image width="600" height="580" href="${geometry.terrain}" pointer-events="none"/>
 ${lines}
 <path d="M390 60l9-30 9 30-9-7Z" fill="currentColor"/><text x="399" y="23" text-anchor="middle" fill="currentColor" font-weight="bold">N</text>
 </svg><div id="pins">${pins}</div></div>
 <div class="key">✦ ${terms[3]} · ▴ ${other[2]} &gt; 450 m</div>
 <div class="zoneKeys" aria-label="${other[3]}">${areas.map((a, i) => `<button data-act="region ${i}" aria-pressed="${region === i}"><i class="z${i}"></i>${a}</button>`).join("")}</div></div></div>
 <div class="credits">${view !== 1 ? `${translate(lang, "normals")} ${sources} · ` : ""}<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a> · <a href="https://www.geoboundaries.org/" target="_blank" rel="noopener">geoBoundaries</a> · <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Mapzen</a></div>`;
}
