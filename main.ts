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
const brand = `<a href="#" class="brand"><img src="${media("brand.png")}" alt="Trip Sri Lanka"></a>`;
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
const sizes = [1, 2, 6],
  prices = ["1,620", "1,440", "1,380"];
let slide = 0,
  vibe = 0,
  type = -1,
  month = -1,
  size = 1,
  period = new Date().getMonth(),
  pin = suggested(period),
  view = 0;
let picks = ["tuk", "train"],
  from = "",
  to = "",
  hotel = -1,
  visit = -1,
  message = "";
let months: string[] = [],
  vibes: string[] = [],
  types: string[] = [],
  places: string[] = [];
const ids = ["tours", "destinations", "guide", "about"];
const nav = () =>
  list("nav")
    .map((name, i) => `<a href="#${ids[i]}">${name}</a>`)
    .join("");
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
  const external = (href: string, text: string) =>
    `<a href="${href}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
  const operator = (slug: string, i: number) =>
    external("https://serenevacation.com/" + slug, links[i]);

  $("main").innerHTML = `
<header><div class="wrap">${brand}<nav>${nav()}</nav>
<div class="tools"><button class="btn coral" data-act="plan" aria-label="${t("plan")}"><span>${t("plan")}</span>${icon("arrow-right")}${icon("map-location-dot")}</button>${whats}
<label class="language">${lang.toUpperCase()} ${icon("angle-down")}<select id="language" aria-label="${t("language")}">${languages.map((l, i) => `<option value="${l}" ${l === lang ? "selected" : ""}>${labels[i]} (${l.toUpperCase()})</option>`).join("")}</select></label>
<button id="theme" aria-label="${t("dark")}" data-act="theme"></button>
<button aria-label="${t("menu")}" aria-haspopup="dialog" class="mobile" data-act="menu">${icon("bars")}</button></div></div></header>
<section class="wrap hero"><div class="intro"><div class="eyebrow">${icon("location-dot")} ${t("tag")}</div>
<h1>Sri Lanka,<br><em>${t("headline")}<svg viewBox="0 0 400 32"><path fill="#E9B949" d="M1 24Q147 -15 399 13 Q342 12 311 15 Q369 14 395 22 Q182 7 6 31Z"/></svg></em>${sticker("sun")}</h1>
<p>${t("intro")}</p>
<div class="actions">${plan()}<a class="btn" href="#tours">${icon("compass")} ${t("explore")}</a></div>
<div class="trust">${list("trust")
    .map(
      (a, i) =>
        `<span>${icon(["people-group", "route", "shield-heart"][i])} ${a}</span>`,
    )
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
<p>${list("includes").join("<br>")}</p>${t("valid")}<div class="actions">${plan()}</div></div></article></section>
<section class="wrap center" id="guide"><small>${list("nav")[2]}</small><h2>${list("guide")[0]} <em>${list("guide")[1]}</em></h2><p>${t("guideHint")}</p>
<div class="choices" id="months"></div>
<div id="modes" class="choices"></div><div id="insights"></div></section>
<section id="about" class="wrap"><figure><img loading="lazy" class="scene" src="${photoUrl(3)}" alt="${places[3]}"><figcaption>${places[3]}</figcaption></figure><div><small>${list("nav")[3]}</small><h2>${t("about")}</h2><p>${t("bio")}</p>${plan()}</div></section>

<section class="wrap center books" id="travelers"><small>${list("albumTitle")[0]}</small><h2>${list("albumTitle")[1]}</h2><div id="travelBook"></div></section>
<section class="wrap center" id="reviews"><h2>${t("reviews")}</h2><div id="stories"></div></section>
<section class="wrap" id="fairs"><div><small>${list("albumTitle")[5]}</small><h2>${t("fairs")}</h2><p>${fairs.join(" · ")}</p></div><div id="tradeBook"></div></section>
<footer><div class="wrap footerGrid">
<div id="contact">${brand}<b>Serene Vacations Lanka (Pvt) Ltd.</b><address>Marine City Business Complex,<br>No. 46, 1/8, First Floor, Station Road,<br>Dehiwala, Sri Lanka</address><a href="tel:+94773507005">${phone}</a><a href="mailto:${mail}">${mail}</a>${whats}</div>
<div><h3>${t("sitemap")}</h3><a href="#">${links[0]}</a>${nav()}${operator("about-us", 1)}<a href="#destinations">${links[2]}</a>${operator("global-escapes", 3)}<a href="#contact">${links[4]}</a>${operator("faq", 5)}</div>
<div><h3>${links[14]}</h3>${button(links[6], "hotels")}<a href="#travelers">${list("albumTitle")[1]}</a><a href="#reviews">${t("reviews")}</a><a href="#fairs">${t("fairs")}</a>${button(t("plan"), "plan")}${operator("payment-policy", 9)}${operator("privacy-policy", 10)}${operator("terms-conditions", 11)}</div>
<div><h3>${links[7]}</h3>${external("https://facebook.com/serenevacations", "Facebook")}${external("https://www.linkedin.com/company/svacationslanka/", "LinkedIn")}${external("https://www.google.com/search?q=serene+vacations", "Google")}${external("https://www.instagram.com/tripsrilanka/?hl=en", "Instagram")}<h4>${links[8]}</h4><a class="mailRequest" href="mailto:${mail}?subject=${encodeURIComponent(links[12])}&body=${encodeURIComponent(links[8] + " — Trip Sri Lanka")}">${links[12]} ↗</a></div></div>
<div class="copyright wrap">© ${new Date().getFullYear()} Trip Sri Lanka</div></footer>
<button class="help" aria-label="${t("concierge")}" data-act="help">${icon("comments")}</button>`;
  theme();
  photos();
  build();
  guide();
  mountReviews(lang, openPanel);
  album(lang, 0, art, openPanel);
  album(lang, 1, art, openPanel);
  observe();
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
  $("#months").innerHTML = choices(months, period, "period");
  $("#modes").innerHTML = choices(list("modes"), view, "mode");
  $("#insights").innerHTML = atlas(lang, months, period, pin, view, art);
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
function postcard() {
  const l = list("letter");
  openPanel(`<img class="secondary" src="${media("brand.png")}" alt="Trip Sri Lanka"><h3>${t("card")}</h3>${t("hint")}
 <div id="picks"></div><div class="letter">${l[0]}<br>${l[1]} <select id="pv" aria-label="${list("steps")[2]}">${options(vibes, vibe)}</select> <select id="ps" aria-label="${list("steps")[3]}"><option value="-1">${t("any")}</option>${options(
   sizes.map((n) => n + " PAX"),
   size,
 )}</select><br>${l[2]} <input aria-label="${l[2]}" id="from" type="date" value="${from}"> ${l[3]} <input aria-label="${l[3]}" type="date" id="to" value="${to}">.</div>
 <p id="summary"></p><div id="send" aria-live="polite"></div>`);
  summary();
}
function summary() {
  $("#picks").innerHTML = stamps
    .map(
      (s) =>
        `<button data-act="pick ${s}" aria-label="${label(s)}" aria-pressed="${picks.includes(s)}" ${picks.length === 3 && !picks.includes(s) ? "disabled" : ""}>${art(s)}</button>`,
    )
    .join("");
  message = `${list("letter")[0]} ${list("letter")[1]} Best of Sri Lanka · ${[types[type], size < 0 ? t("any") : sizes[size] + " PAX", vibes[vibe], from || months[month] || t("flex"), to ? "→ " + to : "", list("stays")[hotel], ...[...stops].filter((i) => i !== visit).map((i) => sites[i][0]), visit >= 0 ? sites[visit][0] + " — " + list(month < 0 || inSeason(sites[visit], month) ? "activities" : "extras")[visit] : "", picks.map(label).join(", ")].filter(Boolean).join(" · ")}`;
  $("#summary").textContent = message;
  const error =
    picks.length < 2
      ? list("error")[0]
      : (from || to) && (!from || !to || to <= from)
        ? list("error")[1]
        : "";
  const encoded = encodeURIComponent(message);
  $("#send").innerHTML =
    error ||
    `<a class="btn green" href="${wa}?text=${encoded}">WhatsApp</a> <a class="btn" href="mailto:${mail}?subject=Trip%20Sri%20Lanka&body=${encoded}">${list("send")[0]}</a> ${button(list("send")[1], "copy", "btn")}`;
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
      if (!stops.size) stops.add(n);
      build();
      location.hash = "tours";
      $("#tours").scrollIntoView();
      break;
    case "season":
      pin = n;
      view = 0;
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
      from = to = "";
      stops.clear();
      spot = -1;
      hotel = visit = -1;
      picks = ["tuk", "train"];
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
      picks = [stamp, ...picks.filter((s) => s !== stamp).slice(0, 2)];
      vibe = interest;
      if (month !== period) from = to = "";
      month = period;
      build();
      postcard();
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
      postcard();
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
      postcard();
      break;
    case "plan":
      postcard();
      break;
    case "pick":
      picks = picks.includes(key)
        ? picks.filter((s) => s !== key)
        : [...picks, key];
      summary();
      break;
    case "copy":
      try {
        await navigator.clipboard.writeText(message);
        b.textContent = list("send")[2];
      } catch {
        window.getSelection()?.selectAllChildren($("#summary"));
        b.textContent = list("send")[3];
      }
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
  if (id === "month") {
    month = +value;
    from = to = "";
  }
  if (id === "interest" || id === "pv") vibe = +value;
  if (id === "ps") {
    size = +value;
    type = -1;
  }
  if (id === "from") {
    from = value;
    if (from) month = Number(from.slice(5, 7)) - 1;
  }
  if (id === "to") to = value;
  build();
  if (dialog.open) summary();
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
  updateNav();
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
window.addEventListener("scroll", updateNav, { passive: true });
render();
