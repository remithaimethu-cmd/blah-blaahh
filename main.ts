import { book, guideKey } from "./journal";
import {
  chosen,
  pageKey,
  href,
  hotels,
  product,
  detail,
  matchTour,
  rates,
} from "./products";
import { brief } from "./dossier";
import "./journal.css";
import { media } from "./media";
import "@fontsource/fraunces/latin-800.css";
import "@fontsource/fraunces/latin-700-italic.css";
import "@fontsource/caveat/latin-700.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fortawesome/fontawesome-free/css/fontawesome.css";
import "@fortawesome/fontawesome-free/css/solid.css";
import "@fortawesome/fontawesome-free/css/brands.css";
import "./style.css";
import { explore, album, stops, current } from "./journeys";
const brand = `<a href="${href("")}" class="brand"><img src="${media("brand.png")}" alt="Trip Sri Lanka"></a>`;
let spot = -1;

const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
const icon = (s: string) =>
  `<i aria-hidden="true" class="fa-${s == "whatsapp" ? "brands" : "solid"} fa-${s}"></i>`;
const art = (s: string) => `<img src="${media(s + ".png")}" alt="">`;
const button = (label: string, action: string, cls = "") =>
  `<button class="${cls}" data-act="${action}">${label}</button>`;
const wa = "https://wa.me/94773507005",
  mail = "serenev@sltnet.lk",
  phone = "+94 77 350 7005";
const motifs = [
  "surf",
  "leopard",
  "monkey",
  "rock",
  "flower",
  "lotus",
  "train",
];
const colors = [
  "#3FA7B5",
  "#E9B949",
  "#6BA368",
  "#DF6B57",
  "#D98A9C",
  "#6BA368",
  "#3FA7B5",
];
const fairs = [
  "CITM China",
  "Malaysia",
  "BTL Portugal",
  "SIFT Korea",
  "Japan",
  "NYT Travel Show (USA)",
  "Montreal (Canada)",
  "Riyadh (Saudi Arabia)",
  "She Trades (Germany)",
  "Belgium",
  "ITB Asia (Singapore)",
];
const options = (arr: string[], index: number) =>
  arr
    .map(
      (a, i) =>
        `<option value="${i}" ${index === i ? "selected" : ""}>${a}</option>`,
    )
    .join("");
const choices = (arr: string[], index: number, key: string) =>
  arr
    .map((a, i) =>
      button(a, key + " " + i, i === index ? "selected" : "").replace(
        "<button",
        `<button aria-pressed="${index === i}"`,
      ),
    )
    .join("");
const row = (title: string, id: string) =>
  `<h4>${title}</h4><div class="choices" id="${id}"></div>`;
const dialog = document.querySelector("dialog")!;
const stamps = [
  "tuk",
  "train",
  "elephant",
  "rock",
  "whale",
  "light",
  "tea",
  "lotus",
  "peacock",
  "bird",
  "sun",
  "palm",
  "boat",
];
import { translate, languages, labels } from "./locale";
import { atlas, sites, suggested, inSeason } from "./map";
import { mountReviews } from "./reviews";
function read(k: string) {
  try {
    return localStorage.getItem("trip-" + k) || "";
  } catch {
    return "";
  }
}
function save(k: string, v: string) {
  try {
    localStorage.setItem("trip-" + k, v);
  } catch {}
}
let lang = read("language");
if (!languages.includes(lang)) lang = "en";
const systemTheme = matchMedia("(prefers-color-scheme:dark)");
let dark = read("theme") ? read("theme") === "dark" : systemTheme.matches;
systemTheme.addEventListener("change", () => {
  if (!read("theme")) {
    dark = systemTheme.matches;
    theme();
  }
});
const t = (key: string) => translate(lang, key);
const list = (key: string) => t(key).split(";");
const label = (s: string) => list("stickers")[stamps.indexOf(s)];
const sticker = (s: string) =>
  button(art(s), "art " + s, "sticker " + s).replace(
    "<button",
    `<button aria-label="${label(s)}"`,
  );
const sizes = Object.keys(rates).map(Number),
  prices = sizes.map((n) => rates[n].toLocaleString("en-US"));
let slide = 0,
  vibe = 0,
  type = -1,
  month = -1,
  size = 1,
  period = new Date().getMonth(),
  pin = suggested(period),
  view = 0;
let picks = ["tuk", "elephant"],
  hotel = -1,
  visit = -1;

let months: string[] = [],
  vibes: string[] = [],
  types: string[] = [],
  places: string[] = [];
const ids = ["tours", "destinations", "guide", "about"];
const nav = () => book(lang).navigation;
const root = !pageKey;
for (const x of read("stops").split(",").filter(Boolean))
  if (sites[+x]) stops.add(+x);

const whats = `<a class="btn green" aria-label="WhatsApp" href="${wa}">${icon("whatsapp")}<span>WhatsApp</span></a>`;
const plan = () =>
  button(t("plan") + " " + icon("arrow-right"), "plan", "btn coral");
function theme() {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $('meta[name="theme-color"]').setAttribute(
    "content",
    dark ? "#1c2424" : "#1d6675",
  );
  const el = $("#theme");
  el.innerHTML = icon(dark ? "sun" : "moon");
  el.setAttribute("aria-pressed", String(dark));
}
function render() {
  document.documentElement.lang = lang;
  document.title = "Trip Sri Lanka | " + t("tag");
  months = Array.from({ length: 12 }, (_, i) =>
    new Date(2027, i, 1)
      .toLocaleString(lang, { month: "short" })
      .replace(".", ""),
  );
  vibes = list("vibes");
  types = list("types");
  places = list("places");
  const steps = list("steps"),
    links = list("links");
  $('meta[name="description"]').setAttribute("content", t("intro"));
  const social = (href: string, text: string) =>
    `<a href="${href}" target="_blank" class="social" aria-label="${text}" rel="noopener noreferrer"><i aria-hidden="true" class="fa-brands fa-${text.toLowerCase()}"></i></a>`;
  const journal = book(lang);
  if (pageKey) document.title = journal.title + " | Trip Sri Lanka";
  Object.assign(window, { pages: Object.keys(journal.titles) });

  $("main").innerHTML = `
<header><div class="wrap">${brand}<nav>${nav()}</nav>
<div class="tools"><button class="btn coral" data-act="plan" aria-label="${t("plan")}"><span>${t("plan")}</span>${icon("arrow-right")}${icon("map-location-dot")}</button>${whats}
<label class="language">${lang.toUpperCase()}<select id="language" aria-label="${t("language")}">${languages.map((l, i) => `<option value="${l}" ${l === lang ? "selected" : ""}>${labels[i]} (${l.toUpperCase()})</option>`).join("")}</select></label>
<button id="theme" aria-label="${t("dark")}" data-act="theme"></button>
<button aria-label="${t("menu")}" aria-haspopup="dialog" class="mobile" data-act="menu">${icon("bars")}</button></div></div></header>
<section class="wrap hero"><div class="intro"><div class="eyebrow">${t("tag")}</div>
<h1>Sri Lanka,<br><em>${t("headline")}<svg viewBox="0 0 400 32"><path fill="#E9B949" d="M1 24Q147 -15 399 13 Q342 12 311 15 Q369 14 395 22 Q182 7 6 31Z"/></svg></em>${sticker("sun")}</h1>
<p>${t("intro")}</p>
<div class="actions">${plan()}<a class="btn" href="${href("tours")}">${t("explore")}</a></div>
<div class="trust">${list("trust")
    .map((a, i) => `<span>${a}</span>`)
    .join("")}</div></div>
<div class="album"><img class="flagship" src="${media("flagship.png")}" alt="Trip Sri Lanka">
<svg class="trail" viewBox="0 0 600 500"><path d="M5 155C180 95 30 0 35 90S360 0 542 108S480 320 591 378" stroke="#2B2623" stroke-width="2" stroke-dasharray="7 7" fill="none"/></svg>
<div class="back"></div><button class="photo" data-act="next" aria-label="${list("photos")[1]}"></button>
${["bird", "palm", "elephant", "tuk"].map(sticker).join("")}
<div class="controls">${button(icon("arrow-left"), "prev").replace("<button", `<button aria-label="${list("photos")[0]}"`)}<div id="dots"></div>${button(icon("arrow-right"), "next").replace("<button", `<button aria-label="${list("photos")[1]}"`)}</div></div>
</section>
<div class="wave"></div>

<section id="destinations" class="wrap center"><h2>${list("vibeTitle")[0]} <em>${list("vibeTitle")[1]}</em></h2><div id="vibes"></div><div id="idea"></div></section>
<section id="tours" class="wrap split"><div><small>01 — 04 &nbsp; / &nbsp; ${t("builder")}</small><h2>${t("plan")}</h2>
${row("1. " + steps[0], "types")}
<h4>2. ${steps[1]}</h4><select aria-label="${steps[1]}" id="month"></select>
<h4>3. ${steps[2]}</h4><select aria-label="${steps[2]}" id="interest"></select>
${row("4. " + steps[3], "sizes")}${button(t("reset"), "reset", "link")}</div>
<article class="ticket"><div class="banner"><img loading="lazy" class="scene" src="${photoUrl(1)}" alt="${places[1]}">${sticker("peacock")}</div><div class="pad"><small>${t("private")}</small><h3>Best of Sri Lanka</h3><div id="quote" aria-live="polite"></div>
<p>${list("includes").join("<br>")}</p>${t("valid")}<p>${t("termsFlag")}</p>${journal.a(product(0))}<div class="actions">${plan()}</div></div></article></section>
<section class="wrap center" id="guide"><small>${list("nav")[2]}</small><h2>${list("guide")[0]} <em>${list("guide")[1]}</em></h2><p>${t("guideHint")}</p>
<div class="choices" id="months"></div>
<div id="modes" class="choices"></div><div id="insights"></div></section>
<section id="about" class="wrap"><figure><img loading="lazy" class="scene" src="${photoUrl(3)}" alt="${places[3]}"><figcaption>${places[3]}</figcaption></figure><div><small>${list("nav")[3]}</small><h2>${t("about")}</h2><p>${t("bio")}</p>${plan()}</div></section>

<section class="wrap center books" id="travelers"><small>${list("albumTitle")[0]}</small><h2>${list("albumTitle")[1]}</h2><div id="travelBook"></div></section>
<section class="wrap center" id="reviews"><h2>${t("reviews")}</h2><div id="stories"></div></section>
<section class="wrap" id="fairs"><div><small>${list("albumTitle")[5]}</small><h2>${t("fairs")}</h2><p>${fairs.join(" · ")}</p></div><div id="tradeBook"></div></section>
<footer><div class="wrap footerGrid">
<div id="contact">${brand}<b>Trip Sri Lanka</b><address>Marine City Business Complex,<br>No. 46, 1/8, First Floor, Station Road,<br>Dehiwala, Sri Lanka</address><a href="tel:+94773507005">${phone}</a><a href="mailto:${mail}">${mail}</a>${whats}</div>
${journal.footer}

<div><h3>${links[7]}</h3><div class="socials">${social("https://facebook.com/serenevacations", "Facebook")}${social("https://www.linkedin.com/company/svacationslanka/", "LinkedIn")}${social("https://www.google.com/search?q=Trip+Sri+Lanka+Dehiwala", "Google")}${social("https://www.instagram.com/tripsrilanka/?hl=en", "Instagram")}</div><h4>${links[8]}</h4><a class="mailRequest" href="mailto:${mail}?subject=${encodeURIComponent(links[12])}&body=${encodeURIComponent(links[8] + " — Trip Sri Lanka")}">${links[12]}</a></div></div>
<div class="copyright wrap"><a href="${href("photography")}">${t("credits")}</a> © ${new Date().getFullYear()} Trip Sri Lanka</div></footer>
<button class="help" aria-label="${t("concierge")}" data-act="help">${icon("comments")}</button>`;
  if (pageKey) {
    const keep: Record<string, string> = {
      about: "about",
      reviews: "reviews",
      gallery: "travelers",
      "travel-fairs": "fairs",
      [guideKey]: "guide",
      destinations: "destinations",
    };
    document.querySelectorAll("main>section,main>.wave").forEach((e) => {
      if (!keep[pageKey] || e.id !== keep[pageKey]) e.remove();
    });
    $("header").insertAdjacentHTML("afterend", journal.html());
  }
  theme();
  if (pageKey) {
    const desc =
      journal.title + " | " + ($(".journal p")?.textContent || t("intro"));
    $('meta[name="description"]').setAttribute("content", desc.slice(0, 170));
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", desc.slice(0, 170));
  }
  if (root) photos();
  build();
  if ($("#guide")) guide();
  if ($("#stories")) mountReviews(lang, openPanel);
  if ($("#travelBook")) album(lang, 0, art, openPanel);
  if ($("#tradeBook")) {
    album(lang, 1, art, openPanel);
    $("#fairs p").insertAdjacentHTML(
      "afterend",
      `<label>${t("fairs")}<select id="fairIndex">${options(fairs, 10)}</select></label><p id="fairNote" aria-live="polite"></p>`,
    );
    const select = $("#fairIndex") as HTMLSelectElement;
    const note = () => {
      $("#fairNote").textContent =
        select.value === "10"
          ? "Serene Vacations Lanka · Singapore 2026"
          : select.selectedOptions[0].text + " · " + list("logistics")[7];
      $("#tradeBook").hidden = select.value !== "10";
    };
    select.onchange = note;
    note();
  }
  observe();
  if (!$("#vibes")) return;

  let start = 0;
  $("#vibes").ontouchstart = (e) => (start = e.touches[0].clientX);
  $("#vibes").ontouchend = (e) => {
    const d = start - e.changedTouches[0].clientX;
    if (Math.abs(d) > 45) {
      vibe = (vibe + Math.sign(d) + 7) % 7;
      build();
    }
  };
}
function photoUrl(n: number) {
  return media(n + ".jpg");
}
function photos() {
  const sets = [
    ["bird", "palm", "elephant", "tuk"],
    ["lotus", "peacock", "train", "tea"],
    ["rock", "light", "whale", "tuk"],
  ];
  document
    .querySelectorAll<HTMLButtonElement>(".album>.sticker")
    .forEach((el, i) => {
      const name = sets[slide][i];
      el.innerHTML = art(name);
      el.dataset.act = "art " + name;
      el.setAttribute("aria-label", label(name));
      el.dataset.motif = name;
    });
  $(".photo").innerHTML =
    `<img src="${photoUrl(slide)}" alt="${places[slide]}"><span>${icon("location-dot")} ${places[slide]}</span>`;
  $(".back").style.backgroundImage = `url('${photoUrl((slide + 1) % 3)}')`;
  $("#dots").innerHTML = places
    .slice(0, 3)
    .map((p, i) =>
      button("", "slide " + i, i === slide ? "on" : "").replace(
        "<button",
        `<button aria-label="${p}"`,
      ),
    )
    .join("");
}
function build() {
  save("stops", [...stops].join(","));
  if (!$("#vibes")) return;
  $("#vibes").innerHTML = vibes
    .map((v, i) =>
      button(
        art(motifs[i]) + v,
        "vibe " + i,
        i === vibe ? "active" : "",
      ).replace(
        "<button",
        `<button style="--color:${colors[i]}" aria-pressed="${i === vibe}"`,
      ),
    )
    .join("");
  spot = current(vibe, spot);
  $("#idea").innerHTML = explore(lang, vibe, spot, months, art);
  const j = book(lang);
  $("#idea").insertAdjacentHTML(
    "beforeend",
    '<div class="tags">' +
      j.a(detail(sites[spot][0])) +
      j.a(product(matchTour[vibe])) +
      j.button(matchTour[vibe], 'data-place="' + sites[spot][0] + '"') +
      "</div>",
  );
  const frame = $("#idea .window");
  let swipe = 0;
  frame.ontouchstart = (e) => (swipe = e.touches[0].clientX);
  frame.ontouchend = (e) => {
    const d = swipe - e.changedTouches[0].clientX;
    if (Math.abs(d) > 45) {
      const tabs = Array.from(
        document.querySelectorAll<HTMLButtonElement>(".destTabs button"),
      );
      tabs[
        (tabs.findIndex((x) => x.matches("[aria-pressed=true]")) +
          Math.sign(d) +
          tabs.length) %
          tabs.length
      ].click();
    }
  };
  if (!root) return;
  $("#types").innerHTML = choices(types, type, "type");
  $("#month").innerHTML =
    '<option value="-1">' + t("flex") + "</option>" + options(months, month);
  $("#interest").innerHTML = options(vibes, vibe);
  $("#sizes").innerHTML = choices(
    sizes.map((n) => n + " PAX"),
    size,
    "size",
  );
  $("#quote").innerHTML =
    [
      types[type],
      months[month],
      vibes[vibe],
      ...[...stops].map((i) => sites[i][0]),
    ]
      .filter(Boolean)
      .join(" · ") +
    prices
      .map((p, i) =>
        size === -1 || size === i
          ? `<div><b>US$${p}</b> ${t("per")} · ${sizes[i]} PAX</div>`
          : "",
      )
      .join("");
}

function guide() {
  if (!$("#guide")) return;
  $("#months").innerHTML = choices(months, period, "period");
  $("#modes").innerHTML = choices(list("modes"), view, "mode");
  if (!$("#insights")) return;
  $("#insights").innerHTML = atlas(lang, months, period, pin, view, art);
  const j = book(lang);
  $("#insights").insertAdjacentHTML(
    "beforeend",
    '<div class="tags">' +
      j.a(detail(sites[pin][0])) +
      j.a(product(matchTour[sites[pin][4]])) +
      j.a("hotels") +
      "</div><p>" +
      t("climateNote") +
      " · WMO / JICA / DWD · 1961–1990</p>",
  );
}
function openPanel(content: string, drawer = false) {
  dialog.className = drawer ? "drawer" : "";
  dialog.innerHTML =
    `<button class="close" aria-label="${t("close")}" data-act="close">${icon("xmark")}</button>` +
    content;
  dialog.setAttribute(
    "aria-label",
    dialog.querySelector("h3")?.textContent || "Trip Sri Lanka",
  );
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function dossier(
  i = chosen >= 0
    ? chosen
    : pageKey === "private-chauffeur"
      ? 7
      : pageKey === "airport-transfers"
        ? 8
        : 0,
  b?: HTMLButtonElement,
) {
  brief(
    lang,
    openPanel,
    i,
    vibe,
    sizes[size],
    months[month],
    b?.dataset.hotel ? hotels[+b.dataset.hotel] : list("stays")[hotel],
    [...picks],
    stamps,
    types[type],
    b?.dataset.place,
    b?.dataset.days,
    b?.dataset.route,
    b?.dataset.car,
  );
}

function clock() {
  const el = document.querySelector("time");
  if (el) {
    const now = new Date(),
      zone = { timeZone: "Asia/Colombo" };
    const hour = Number(
      now.toLocaleString("en-GB", {
        ...zone,
        hour: "2-digit",
        hourCycle: "h23",
      }),
    );
    el.textContent =
      now.toLocaleTimeString(lang, {
        ...zone,
        hour: "numeric",
        minute: "2-digit",
      }) +
      " · " +
      list("time")[hour >= 6 && hour < 18 ? 0 : 1] +
      " · Sri Lanka";
  }
}
setInterval(clock, 15000);
document.addEventListener("click", async (e) => {
  const el = e.target as HTMLElement;
  if (el === dialog || el.closest('dialog a[href^="#"]')) dialog.close();
  const area = el.getAttribute("data-area"),
    point = el.getAttribute("data-point");
  if (area !== null || point !== null) {
    pin = point !== null ? Number(point) : suggested(period, Number(area));
    guide();
    return;
  }
  const b = el.closest("button");
  if (b?.dataset.brief) {
    dossier(+b.dataset.brief, b);
    return;
  }
  if (!b?.dataset.act) return;

  const [act, key] = b.dataset.act!.split(" "),
    n = +key;
  switch (act) {
    case "next":
    case "prev":
    case "slide":
      slide = act === "slide" ? n : (slide + (act === "next" ? 1 : 2)) % 3;
      photos();
      break;
    case "spot":
      spot = n;
      build();
      break;
    case "stop":
      if (stops.has(n)) {
        stops.delete(n);
        if (visit === n) visit = -1;
      } else stops.add(n);
      build();
      break;
    case "carry":
      stops.add(n);
      build();
      if (root) {
        location.hash = "tours";
        $("#tours").scrollIntoView();
      } else dossier(matchTour[vibe]);

      break;
    case "season":
      pin = n;
      view = 0;
      if (!root) {
        location.href = href(guideKey) + "#" + n;
        return;
      }
      guide();
      location.hash = "guide";
      $("#guide").scrollIntoView();

      break;
    case "vibe":
      spot = -1;
      vibe = n;
      build();
      break;
    case "type":
      type = n;
      size = [0, 1, 2, 2][n];
      build();
      break;
    case "size":
      size = n;
      if (
        (type === 0 && n !== 0) ||
        (type === 1 && n !== 1) ||
        (type > 1 && !n)
      )
        type = -1;
      build();
      break;
    case "reset":
      type = month = size = -1;
      vibe = 0;

      stops.clear();
      spot = -1;
      hotel = visit = -1;
      picks = ["tuk", "elephant"];
      build();
      break;

    case "period":
      period = n;
      guide();
      break;
    case "mode":
      view = n;
      guide();
      break;
    case "pin":
    case "region": {
      const keyButton = !!b.closest(".zoneKeys");
      pin = act === "pin" ? n : suggested(period, n);
      guide();
      const group =
        act === "pin" ? "#pins" : keyButton ? ".zoneKeys" : ".compare";
      $(group + ' [aria-pressed="true"]').focus({ preventScroll: true });
      break;
    }
    case "add": {
      visit = pin;
      stops.add(pin);
      const [, , , stamp, interest] = sites[visit];
      const mark = stamp === "surf" ? "boat" : stamp;
      picks = [mark, ...picks.filter((s) => s !== mark).slice(0, 2)];
      vibe = interest;

      month = period;
      build();
      dossier(matchTour[vibe]);
      break;
    }
    case "theme":
      dark = !dark;
      save("theme", dark ? "dark" : "light");
      theme();
      break;
    case "menu":
      openPanel(
        brand +
          "<nav>" +
          nav() +
          button(t("hotels"), "hotels") +
          "</nav>" +
          plan() +
          whats,
        true,
      );
      break;
    case "close":
      dialog.close();
      break;
    case "hotels":
      openPanel(
        art("house") +
          `<h3>${t("hotels")}</h3><p>${t("stayHint")}</p>` +
          list("stays")
            .map((s, i) => button(s, "hotel " + i, "btn"))
            .join(" "),
      );
      break;
    case "hotel":
      hotel = n;
      dossier();
      break;
    case "help":
      openPanel(
        art("tea") +
          `<h3>${t("concierge")}</h3><time></time><p>${t("ask")}</p>${whats}<p><a href="tel:+94773507005">${phone}</a><br><a href="mailto:${mail}">${mail}</a></p>${plan()}`,
        true,
      );
      clock();
      break;
    case "art":
      if (!picks.includes(key)) picks = [key, ...picks.slice(0, 2)];
      dossier();
      break;
    case "plan":
      dossier();
      break;
  }
  if (!b.isConnected && act !== "pin" && act !== "region")
    (dialog.open ? dialog : document)
      .querySelector<HTMLButtonElement>(`button[data-act="${b.dataset.act}"]`)
      ?.focus({ preventScroll: true });
});
document.addEventListener("change", (e) => {
  const { id, value } = e.target as HTMLInputElement;
  if (id === "language") {
    lang = value;
    save("language", lang);
    render();
    $("#language").focus({ preventScroll: true });
    return;
  }
  if (id === "month") month = +value;
  else if (id === "interest") vibe = +value;
  else return;
  build();
});

const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      if (isIntersecting) target.classList.add("shown");
  },
  { threshold: 0.06 },
);
function observe() {
  observer.disconnect();
  document
    .querySelectorAll("section:not(.hero),.scene")
    .forEach((node) => observer.observe(node));
  if (root) updateNav();
}
function updateNav() {
  const current = ids.find((id) => {
    const bounds = $("#" + id).getBoundingClientRect();
    return bounds.top <= 145 && bounds.bottom > 145;
  });
  document
    .querySelectorAll<HTMLAnchorElement>("header nav a")
    .forEach((link) => {
      if (current && link.hash === "#" + current)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
}
if (root) window.addEventListener("scroll", updateNav, { passive: true });
if (pageKey === guideKey && location.hash && sites[+location.hash.slice(1)])
  pin = +location.hash.slice(1);
document.addEventListener(
  "toggle",
  (e) => {
    const el = e.target as HTMLDetailsElement;
    if (el.open && el.matches(".dropdown"))
      document
        .querySelectorAll<HTMLDetailsElement>(".dropdown")
        .forEach((x) => {
          if (el !== x) x.open = false;
        });
  },
  true,
);
const collapse = () =>
  document
    .querySelectorAll<HTMLDetailsElement>(".dropdown[open]")
    .forEach((x) => (x.open = false));
document.addEventListener("click", (e) => {
  if (!(e.target as HTMLElement).closest(".dropdown")) collapse();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") collapse();
});
render();
