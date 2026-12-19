# Trip Sri Lanka review build

This is a local working tree. The published deployment is unchanged. The attached specification and historical audit are preserved in full in [RESTORATION.md](RESTORATION.md). They document the starting point, including obsolete prices and earlier instructions superseded by the new dossier. Keep the audit and any future customer or database exports out of a public release. See [the original source register](VERIFICATION.md) and [all thirty asset URLs](sources/photos.json).

## Local review

Open the generated **Trip Sri Lanka.html** for portable review. The portable file uses a page query. For the actual Pages URL layout serve the repository root over a loopback-only server. The production HTML lives at root and in route directories. The Vite development server and dist preview run the app shell. Do not publish dist by itself.

Run npm run build with Chrome and Node installed. Equivalent commands are node node_modules/typescript/bin/tsc --noEmit, node node_modules/vite/bin/vite.js build, node standalone.cjs and node pages.cjs, in that order. The last command invokes prerender.cjs. Wait for it to finish before checking or collecting files. The local browser intercepts requests for the configured URL. No network connection to GitHub Pages is needed. Set SITE_URL to the final HTTPS root including any subpath and rebuild for a domain change. DNS, domain verification, the host-level robots file and server redirects are separate. A project-path robots.txt does not control the whole github.io host.

## Production inventory

- [sitemap.xml](sitemap.xml) is the complete canonical URL list. Each URL maps to a directory index.html. [404.html](404.html) provides recovery links. [robots.txt](robots.txt) names the sitemap.
- [products.ts](products.ts) defines package routes, hotels, historical transfers, approved price tiers and path resolution. [journal.ts](journal.ts) renders navigation, the catalogue, package views, maps, stays, team, services, destinations, guide chapters, policies, feedback and FAQ. [journal.css](journal.css) contains responsive and print styling.
- [main.ts](main.ts) connects these pages with the existing explorer, map, reviews, albums, concierge and preferences. [dossier.ts](dossier.ts) implements the two-stage brief with a local reference. The price shown is a package reference. Changes require a separate written quotation. No inventory is queried, no form is stored on a server and no message is automatically sent. WhatsApp and email open the user's app. For long messages use copy or print. A real endpoint, delivery handling, reference reconciliation and consent retention are still needed for tracked submissions.
- [locale.ts](locale.ts) loads [restored.txt](restored.txt), [editorial.txt](editorial.txt) and [planning.txt](planning.txt) plus existing source strings. New key groups are dossier, use, fields, pace, consent, estimate, termsFlag, excluded, routeNote, proposed, sections, packageNames, policies, notes, climateNote, archive, day, townNotes, history, logistics, guideCopy, paceHint, balloon and airport. The default pre-render and social metadata are English. Runtime UI switches language. No separate locale URL trees or hreflang claims. Preserve attributed review text. Have native speakers check labels, inflection, hotel names and policy wording.
- [pages.cjs](pages.cjs) and [prerender.cjs](prerender.cjs) produce root index.html, the site bundle, manifest, SEO files, route directories and aliases. Keep public assets and .nojekyll. The browser-based pre-render uses local files. Generated JS and CSS filenames change with the source.
- [audit-pages.cjs](audit-pages.cjs) checks canonical markup, internal targets, headings, legacy redirects and rating counts. [matrix.cjs](matrix.cjs) is invoked by [check-pages.cjs](check-pages.cjs). All routes are distributed across six widths. Home, catalogue, flagship and monthly map run at every width. The matrix rotates languages, themes and motion settings. [check.cjs](check.cjs) and [touch.cjs](touch.cjs) check the standalone file and mobile controls. These tests are representative, not a complete Cartesian product or real-device sign-off.

## Legacy redirects

The following directory indexes use meta refresh and a visible link. They do not change HTTP status codes or the original domain. Configure permanent redirects at the original host when approved.

| Legacy path | Destination |
| --- | --- |
| /about-us/ | /about/ |
| /our-teams/ | /our-team/ |
| /contact-us-page/ | /contact/ |
| /faqs/ | /faq/ |
| /trip/ | /tours/ |
| /trip/best-of-srilanka/ | /tours/best-of-sri-lanka/ |
| /trip/tropical-beach-escape/ | /tours/tropical-beach-escape/ |
| /trip/glimpse-of-srilanka/ | /tours/glimpse-of-sri-lanka/ |
| /trip/sl-cultural-triangle/ | /tours/cultural-triangle/ |
| /trip/srilanka-ocean-wellness/ | /tours/ocean-wellness/ |
| /trip/honeymoon-retreat/ | /tours/honeymoon-retreat/ |

The paths for attractions, world tours, payment, privacy and terms are native. Login and registration stay absent. The .lk inventory is preserved in the audit for reference only.

## Owner decisions before publication

1. Only Best of Sri Lanka has approved prices. Preserve US$1,620 / US$1,440 / US$1,380 per person for 1 / 2 / 6 PAX through 31 December 2027. Historical dates, all five other products' rates and the conflicting US$1,750 adult and US$875 child references are excluded from current pricing. Confirm children, room sharing, solo and seasonal supplements. Verify all departures, arrival timings and any customized route.
2. Reconcile advertised ten nights with the twelve-day sequence and Ella hotel entry. Confirm Colombo dinner, duplicated tax treatment, hotel names and substitutions, meal plans, entrances, lunch, drinks, activities, fees, guides and transfers. Three outlines are based on recovered routes. Beach, wellness and honeymoon are illustrative proposals only. Confirm balloon season and suppliers.
3. Resolve the 20% deposit, conflicting one-month versus two-week or arrival balance dates, short-notice full payment, 3.5% card fee, cancellation windows and incomplete charge wording. Confirm amendments, refunds, payment channels, insurance, privacy, cookies, photo consent and operative terms. Native pages give planning guidance only. External operator links require applicability review.
4. Obtain the original WordPress XML, database, plugin and media exports privately. Original August and November 2023 image references previously returned 403. Recover ten client images and twenty fair images, plus Portugal and Korea coverage. The replacement albums are operator photos. Confirm captions, dates, people, destinations, permissions, team portraits and bios, property contracts and photos, vehicle capacities, driver expenses, attraction galleries and current promotions.
5. Obtain full authorized records and rating evidence for Kavetha Velusamy, Indran Indrakumaran, Abdul Qadir Zohair and Dhammi dela. Ten operator-rated records include Stephen Bolger. Request verified Tripadvisor, Google, Viator, GetYourGuide and Trustpilot exports and profile URLs before adding platform links, counts, badges or review submission routing. Feedback currently opens email. Do not associate people with reviews without evidence.
6. Confirm company and tourism registration, official social URLs, secondary contacts, hours, airline ticketing, international partners, and the separate .lk entity, ABN 78962768703 and agents. Do not import their credentials, claims or catalogue without authorization. Confirm current entry guidance through official channels and update seasonal facts before release.
7. The hotel inventory is a historical shortlist. Room availability, property imagery, amenity filters and fleet rates are pending. Guide pages are concise planning material, not a migration of the separate 61-article collection. Extended international pages, independent review feeds, payment processing, subscription automation, CRM and automatic booking confirmations remain outside this static build.

The full manual-export checklist, original pricing tables, comparison, URL inventory and all historical caveats remain in RESTORATION.md. Local builds do not recheck external resources.
