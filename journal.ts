import { photography, vehicleArt } from "./photography";
import { translate } from "./locale";
import { sites } from "./map";
import { media } from "./media";
import {
  href,
  detail,
  product,
  pageKey,
  chosen,
  slugs,
  hotels,
  drives,
  routes,
  nights,
  matchTour,
  rates,
} from "./products";
import geometry from "./geography.json";
export const extra = [
  "Ella",
  "Udawalawe",
  "Pinnawala",
  "Peradeniya",
  "Horton Plains",
  "Ramboda Falls",
  "Weligama",
  "Pasikuda",
  "Negombo",
  "Bentota",
  "Polonnaruwa",
  "Wadduwa",
];
const towns = [...sites.map((x) => x[0]), ...extra];
const keys = [
  "",
  "our-team",
  "world-tours",
  "contact",
  "private-chauffeur",
  "airport-transfers",
  "travel-guide/itineraries",
  "payment-policy",
  "privacy-policy",
  "booking-cancellation-policy",
  "terms-and-conditions",
  "refunds",
  "cookies",
  "photo-consent",
  "experiences",
  "travel-guide/budget",
  "travel-guide/visa",
  "travel-guide/transport",
  "travel-guide/food",
  "travel-guide/wildlife",
  "travel-guide/family",
  "travel-guide/wellness",
  "travel-guide/first-visit",
  "offers",
  "feedback",
  "gallery",
  "operator",
  "attractions",
  "travel-guide/tips",
  "travel-guide/responsible",
  "travel-guide/honeymoon",
  "travel-guide/accessibility",
];
const related = [
  1, 1, 3, 0, 1, 1, 2, 3, 2, 0, 2, 0, 5, 2, 3, 3, 0, 0, 1, 0, 0, 4, 3, 4,
];
const neighbours = [
  1, 0, 7, 12, 10, 8, 2, 2, 5, 15, 4, 9, 3, 18, 9, 9, 3, 3, 1, 7, 11, 0, 2, 11,
];

export const guideKey = "travel-guide/island-by-the-month";
const coords: Record<string, number[]> = {
  Airport: [79.88, 7.18],
  Negombo: [79.84, 7.21],
  Pasikuda: [81.56, 7.93],
  Ella: [81.05, 6.87],
  Weligama: [80.43, 5.97],
  Bentota: [80, 6.42],
  Polonnaruwa: [81, 7.94],
  Wadduwa: [79.93, 6.67],
};
function trace(route: string[]) {
  const { west, north, scale, ratio } = geometry.projection;
  const points = route
    .flatMap((x) => x.split(" → "))
    .map(
      (x) =>
        coords[x] || (sites.find((y) => y[0] === x)?.slice(1, 3) as number[]),
    )
    .filter(Boolean)
    .map(([a, b]) => [(a - west) * scale * ratio, (north - b) * scale]);
  return `<svg class="trace" viewBox="150 0 360 580" aria-hidden="true"><path fill="#95bf90" fill-rule="evenodd" d="${geometry.districts.map((x) => x.path).join("")}"/><polyline stroke="#843029" stroke-dasharray="7 4" stroke-width="4" fill="none" points="${points.join(" ")}"/>${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#e9b949" stroke="#2b2623" stroke-width="3"/>`).join("")}</svg>`;
}
export function book(lang: string) {
  const t = (k: string) => translate(lang, k),
    ls = (k: string) => t(k).split(";"),
    s = ls("sections"),
    f = ls("fields"),
    names = ls("packageNames"),
    nav = ls("nav"),
    v = ls("vibes"),
    notes = ls("notes"),
    pol = ls("policies");
  const titles: Record<string, string> = Object.fromEntries(
    keys.map((k, i) => [k, s[i]]),
  );
  Object.assign(titles, {
    photography: t("credits"),
    tours: nav[0],
    destinations: nav[1],
    "travel-guide": nav[2],
    about: nav[3],
    hotels: t("hotels"),
    faq: "FAQ",
    reviews: t("reviews"),
    "travel-fairs": t("fairs"),
    plan: t("dossier"),
    [guideKey]: ls("guide").join(" "),
  });
  towns.forEach((x) => (titles[detail(x)] = x));
  names.forEach((x, i) => (titles[product(i)] = x));
  const a = (key: string, title = titles[key]) =>
    `<a href="${href(key)}">${title}</a>`;
  const group = (items: string[]) => items.map((x) => a(x)).join("");
  const menus = [
    [
      "tours",
      ...slugs.map((_, i) => product(i)),
      ...keys.slice(4, 6),
      keys[2],
      keys[23],
    ],
    [
      "destinations",
      "attractions",
      "hotels",
      "experiences",
      ...["Sigiriya", "Ella", "Galle", "Yala", "Jaffna", "Arugam Bay"].map(
        detail,
      ),
    ],
    ["travel-guide", guideKey, keys[6], ...keys.slice(15, 20), "faq"],
    [
      "about",
      keys[1],
      "operator",
      "reviews",
      "gallery",
      "travel-fairs",
      "feedback",
      "contact",
    ],
  ];
  const navigation = menus
    .map(
      (m, i) =>
        `<details class="dropdown"><summary>${nav[i]}</summary><div>${group(m)}</div></details>`,
    )
    .join("");
  const footer = [...menus, [...keys.slice(7, 14), "plan"]]
    .map((m, i) => `<div><h3>${nav[i] || t("sitemap")}</h3>${group(m)}</div>`)
    .join("");
  const button = (i: number, attr = "", title = t("plan")) =>
    `<button class="btn coral" data-brief="${i}" ${attr}>${title} →</button>`;
  const { img, hotelPhoto, guidePhoto, experience, tourPhoto, credits } =
    photography(ls, t, towns);
  const grid = (html: string) => '<div class="tiles">' + html + "</div>";
  const tile = (body: string) => '<div class="tile">' + body + "</div>";
  const chips = (arr: string[]) => '<div class="tags">' + group(arr) + "</div>";
  const cost = (i: number) =>
    i
      ? f[26]
      : Object.entries(rates)
          .map(([n, p]) => n + " PAX · US$" + p.toLocaleString("en-US"))
          .join("<br>") +
        "<br>" +
        t("per") +
        " · " +
        t("valid");
  const packageCard = (i: number) =>
    `<div class="tile" data-category="${matchTour.map((x, k) => (x === i ? k : "")).join(" ")}" data-length="${routes[i].length}">${tourPhoto(i)}<small>${routes[i].length} ${f[1]} · ${f[2]} ${nights(i)}</small><h3>${a(product(i))}</h3><p>${routes[i].slice(1, 4).join(" · ")}</p><b>${cost(i)}</b><p>${t([0, 2, 3].includes(i) ? "routeNote" : "proposed")}</p>${button(i)}</div>`;
  const search = `<label>${f[32]} <input type="search" data-search></label><output id="results"></output>`;
  const filter = (
    attr: string,
    label: string,
    values: string[],
    ids = values,
  ) =>
    `<label>${label} <select data-filter="${attr}"><option value="">${f[33]}</option>${values.map((x, i) => `<option value="${ids[i]}">${x}</option>`).join("")}</select></label>`;
  const chapter = (i: number) => ls("guideCopy")[i];
  const topic = (i: number) => notes[i] || notes[6];
  const faqs = [
    ...keys.slice(15, 23),
    ...keys.slice(7, 14),
    "private-chauffeur",
    "travel-guide/accessibility",
  ]
    .map(
      (k, i) =>
        `<details class="answer" data-entry><summary>${titles[k]}</summary><p>${i < 8 ? topic(i) : i < 15 ? pol[i - 8] : topic(i === 15 ? 1 : 8)}</p>${a(k)}</details>`,
    )
    .join("");
  const idx = keys.indexOf(pageKey),
    dest = towns.findIndex((x) => detail(x) === pageKey);
  const plan = (i: number) => {
    const route = routes[i],
      arch = [0, 2, 3].includes(i);
    const days = route
      .map((x, d) => {
        const loc = towns.findIndex((y) => x.endsWith(y));
        const stay = i === 0 ? [0, 1, 1, 2, 2, 3, 4, 5, 6, 6, 7][d] : undefined;
        return `<details class="answer" ${d === 0 ? "open" : ""}><summary>${t("day")} ${d + 1} · ${x.replaceAll("Airport", t("airport"))}</summary><p>${loc >= 0 ? a(detail(towns[loc])) + " · " + (ls("activities")[loc] || ls("townNotes")[loc - 12]) : a("airport-transfers")}${i === 0 && drives[d] ? " · ≈ " + drives[d] : ""}</p>${stay !== undefined ? a("hotels", hotels[stay]) : ""}${i === 3 && d === 2 ? " " + t("balloon") + " · " + f[27] : ""}</details>`;
      })
      .join("");
    return (
      `<div class="spread"><div><h2>${route.length} ${f[1]} · ${f[2]} ${nights(i)}</h2><p>${t(arch ? "routeNote" : "proposed")}</p>${days}</div><aside class="tile">${tourPhoto(i)}${trace(route)}<b>${cost(i)}</b>${button(i)}<p>${t("estimate")}</p></aside></div>` +
      grid(
        tile(
          "<h3>" +
            f[28] +
            "</h3>" +
            (i
              ? f[27]
              : ls("includes").join(" · ") + "<p>" + notes[1] + "</p>"),
        ) +
          tile("<h3>" + f[29] + "</h3>" + (i ? f[27] : t("excluded"))) +
          tile("<h3>" + f[27] + "</h3>" + t("termsFlag")),
      ) +
      chips([
        "hotels",
        "faq",
        keys[7],
        keys[9],
        guideKey,
        product((i + 1) % 6),
      ]) +
      '<details class="answer"><summary>FAQ · ' +
      s[9] +
      "</summary>" +
      pol[2] +
      "</details>"
    );
  };

  const duration = [3, 5, 7, 8, 10, 12, 14];
  const inspiration = duration
    .map((n, i) => {
      const j = [3, 3, 2, 2, 0, 0, 0][i],
        exact = routes[j].length === n;
      const path = exact
        ? routes[j]
        : [
            ["Colombo", "Kandy", "Sigiriya", "Dambulla"],
            [],
            [
              "Colombo",
              "Sigiriya",
              "Kandy",
              "Nuwara Eliya",
              "Ella",
              "Yala",
              "Galle",
            ],
            [],
            [
              "Colombo",
              "Sigiriya",
              "Kandy",
              "Ella",
              "Yala",
              "Mirissa",
              "Galle",
            ],
            [],
            ["Jaffna", "Nilaveli", "Sigiriya", "Kandy", "Ella", "Weligama"],
          ][i];
      return `<details class="answer"><summary>${n} · ${f[1]}</summary>${trace(path)}<p>${path.join(" · ")}</p><p>${t("proposed")} · ${f[2]} ${n === 12 ? "?" : n - 1} · ${ls("pace")[n < 8 ? 2 : 1]} · ${f[30]} ${n === 12 ? drives.filter(Boolean).join(" / ") : f[27]}</p>${a(product(j))} ${button(exact ? j : 6, 'data-days="' + n + '" data-route="' + path.join(",") + '"')}</details>`;
    })
    .join("");
  function content() {
    if (chosen >= 0) return plan(chosen);
    if (dest >= 0) {
      const k =
          dest < 12 ? dest : [3, 10, 9, 9, 3, 3, 1, 7, 11, 0, 2, 11][dest - 12],
        site = sites[k],
        months = [site[9], site[10]].map((n) =>
          new Date(2027, n - 1).toLocaleString(lang, { month: "long" }),
        );
      return `<div class="spread"><div>${img(dest)}<p>${dest < 12 ? ls("activities")[k] + " " + ls("extras")[k] : ls("townNotes")[dest - 12]}</p>${button(related[dest], 'data-place="' + towns[dest] + '"')}</div><aside class="tile">${trace([towns[dest], towns[neighbours[dest]]])}${a(detail(towns[neighbours[dest]]))}<p>${site[0]} · ${months.join(" – ")} · 1–2 ${f[2]} · ${f[27]}</p>${chips([guideKey, "hotels", product(related[dest])])}</aside></div>`;
    }
    switch (pageKey) {
      case "photography":
        return credits();
      case "tours":
        return (
          '<div class="tags">' +
          search +
          filter(
            "category",
            ls("steps")[2],
            v,
            v.map((_, i) => String(i)),
          ) +
          filter("length", f[1], ["5", "7", "8", "12"]) +
          "</div>" +
          grid(names.map((_, i) => packageCard(i)).join(""))
        );
      case "experiences":
        return grid(
          v
            .map((x, i) =>
              tile(
                experience(i) +
                  "<h3>" +
                  x +
                  "</h3><p>" +
                  ls("ideas")[i] +
                  "</p>" +
                  a(product(matchTour[i])),
              ),
            )
            .join(""),
        );
      case "destinations":
      case "attractions":
        return (
          search +
          grid(
            towns
              .map((x, i) =>
                tile(
                  img(i) +
                    "<h3>" +
                    a(detail(x)) +
                    "</h3><p>" +
                    (ls("activities")[i] ||
                      ls("townNotes")[i - 12] ||
                      towns[neighbours[i]] + " ↔ " + x) +
                    "</p>",
                ),
              )
              .join(""),
          )
        );
      case "hotels":
        return (
          "<p>" +
          t("routeNote") +
          "</p>" +
          search +
          filter("stars", t("hotels"), ["★★★★", "★★★★★", "Boutique"]) +
          grid(
            hotels
              .map(
                (x, i) =>
                  `<div class="tile" data-stars="${x.split(" ").pop()}">${hotelPhoto(i)}<h3>${x}</h3>${a(detail(x.split(" · ")[0]))}<p>${f[27]} · ${f[12]}, ${f[14]}, ${f[25]}</p>${button(i < 8 ? 0 : 6, 'data-hotel="' + i + '" data-place="' + x.split(" · ")[0] + '"')}</div>`,
              )
              .join(""),
          ) +
          '<a href="https://sites.google.com/view/tripsrilanka/home">' +
          t("archive") +
          " · Google Sites ↗</a>"
        );
      case "travel-guide":
        return (
          chips([guideKey, keys[6], "faq"]) +
          grid(
            [...keys.slice(15, 23), ...keys.slice(28)]
              .map((k, i) =>
                tile(
                  guidePhoto(i) +
                    "<h3>" +
                    a(k) +
                    "</h3><p>" +
                    topic([0, 0, 1, 2, 3, 4, 5, 6, 6, 3, 5, 8][i]) +
                    "</p>",
                ),
              )
              .join(""),
          )
        );
      case "travel-guide/budget":
        return (
          "<p>" +
          chapter(1) +
          "</p><p>" +
          t("estimate") +
          "</p>" +
          button(6, "", t("dossier")) +
          chips(["tours", "hotels", "payment-policy"])
        );
      case "travel-guide/itineraries":
        return inspiration + button(6, "", f[31]);
      case "our-team":
        return (
          "<p>" +
          t("archive") +
          " · " +
          f[27] +
          "</p>" +
          grid(
            [
              "Susan Eardly",
              "Dinesh Pathirana",
              "Maria Lax",
              "Delisha Munasinghe",
              "Himaya",
              "Pavani Katulanda",
              "Tharushi",
            ]
              .map((x, i) => tile("<h3>" + x + "</h3>" + a("contact")))
              .join(""),
          )
        );
      case "faq":
        return search + faqs + chips(["contact", "tours"]);
      case "about":
        return (
          "<p>" +
          t("history") +
          "</p>" +
          chips(["our-team", "operator", "contact"])
        );
      case "operator":
      case "contact":
        return (
          '<h3>Serene Vacations Lanka (Pvt) Ltd.</h3><p>Marine City Business Complex, No. 46, 1/8, First Floor, Station Road, Dehiwala, Sri Lanka</p><div class="tags"><a href="tel:+94773507005">+94 77 350 7005</a><a href="https://wa.me/94773507005">WhatsApp</a><a href="mailto:serenev@sltnet.lk?subject=Trip%20Sri%20Lanka%20Feedback">' +
          f[34] +
          " · serenev@sltnet.lk</a></div>" +
          button(6) +
          chips(["reviews", "photo-consent", "privacy-policy"])
        );
      case "feedback":
        return (
          '<form id="feedback"><label>' +
          f[34] +
          '<textarea required maxlength="1500"></textarea></label><p>' +
          pol[1] +
          '</p><button class="btn coral">Email</button></form>' +
          chips(["photo-consent", "privacy-policy", "contact"])
        );
      case "reviews":
        return chips(["feedback", "gallery"]);
      case "gallery":
        return chips(["reviews", "tours", "photo-consent"]);
      case "travel-fairs":
        return "<p>Serene Vacations Lanka · Singapore 2026</p>";
      case guideKey:
        return "";
      case "private-chauffeur":
      case "airport-transfers":
        return (
          "<p>" +
          chapter(3) +
          "</p>" +
          grid(
            [3, 4]
              .map((i) =>
                tile(
                  vehicleArt(i === 3) +
                    "<h3>" +
                    ls("logistics")[i] +
                    "</h3><p>" +
                    ls("logistics")[5] +
                    " / " +
                    ls("logistics")[6] +
                    " / " +
                    f[35] +
                    " · " +
                    f[27] +
                    "</p>" +
                    button(idx + 3, "data-car=" + i),
                ),
              )
              .join(""),
          ) +
          "<p>" +
          notes[1] +
          "</p><p>" +
          f[27] +
          " · " +
          f[35] +
          " / " +
          f[30] +
          " / " +
          f[37] +
          "</p>" +
          button(idx + 3) +
          chips(["contact", "faq", "tours"])
        );
      case "world-tours":
        return (
          "<h3>Maldives · Vietnam</h3><p>" +
          t("proposed") +
          "</p>" +
          button(9) +
          ' <a href="https://serenevacation.com/global-escapes">Serene Vacations Lanka ↗</a>'
        );
      case "plan":
        return (
          "<p>" +
          t("estimate") +
          "</p>" +
          button(6) +
          chips(["tours", "hotels", guideKey])
        );
      default:
        if (idx >= 7 && idx <= 13) {
          const external = [
            "payment-policy",
            "privacy-policy",
            "payment-policy",
            "terms-conditions",
          ][idx - 7];
          return (
            "<h3>" +
            f[27] +
            "</h3><p>" +
            pol[idx - 7] +
            "</p>" +
            (external
              ? '<a href="https://serenevacation.com/' +
                external +
                '">Serene Vacations Lanka · ' +
                f[27] +
                " ↗</a>"
              : "") +
            chips([
              "contact",
              ...keys.slice(7, 14).filter((x) => x !== pageKey),
            ])
          );
        }
        if (idx === 23)
          return (
            "<p>" +
            notes[7] +
            "</p>" +
            grid(packageCard(0)) +
            chips(["contact", "tours"])
          );
        if (idx >= 16)
          return grid(
            tile(
              guidePhoto(idx >= 28 ? idx - 20 : idx - 15) +
                "<h3>" +
                titles[pageKey] +
                "</h3><p>" +
                chapter(idx > 22 ? [8, 5, 9, 10][idx - 28] : idx - 14) +
                "</p>" +
                button(6),
            ) +
              tile(
                "<h3>" +
                  nav[2] +
                  "</h3><p>" +
                  topic(idx > 22 ? [6, 3, 5, 8][idx - 28] : idx - 16) +
                  "</p>" +
                  chips(["faq", guideKey, keys[6]]),
              ),
          );
        return (
          "<p>" +
          (idx === 15
            ? t("estimate")
            : topic(
                idx === 31 ? 8 : idx === 29 ? 3 : idx === 30 ? 5 : idx - 16,
              )) +
          "</p><p>" +
          ls("ideas")[
            idx === 30
              ? 4
              : idx === 19 || idx === 29
                ? 1
                : idx === 20
                  ? 2
                  : idx === 21
                    ? 5
                    : 3
          ] +
          "</p>" +
          button(6) +
          chips(["faq", "tours", guideKey, keys[6]])
        );
    }
  }
  const title = titles[pageKey] || "404";
  return {
    titles,
    navigation,
    footer,
    a,
    button,
    title,
    html: () =>
      `<div class="wrap journal"><div class="crumb">${a("")} / ${title}</div><h1>${title}</h1>${content()}</div>`,
  };
}
document.addEventListener("input", (ev) => {
  if (!(ev.target as HTMLElement).matches("[data-search],[data-filter]"))
    return;
  const q = document
    .querySelector<HTMLInputElement>("[data-search]")!
    .value.toLowerCase();
  let total = 0;
  document
    .querySelectorAll<HTMLElement>(".journal .tile,.journal [data-entry]")
    .forEach((el) => {
      el.hidden =
        !el.textContent!.toLowerCase().includes(q) ||
        Array.from(
          document.querySelectorAll<HTMLSelectElement>("[data-filter]"),
        ).some(
          (x) =>
            x.value &&
            !el.dataset[x.dataset.filter!]?.split(" ").includes(x.value),
        );
      if (!el.hidden) total++;
    });
  document.querySelector("#results")!.textContent = " · " + total;
});

document.addEventListener("submit", (e) => {
  const form = e.target as HTMLFormElement;
  if (form.id === "feedback") {
    e.preventDefault();
    location.href =
      "mailto:serenev@sltnet.lk?subject=Trip%20Sri%20Lanka%20Feedback&body=" +
      encodeURIComponent(form.querySelector("textarea")!.value);
  }
});
