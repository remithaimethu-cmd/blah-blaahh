# Trip Sri Lanka media and interface review

Local working tree only. The file list below is specific to this pass. Other changes from the previous restoration remain uncommitted.

## Component inventory

- main.ts — top controls, hero labels, contact block, social marks, photo credits and footer.
- journal.ts and journal.css — menus, editorial cards, tour and hotel photography, review landing page, vehicle illustrations, responsive framing and logo links.
- photography.ts — curated placement, captions, image credits and two vehicle profiles.
- locale.ts and journeys.txt — five-language photo labels, review controls and attribution cleanup.
- reviews.ts and style.css — internal reading modal, cards and removal of presentation-only attribution. Original quotes, rating data and provenance remain in reviews.json.
- prerender.cjs — social image selection now accepts WebP.
- audit-pages.cjs and check.cjs — markup and browser regression coverage.
- sources/photography.json — original sources, author and licence records. The data below is for local review. Confirm licence scope and publication rights before a public release.
- MEDIA-PASS.md — this report.

## Media decisions

Seven property photographs are for private review pending written permission or approved replacements. The historical names Sun Aqua and Serene Pavilions need confirmation against the current Sun Siyam and Clove Beach sources. Wadduwa uses the Clove Beach aerial. Three fallback images are explicitly marked as destination views for Topaz in Kandy, Mountain Heaven in Ella and The Kingsbury in Colombo. Please supply current property photos. Jaffna and Bentota are 250px sources and Negombo is 330px. Larger licensed versions are desirable. The Black Pool photograph is 300px.

The credits page links to the source and licence where recorded. Files were resized and encoded to WebP for the site. Frames use CSS cropping. Historical imagery, existing album permissions, original client media and fair coverage remain subject to the earlier verification checklist.

The site offers a car and a van. The side-profile illustrations do not add unconfirmed SUV, minibus or coach inventory. Map pins, illustrated hero, route stamps and functional controls remain. Existing customer wording may mention the operator. Operator-specific policies, consent text and contact information outside the footer have been retained for verification. Confirm legal disclosure, social account ownership and the Google Business profile before release. Google currently opens a brand search.

## Added local assets

- [public/bentota.webp](https://commons.wikimedia.org/wiki/File:Sri_Lanka%2C_Bentota%2C_beach_%282%29.JPG) — Vincent van Zeijst · https://creativecommons.org/licenses/by-sa/3.0/
- [public/colombo.webp](https://commons.wikimedia.org/wiki/File:Independence_Commemoration_Hall.jpg) — Charaka Ranasinghe · https://creativecommons.org/licenses/by/2.0/
- [public/horton.webp](https://commons.wikimedia.org/wiki/File:SL_Horton_Plains_NP_asv2020-01_img15.jpg) — A.Savin · https://artlibre.org/licence/lal/en/
- [public/hotel0.webp](https://www.grandeeza.com/) — permission pending
- [public/hotel1.webp](https://www.jetwinghotels.com/jetwinglake/) — permission pending
- [public/hotel2.webp](https://sunsiyam.com/sun-siyam-pasikudah/) — permission pending
- [public/hotel4.webp](https://www.blackpool.lk/) — permission pending
- [public/hotel6.webp](https://www.marriott.com/en-us/hotels/cmbmc-weligama-bay-marriott-resort-and-spa/photos/) — permission pending
- [public/hotel9.webp](https://www.serenepavilions.com/) — permission pending
- [public/jaffna.webp](https://commons.wikimedia.org/wiki/File:Jaffna_fort_entrance.jpg) — Michael Kan · https://creativecommons.org/licenses/by/2.0/
- [public/negombo.webp](https://commons.wikimedia.org/wiki/File:Negombo_Beach_resort_pool_%28Unsplash%29.jpg) — Recal Media · https://creativecommons.org/publicdomain/zero/1.0/
- [public/pasikuda.webp](https://commons.wikimedia.org/wiki/File:Pasikudah_beach.JPG) — Anton Croos · https://creativecommons.org/licenses/by-sa/4.0/
- [public/peradeniya.webp](https://commons.wikimedia.org/wiki/File:Botanical_Garden_of_Peradeniya_03.jpg) — Bernard Gagnon · https://creativecommons.org/licenses/by-sa/3.0/
- [public/pinnawala.webp](https://commons.wikimedia.org/wiki/File:Pinnawala_01.jpg) — Bernard Gagnon · https://creativecommons.org/licenses/by-sa/3.0/
- [public/polonnaruwa.webp](https://commons.wikimedia.org/wiki/File:Vatadage_Polonnaruwa_1.jpg) — Philip Nalangan · https://creativecommons.org/licenses/by/4.0/
- [public/ramboda.webp](https://commons.wikimedia.org/wiki/File:SL_NuwaraEDistrict_asv2020-01_img08_Lower_Ramboda_Falls.jpg) — A.Savin · https://artlibre.org/licence/lal/en/
- [public/udawalawe.webp](https://commons.wikimedia.org/wiki/File:Udawalawe_National_Park_%28Udawalawa_Reservoir%29.jpg) — AntanO · https://creativecommons.org/licenses/by-sa/4.0/
- [public/uga3.webp](https://sites.google.com/view/tripsrilanka/uga-chena-huts-yala-all-inclusive) — permission pending
- [public/weligama.webp](https://commons.wikimedia.org/wiki/File:Weligama_Beach_in_Sri_Lanka.jpg) — Honeplus · https://creativecommons.org/licenses/by-sa/3.0/

## Build outputs

The root site bundle replaces site/index-CIZY_Uby.js and site/index-DeWBZxaR.css relative to the last committed release. The previous local restoration bundle was also regenerated. Standard outputs include sitemap.xml, 404.html, robots.txt, site.webmanifest, the ignored dist/ tree, Trip Sri Lanka.html and these compiled assets.
- site/index-DSnyeW9o.css
- site/index-vPBtUrjt.js

### Pre-rendered pages

- index.html
- our-team/index.html
- world-tours/index.html
- contact/index.html
- private-chauffeur/index.html
- airport-transfers/index.html
- travel-guide/itineraries/index.html
- payment-policy/index.html
- privacy-policy/index.html
- booking-cancellation-policy/index.html
- terms-and-conditions/index.html
- refunds/index.html
- cookies/index.html
- photo-consent/index.html
- experiences/index.html
- travel-guide/budget/index.html
- travel-guide/visa/index.html
- travel-guide/transport/index.html
- travel-guide/food/index.html
- travel-guide/wildlife/index.html
- travel-guide/family/index.html
- travel-guide/wellness/index.html
- travel-guide/first-visit/index.html
- offers/index.html
- feedback/index.html
- gallery/index.html
- operator/index.html
- attractions/index.html
- travel-guide/tips/index.html
- travel-guide/responsible/index.html
- travel-guide/honeymoon/index.html
- travel-guide/accessibility/index.html
- photography/index.html
- tours/index.html
- destinations/index.html
- travel-guide/index.html
- about/index.html
- hotels/index.html
- faq/index.html
- reviews/index.html
- travel-fairs/index.html
- plan/index.html
- travel-guide/island-by-the-month/index.html
- destinations/galle/index.html
- destinations/mirissa/index.html
- destinations/sigiriya/index.html
- destinations/nuwara-eliya/index.html
- destinations/arugam-bay/index.html
- destinations/nilaveli/index.html
- destinations/minneriya/index.html
- destinations/dambulla/index.html
- destinations/jaffna/index.html
- destinations/kandy/index.html
- destinations/yala/index.html
- destinations/colombo/index.html
- destinations/ella/index.html
- destinations/udawalawe/index.html
- destinations/pinnawala/index.html
- destinations/peradeniya/index.html
- destinations/horton-plains/index.html
- destinations/ramboda-falls/index.html
- destinations/weligama/index.html
- destinations/pasikuda/index.html
- destinations/negombo/index.html
- destinations/bentota/index.html
- destinations/polonnaruwa/index.html
- destinations/wadduwa/index.html
- tours/best-of-sri-lanka/index.html
- tours/tropical-beach-escape/index.html
- tours/glimpse-of-sri-lanka/index.html
- tours/cultural-triangle/index.html
- tours/ocean-wellness/index.html
- tours/honeymoon-retreat/index.html

### Regenerated legacy redirects

- about-us/index.html
- our-teams/index.html
- contact-us-page/index.html
- faqs/index.html
- trip/index.html
- trip/best-of-srilanka/index.html
- trip/glimpse-of-srilanka/index.html
- trip/honeymoon-retreat/index.html
- trip/sl-cultural-triangle/index.html
- trip/srilanka-ocean-wellness/index.html
- trip/tropical-beach-escape/index.html
