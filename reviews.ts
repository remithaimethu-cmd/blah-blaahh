import entries from "./reviews.json";
import { translate } from "./locale";
type Review = {
  text: string;
  legacy: number | null;
  name: string;
  year: number | null;
  country: string | null;
  rating: number | null;
  excerpt: string;
  context: string;
  source: string;
  url: string;
};
const reviews: Review[] = entries;
let index = 0;
export function mountReviews(lang: string, show: (content: string) => void) {
  const words = (key: string) => translate(lang, key).split(";");
  const [prev, next] = words("reviewNav"),
    feedback = words("feedback");
  const escape = (s: string) =>
    s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const rating = (r: Review) =>
    r.rating
      ? `<span class="rating" aria-label="${r.rating} / 5">${"★".repeat(r.rating)}</span>`
      : `<span class="noRating">${feedback[1]}</span>`;
  const attribution = (r: Review) => (r.text ? r.source : feedback[4]);
  const by = (r: Review) =>
    [r.country, r.year, r.legacy === null ? "" : words("context")[r.legacy]]
      .filter(Boolean)
      .join(" · ");

  const root = document.querySelector<HTMLElement>("#stories")!;
  root.innerHTML = `<div class="storyControls">
 <button aria-label="${prev}" data-move="-1">←</button><span aria-live="polite"></span><button aria-label="${next}" data-move="1">→</button></div>
 <div class="viewport" tabindex="0" role="region" aria-label="${translate(lang, "reviews")}"><div class="belt">${reviews
   .map(
     (r, i) => `<article>
 <div class="sourceLine"><span class="badge">${attribution(r)}</span>${rating(r)}</div>
 ${r.text ? `<p class="fullSnippet" lang="en">${escape(r.text)}</p><button data-read="${i}" class="readReview">${feedback[0]} ↗</button>` : `<blockquote lang="en">“${r.excerpt}”</blockquote><p>${words("summary")[r.legacy!]}</p><small>${feedback[2]}</small>`}
 <div class="byline"><b>${escape(r.name)}</b><div>${by(r)}</div></div>
 </article>`,
   )
   .join("")}</div></div>
 <div class="pages"></div><p class="note">${feedback[3]}</p>`;
  const viewport = root.querySelector<HTMLElement>(".viewport")!,
    belt = root.querySelector<HTMLElement>(".belt")!,
    pages = root.querySelector<HTMLElement>(".pages")!;
  const cards = Array.from(belt.children) as HTMLElement[];
  let last = 0,
    step = 0,
    drag: number | undefined,
    dx = 0;
  function paint() {
    step = cards[1].offsetLeft - cards[0].offsetLeft;
    last = cards.length - Math.max(1, Math.round(viewport.clientWidth / step));
    index = Math.min(last, Math.max(0, index));
    belt.style.transform = `translate3d(${-index * step}px,0,0)`;
    cards.forEach(
      (card, i) => (card.inert = i < index || i >= index + cards.length - last),
    );
    root.querySelector(".storyControls span")!.textContent =
      `${index + 1}${last < cards.length - 1 ? "–" + (index + cards.length - last) : ""} / ${cards.length}`;
    if (pages.children.length !== last + 1)
      pages.innerHTML = cards
        .slice(0, last + 1)
        .map(
          (_, i) =>
            `<button aria-label="${translate(lang, "reviews")} ${i + 1}" data-page="${i}"></button>`,
        )
        .join("");
    Array.from(pages.children).forEach((p, i) =>
      p.setAttribute("aria-pressed", String(i === index)),
    );
  }
  function move(by: number) {
    index = (index + by + last + 1) % (last + 1);
    paint();
  }
  root.onclick = (e) => {
    const b = (e.target as Element).closest("button");
    if (b?.dataset.read !== undefined) {
      const r = reviews[+b.dataset.read];
      show(
        `<div class="reviewPage"><small>${attribution(r)}</small><h3>${escape(r.name)}</h3>${rating(r)}<p>${by(r)}</p><p lang="en">${escape(r.text)}</p></div>`,
      );
    }
    if (b?.dataset.move) move(+b.dataset.move);
    if (b?.dataset.page !== undefined) {
      index = +b.dataset.page;
      paint();
    }
  };
  root.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      if (e.key === "Home" || e.key === "End") {
        index = e.key === "Home" ? 0 : last;
        paint();
      } else move(e.key === "ArrowRight" ? 1 : -1);
      if ((e.target as HTMLElement).closest("[inert]"))
        viewport.focus({ preventScroll: true });
    }
  };
  viewport.onpointerdown = (e) => {
    if (
      e.button !== 0 ||
      !e.isPrimary ||
      (e.target as Element).closest("a,button")
    )
      return;
    drag = e.clientX;
    dx = 0;
    viewport.setPointerCapture(e.pointerId);
    belt.classList.add("dragging");
  };
  viewport.onpointermove = (e) => {
    if (drag === undefined) return;
    dx = e.clientX - drag;
    belt.style.transform = `translateX(${-index * step + dx}px)`;
  };
  viewport.onlostpointercapture =
    viewport.onpointerup =
    viewport.onpointercancel =
      (e) => {
        if (drag === undefined) return;
        drag = undefined;
        belt.classList.remove("dragging");
        if (e.type === "pointerup" && Math.abs(dx) > 42) move(dx < 0 ? 1 : -1);
        else paint();
      };
  paint();
  watcher?.disconnect();
  watcher = new ResizeObserver(paint);
  watcher.observe(viewport);
}
let watcher: ResizeObserver | undefined;
