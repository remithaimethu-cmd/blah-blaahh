import { translate } from "./locale";
import { media } from "./media";
import { sites } from "./map";
import { stops } from "./journeys";
import {
  routes,
  hotels,
  drives,
  rates,
  nights,
  validUntil,
  href,
} from "./products";
export function brief(
  lang: string,
  open: (s: string) => void,
  tour: number,
  vibe: number,
  pax: number,
  month: string,
  hotel: string,
  marks: string[],
  stamps: string[],
  type: string,
  place = "",
  duration = "",
  route = "",
  vehicle = "",
) {
  const t = (k: string) => translate(lang, k),
    list = (k: string) => t(k).split(";"),
    f = list("fields"),
    names = [
      ...list("packageNames"),
      f[31],
      list("sections")[4],
      list("sections")[5],
      list("sections")[2],
    ],
    id = "TSL-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  const field = (label: string, key: string, kind = "text", attrs = "") =>
    `<label>${label}<input name="${key}" id="${key}" type="${kind}" maxlength="160" ${attrs}></label>`;
  const select = (title: string, key: string, items: string[], index = 0) =>
    `<label>${title}<select name="${key}">${items.map((x, i) => `<option value="${i}" ${i === index ? "selected" : ""}>${x}</option>`).join("")}</select></label>`;
  const num = (i: number, key: string, n: number, min = 1, max = 99) =>
    field(
      f[i],
      key,
      "number",
      `required min="${min}" max="${max}" value="${n}"`,
    );
  const ops = list("logistics");
  const locations = [
    ...new Set(
      [
        ...sites.map((s) => s[0]),
        ...routes.flat().flatMap((r) => r.split(" → ")),
        place,
      ].filter(Boolean),
    ),
  ];
  const stage = (s: string) => `<fieldset class="pairs">${s}</fieldset>`;
  open(`<small>Trip Sri Lanka · ${id}</small><h3>${t("dossier")}</h3><form id="brief">
<div id="first"><h4>01 / 02 · ${t("builder")}</h4>${stage(select(f[0], "tour", names, tour) + select(list("steps")[2], "vibe", list("vibes"), vibe) + num(1, "days", +duration || routes[tour]?.length || 1, 1, 120) + select(f[16], "pace", list("pace"), 1) + num(3, "adults", pax || 2) + num(4, "kids", 0, 0, 20) + field(f[6], "from", "date") + field(f[7], "to", "date") + select(f[18], "stay", [t("any"), ...list("stays"), ...hotels], Math.max(0, [t("any"), ...list("stays"), ...hotels].indexOf(hotel))) + field(f[17], "daily", "number", 'min="0" max="100000" step="0.01"'))}
<details open><summary>${f[36]}</summary><div class="tags">${locations.map((x, i) => `<label><input name="places" type="checkbox" value="${x}" ${stops.has(i) || route.split(",").includes(x) || x === place ? "checked" : ""}> ${x}</label>`).join("")}</div></details>
<h4>${f[19]} · 2–3</h4><div id="picks">${stamps.map((s, i) => `<button type="button" data-act="pick ${s}" aria-label="${list("stickers")[i]}" aria-pressed="${marks.includes(s)}"><img src="${media(s + ".png")}" alt=""></button>`).join("")}</div></div>
<div id="second" hidden><h4>02 / 02 · ${f[20]}</h4>${stage(field(f[8], "customer", "text", 'required autocomplete="name" pattern=".*\\S.*"') + field("Email", "email", "email", 'required autocomplete="email"') + field(f[9], "country", "text", 'required pattern=".*\\S.*"') + field(f[10], "phone", "tel", 'required pattern=".*[0-9].*"') + field(ops[0], "pickup") + field(ops[1], "dropoff") + select(ops[2], "vehicle", [f[27], ops[3], ops[4]], vehicle ? +vehicle - 2 : 0) + '<div class="ages"></div>' + [11, 35, 12, 13, 14, 15].map((i) => field(f[i], "extra" + i)).join(""))}
<label><input name="consent" type="checkbox" required> ${t("consent")}</label> <a href="${href("privacy-policy")}">${list("sections")[8]} ↗</a></div>
<p role="alert"></p><div class="actions"><button type="button" class="btn" id="previous" hidden>← ${f[22]}</button><button class="btn coral" id="advance">${f[20]} →</button></div>
<pre id="summary" aria-live="polite"></pre><p>${t("estimate")}</p>
<div id="send"><button type="button" class="btn" id="copyBrief">${list("send")[1]}</button><button type="button" class="btn" id="printBrief">${f[23]}</button></div></form>`);
  const form = document.querySelector<HTMLFormElement>("#brief")!,
    find = (s: string) => form.querySelector<HTMLElement>(s)!,
    input = (name: string) => form.elements.namedItem(name) as HTMLInputElement,
    val = (k: string) => input(k).value;
  const dialog = form.closest("dialog")!;
  dialog.classList.add("dossier");
  let step = 0,
    text = "",
    error = "";
  function update() {
    const n = +val("tour"),
      days = +val("days"),
      kids = +val("kids"),
      adults = +val("adults"),
      group = kids + adults,
      start = val("from"),
      end = val("to");
    input("days").readOnly = n < 6;
    const count = Math.max(0, Math.min(20, Math.floor(kids)));
    if (find(".ages").childElementCount !== count)
      find(".ages").innerHTML = Array.from({ length: count }, (_, i) =>
        num(5, "age" + i, 0, 0, 17).replace('value="0"', ""),
      ).join("");
    form
      .querySelectorAll<HTMLInputElement>(".ages input")
      .forEach((x) => (x.disabled = !step));
    error =
      marks.length < 2
        ? list("error")[0]
        : (start || end) && (!start || !end || end <= start)
          ? list("error")[1]
          : "";
    find("[role=alert]").textContent = error;
    const price =
      n === 0 &&
      !kids &&
      (!end || end <= validUntil) &&
      (!start || (+new Date(end) - +new Date(start)) / 86400000 === days - 1)
        ? rates[adults]
        : 0;
    const daily = +val("daily");
    const flags =
      n === 0
        ? [
            f[28] + " · " + list("includes").join(" · "),
            f[29] + " · " + t("excluded"),
            f[27] + " · " + t("termsFlag"),
            f[30] + " ≈ " + drives.filter(Boolean).join(" / "),
          ]
        : [f[27] + " · " + [f[28], f[29], f[30]].join(" / ")];
    const selected = Array.from(new FormData(form).getAll("places"), String);
    text = [
      id + " · " + names[n],
      type,
      list("vibes")[+val("vibe")] + " · " + list("pace")[+val("pace")],
      list("paceHint")[+val("pace")],
      days + " " + f[1] + " · " + f[2] + " " + nights(n),
      start ? start + " → " + end : month || t("flex"),
      group + " PAX · " + f[3] + " " + adults + " · " + f[4] + " " + kids,
      form.querySelector<HTMLSelectElement>("[name=stay]")!.selectedOptions[0]
        .text,
      routes[n]?.join(" / ").replaceAll("Airport", t("airport")),
      selected.join(" → "),
      marks.map((m) => list("stickers")[stamps.indexOf(m)]).join(" · "),
      f[25] +
        " · " +
        (price
          ? "US$" +
            price.toLocaleString("en-US") +
            " " +
            t("per") +
            " × " +
            adults +
            " = US$" +
            (price * adults).toLocaleString("en-US") +
            " · " +
            t("valid")
          : f[26]),
      daily
        ? f[24] +
          " · US$" +
          daily +
          " × " +
          group +
          " × " +
          days +
          " = US$" +
          (daily * group * days).toFixed(2)
        : "",
      ...flags,
      ops[10],
      t("estimate"),
      ...(step === 2
        ? [ops[2] + " " + [f[27], ops[3], ops[4]][+val("vehicle")]]
        : []),
      ...(step === 2
        ? Array.from(
            form.querySelectorAll<HTMLInputElement>(
              "#second input:not([type=checkbox])",
            ),
          )
            .filter((x) => x.value)
            .map((x) => x.parentElement!.textContent + " · " + x.value)
        : []),
    ]
      .filter(Boolean)
      .join("\n");
    find("#summary").textContent = text;
    find("#send")
      .querySelectorAll("a")
      .forEach((a) => a.remove());
    if (step === 2) {
      const body = encodeURIComponent(text);
      find("#send").insertAdjacentHTML(
        "afterbegin",
        `<a class="btn green" target="_blank" rel="noopener" href="https://wa.me/94773507005?text=${body}">WhatsApp</a><a class="btn" href="mailto:serenev@sltnet.lk?subject=${id}&body=${body}">Email</a>`,
      );
    }
  }

  function show(i: number) {
    step = i;
    find("#first").hidden = i !== 0;
    find("#second").hidden = i !== 1;
    find("#previous").hidden = !i;
    find("#advance").hidden = i === 2;
    find("#advance").textContent = (i ? f[21] : f[20]) + " →";
    form
      .querySelectorAll<HTMLInputElement>("#second input")
      .forEach((x) => (x.disabled = !i));
    update();
    dialog.scrollTop = 0;
    if (i === 2) find("#previous").focus();
    else
      form
        .querySelector<HTMLElement>(
          (i ? "#second" : "#first") + " :is(select,input)",
        )
        ?.focus();
  }
  form.oninput = (e) => {
    find("#copyBrief").textContent = list("send")[1];
    if (e.target === input("tour"))
      input("days").value = String(routes[+val("tour")]?.length || 1);
    update();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!error && step < 2) show(step + 1);
  };
  find("#previous").onclick = () => show(step - 1);
  find("#picks").onclick = (e) => {
    const b = (e.target as HTMLElement).closest("button");
    if (!b) return;
    const key = b.dataset.act!.split(" ")[1];
    if (marks.includes(key)) marks.splice(marks.indexOf(key), 1);
    else if (marks.length < 3) marks.push(key);
    b.setAttribute("aria-pressed", String(marks.includes(key)));
    update();
  };
  find("#printBrief").onclick = () => window.print();
  find("#copyBrief").onclick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      find("#copyBrief").textContent = list("send")[2];
    } catch {
      window.getSelection()?.selectAllChildren(find("#summary"));
      find("#copyBrief").textContent = list("send")[3];
    }
  };
  show(0);
}
