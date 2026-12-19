export const slugs = [
  "best-of-sri-lanka",
  "tropical-beach-escape",
  "glimpse-of-sri-lanka",
  "cultural-triangle",
  "ocean-wellness",
  "honeymoon-retreat",
];
export const routes = [
  "Airport → Negombo|Negombo → Sigiriya|Sigiriya|Sigiriya → Pasikuda|Pasikuda|Pasikuda → Kandy|Kandy → Nuwara Eliya|Nuwara Eliya → Ella|Ella → Weligama|Weligama|Weligama → Galle → Bentota → Colombo|Colombo → Airport",
  "Airport → Weligama|Mirissa|Weligama|Galle|Airport",
  "Airport → Negombo|Negombo → Dambulla|Sigiriya|Dambulla → Kandy → Nuwara Eliya|Nuwara Eliya → Ella → Weligama|Weligama|Galle → Bentota → Colombo|Airport",
  "Airport → Dambulla|Sigiriya → Polonnaruwa|Dambulla|Dambulla → Colombo|Colombo → Airport",
  "Airport → Wadduwa|Wadduwa|Bentota|Bentota|Galle|Wadduwa|Airport",
  "Airport → Negombo|Kandy|Nuwara Eliya|Ella|Weligama|Mirissa|Galle|Airport",
].map((x) => x.split("|"));
export const drives = [
  "30 min",
  "4 h",
  "",
  "2–3 h",
  "",
  "4–5 h",
  "2 h",
  "3 h 🚆",
  "4–5 h",
  "",
  "3 h",
  "",
];
export const rates: Record<number, number> = { 1: 1620, 2: 1440, 6: 1380 };
export const validUntil = "2027-12-31";
export const matchTour = [1, 2, 0, 3, 5, 4, 2];
export const hotels = [
  "Negombo · Grandeeza ★★★★",
  "Dambulla · Jetwing Lake ★★★★★",
  "Pasikuda · Sun Aqua ★★★★★",
  "Kandy · Topaz ★★★★",
  "Nuwara Eliya · Black Pool ★★★★",
  "Ella · Mountain Heaven · Boutique",
  "Weligama · Marriott ★★★★★",
  "Colombo · The Kingsbury ★★★★★",
  "Yala · UGA Chena Huts",
  "Wadduwa · Serene Pavilions",
];
export const nights = (i: number) =>
  i > 0 && i < 6 ? routes[i].length - 1 : "?";
export const product = (i: number) => "tours/" + slugs[i];
export const slug = (s: string) => s.toLowerCase().replaceAll(" ", "-");
export const href = (key: string) =>
  window.tripAssets || !document.documentElement.dataset.root
    ? "?page=" + encodeURIComponent(key)
    : document.documentElement.dataset.root + (key ? key + "/" : "");
export const pageKey =
  document.documentElement.dataset.page ??
  new URLSearchParams(location.search).get("page") ??
  "";
export const chosen = slugs.findIndex((_, i) => product(i) === pageKey);
export const detail = (name: string) => "destinations/" + slug(name);
export const query = new URLSearchParams(location.search);
