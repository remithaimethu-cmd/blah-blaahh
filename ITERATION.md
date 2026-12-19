# Trip Sri Lanka | Competitive and implementation audit

## Scope and evidence

The deliverable is an update of the existing Vite single-page website. All sections share one sticky layout, translations, contact state and theme. Dialogs cover navigation, concierge, accommodation preferences, review reading, photo enlargement and enquiries. There is no CMS migration or change to either published domain.

The comparison covered the [Sunbird homepage](https://sunbirdtours.lk/) and its 38 distinct homepage-linked internal page paths after removing query strings and fragments. The route register below records public HTML headings, navigation and footer checks. Some timed-out browser pages were checked through their HTML. This is a structural comparison across that set. Manual gesture testing was performed on Trip Sri Lanka. No completeness claim is made for private, unlinked or newly published Sunbird pages.

## Side-by-side findings and work applied

| Surface | Sunbird reference | Trip Sri Lanka before | Current release |
|---|---|---|---|
| Identity | Monochrome bird mark, deep blue photography and yellow accents | Palm graphic and typeset name | Detailed supplied suitcase sticker over the hero photograph. Transparent teal wordmark in the header, navigation drawer, enquiry and footer. Small icons use the suitcase, tag and island, redrawn to avoid illegible text. |
| Type and colour | Instrument Serif and Inter, white on dark photography | Fraunces, Caveat, DM Sans, paper and teal | Retained the distinct type family, cream #F7F3E8, warm white #FAF7F0, ink #2B2623 and illustrated accents. Dark surfaces use deep green and pale ink. Cyrillic uses system fallbacks. |
| Geometry and pacing | Edge-to-edge lead image, compact cards and route pages | Angled Polaroid and bordered stickers | The photo stack leads into the larger two-panel explorer, trip ticket, planning atlas, team, travel scrapbook, guest carousel and smaller trade album. Handwritten captions, tape and uneven photo angles differentiate the albums. |
| Navigation | Menu groups for tours, destinations, guides and company pages, with planning and language controls | Sticky section links and mobile utility row | The same four tasks remain accessible as section anchors. Current location is underlined. The compact row retains planning, WhatsApp, language and theme controls. Menu links close the drawer. |
| Languages | Language menu in the shared header | EN, FR, RU, IT and ES saved locally | New explorer, imagery captions, controls, ratings status, footer and photo descriptions translated across all five. English guest quotations and source names are preserved. Localized metadata follows selection. |
| Theme | Photography-led hero with strong foreground contrast | Explicit persisted theme, light by default | Operating system preference is used until the visitor overrides it. The override persists, and the teal wordmark switches to light ink on dark backgrounds. |
| Media and motion | Large scenic lead media and editorial transitions | Carousel and section entrances | Locally bundled real photographs, fixed image proportions, lazy loading below the fold, frame reshaping tied to viewport position, hero sticker tilt, album flips, animated map markers and reduced-motion fallback. |
| Tours and search | Questionnaire and seven tour-style landing pages | Seven icons changing one sentence | Seven photo explorations with distinct place tabs, regional labels, two experiences, recommended months, an independent locator, a multi-stop list, a seasonal detail jump and handoff into the builder. |
| Beaches | Coastal tour browsing | Single Mirissa suggestion | Mirissa, Nilaveli and Arugam Bay with coast markers and water activities. |
| Safaris | Safari and wildlife category | Short Yala description | Elephant and leopard destinations at Minneriya and Yala with real wildlife photography. |
| Families | Family holiday category | Single tuk-tuk idea | Galle, Minneriya and Kandy, with fort, park and lake activities. |
| Culture | Heritage itinerary category | One paired idea | Sigiriya, Dambulla and Galle, with separated leaders to distinguish nearby sites. |
| Honeymoon, Wellness and Adventure | Three dedicated category pages | Icons and short copy | Separate itineraries for beaches, tea hills, gardens, fort climbs and surfing. The independent stop list survives a change of interest. |
| Destination pages | Individual attraction pages and regional navigation | Destinations accessible through the main map | The mini locator and monthly atlas use the same geographic projection and site records. Selecting a tab or pin updates the image, location, activities and timing. View season opens that destination in the guide. |
| Pricing and accommodation | Tour detail and transport/stay pages | Four-step builder and hotel preference modal | Kept the 12-day Best of Sri Lanka rates, 2027 expiry, inclusions and preference picker. Selected stops appear in the quote and contact summary. |
| Travel Guide | Month pages and a seasonal interactive island | District atlas, highland shading, historical normals and activities | Preserved 25 districts, five editorial regions, 12 destinations, nine stations, all months, monsoon and sea guidance and three views. Connected the explorer and stop list to the existing panel. The map is on the right on desktop, above the inspector on phones. |
| Data limitations | Dedicated month and rainfall content | Historical station data | Daily low/high and monthly rainfall are 1961–1990 normals, not live observations. Sea and swell text is qualitative. The first audit preserves data provenance. |
| Train | Dedicated Ella route and promotional feature | Ride widget already removed | No train-track markup, scroll listener, station state or keyframes. Rail scenery and selectable travel stickers remain. |
| Team and company | About, MICE, agents, editorial and contact pages | About section, help and enquiry | Retained the local-team section, expanded contact and operator links, added a lower-priority industry album. No invented agency services or copied blog articles. |
| Guest Words | Guest feedback and social proof | Five short snippets linked to the legacy domain | Unified 14-card carousel. Ten full five-star operator records and four unscored archive excerpts. Arrows, keyboard, drag, touch, page dots, progress, source labels and a full-review dialog for complete records. No linked .co badge, traveler segmentation or date buckets. |
| Primary album | Travel imagery and testimonials | No album | A separate two-page scrapbook immediately before Guest Words, one page at phone widths. Ten approved operator travel images, captions, stickers, in-session hearts, thumbnails, swipe/drag, keyboard and enlargement. The imagery is not presented as proof of customer identity. |
| Fairs | Trade enquiries and partner content | Eleven stamp tiles | Compact album of seven operator photographs, stand or event captions, team photography and the eleven original exhibition labels. The photos do not represent all eleven events. |
| Contact | Planning form and quick contacts | Mad-libs postcard and concierge | Preserved dates, two or three stickers, travel preferences, currency, WhatsApp, email and copy actions. Stops persist into the request. Sri Lanka day/night indicates local time rather than agent availability. |
| Footer | Multi-column resources and legal routes | Abbreviated internal links | Four groups restore address, contact, navigation, partner resources, social destinations, policy links and an email request with copyright at the lower right. Newsletter opens a draft rather than claiming a completed subscription. |
| Browser chrome | Brand-specific browser identity | Tuk-tuk favicon | SVG, 16/32/48 PNGs, 180 Apple touch icon, 192/512 manifest icons, theme colour, application name, description and standalone packaging. |

## Local views and actions audited

The page root and #destinations, #tours, #guide, #about, #travelers, #reviews, #fairs and #contact are the local destinations. The mobile menu, light/dark state, photo stack, explorer tabs and pins, route list, price picker, reset, guide mode and month controls, region and destination selection, album and review browsing, modal close and Escape actions, stay preference, theme, language, concierge and postcard share the current application. External policies, social profiles and operator pages retain their own layouts.

## Source and build inventory

| File | Work |
|---|---|
| main.ts | Shared layout, logo use, theme and language state, navigation, stop selection, trip summary, both album mounts and expanded footer |
| journeys.ts | New photo explorer and interactive locator, travel and fair album component, gesture and keyboard controls |
| reviews.ts, reviews.json | Review rendering, score handling, operator attribution, read dialog and merged data |
| journeys.txt, locale.ts | Five-language strings and loader, English Families label |
| style.css | Logos, themes, responsive explorer, galleries, carousel, footer and motion |
| index.html, standalone.cjs | Metadata, icons and offline asset handling |
| check.cjs, touch.cjs | Chrome regression and touch tests |
| sources/brand.cjs | Export helper using the two supplied image paths. Generated assets are checked in, so ordinary builds do not require the clipboard files. |
| sources/import.cjs, sources/legacy.json | Parse the approved operator reviews page and match the original records. To repeat, save the public operator review HTML as sources/operator1.html before running the importer. |
| sources/photos.json, sources/album.json, sources/fairs.json, sources/explorer.json | Legacy URLs and status, operator image source mapping, fair paths and Unsplash IDs |
| sources/benchmark.json, sources/footer-check.json | Sunbird route comparison evidence and operator footer checks |
| ITERATION.md, VERIFICATION.md | Comparison, source register and outstanding verification items |
| dist/, Trip Sri Lanka.html | Rebuilt site bundle and portable standalone HTML |
| Browser previews | 390 and 1440 versions of the homepage, atlas, dark, map, night, reviews, destinations, travelers, fairs and footer plus about.jpg |

New keys in journeys.txt are albumTitle, travelCaptions, fairCaptions, feedback, links, exploring and placeAlt. The existing vibes key changed in English. The new controls also use activities, extras, regions, window, photos, nav, build, feedback, reviewNav, context, summary, plan, fairs, reviews, hotels, sitemap and guide labels. Historic traveler text remains verbatim in English where imported. No additional packages were required.

The existing map.ts, geography.json, climate.json and guide-strings.txt remain the source of the monthly atlas. See AUDIT.md for the original geographic methodology. Its review register describes the previous version and is superseded by VERIFICATION.md.

## New public assets


- public/10.jpg
- public/4.jpg
- public/5.jpg
- public/6.jpg
- public/7.jpg
- public/8.jpg
- public/9.jpg
- public/apple-touch-icon.png
- public/brand.png
- public/fair0.jpg
- public/fair1.webp
- public/fair2.jpg
- public/fair3.jpg
- public/fair4.jpg
- public/fair5.jpg
- public/fair6.jpg
- public/flagship.png
- public/icon-16.png
- public/icon-192.png
- public/icon-32.png
- public/icon-48.png
- public/icon-512.png
- public/icon.svg
- public/site.webmanifest
- public/trip21.webp
- public/trip27.webp
- public/trip28.webp
- public/trip75.webp
- public/trip78.webp
- public/trip80.webp
- public/trip87.webp
- public/trip88.webp
- public/trip94.webp
- public/trip95.webp

## Sunbird public route register

Each row lists one distinct home-linked public path and a sample of observed headings. HTTP 200 records a successful public document response. It does not establish that every interaction on the external page was tested.

| Path | HTTP | Headings or title |
|---|---|---|
| [/tours/](https://sunbirdtours.lk/tours/) | 200 | Our Tours · Or choose a kind of trip · Ayubowan. |
| [/tours/beach-holidays/](https://sunbirdtours.lk/tours/beach-holidays/) | 200 | Sri Lanka Beach Holidays · When are you travelling? · Other tour categories · Ayubowan. |
| [/](https://sunbirdtours.lk/) | 200 | Sri Lanka, planned around you. · Utmost content in tourism. · Start with a route, make it yours. · DESTINATIONS Places our guests love · What our guests say · There is always a sunny si |
| [/tours/safari-wildlife/](https://sunbirdtours.lk/tours/safari-wildlife/) | 200 | Sri Lanka Safari &amp; Wildlife Tours · When are you travelling? · Other tour categories · Ayubowan. |
| [/tours/family-holidays/](https://sunbirdtours.lk/tours/family-holidays/) | 200 | Sri Lanka Family Holidays · When are you travelling? · Other tour categories · Ayubowan. |
| [/tours/culture-heritage/](https://sunbirdtours.lk/tours/culture-heritage/) | 200 | Sri Lanka Culture &amp; Heritage Tours · When are you travelling? · Other tour categories · Ayubowan. |
| [/tours/adventure-hiking/](https://sunbirdtours.lk/tours/adventure-hiking/) | 200 | Sri Lanka Adventure & Hiking Tours · When are you travelling? · Other tour categories · Ayubowan. |
| [/tours/honeymoon-luxury/](https://sunbirdtours.lk/tours/honeymoon-luxury/) | 200 | Sri Lanka Honeymoon & Luxury Tours · When are you travelling? · Other tour categories · Ayubowan. |
| [/tours/ayurveda-wellness/](https://sunbirdtours.lk/tours/ayurveda-wellness/) | 200 | Sri Lanka Ayurveda & Wellness Tours · When are you travelling? · Other tour categories · Ayubowan. |
| [/destinations/](https://sunbirdtours.lk/destinations/) | 200 | Explore Sri Lanka · Where would you like to go? · Region by region · Places that share a story · Not sure where to start? · Ayubowan. |
| [/best-time-to-visit-sri-lanka/](https://sunbirdtours.lk/best-time-to-visit-sri-lanka/) | 200 | Best Time to Visit Sri Lanka · There is always a sunny side · See your days on the island · Sri Lanka, month by month · Ayubowan. |
| [/transport-and-stays/](https://sunbirdtours.lk/transport-and-stays/) | 200 | Comfort Travel · Comfort Travelling at an Affordable Price · Stay Where Luxury Meets Authentic Sri Lankan Charm · Ayubowan. |
| [/blog/](https://sunbirdtours.lk/blog/) | 200 | Blog · Ayubowan. |
| [/about-us/](https://sunbirdtours.lk/about-us/) | 200 | Utmost content in tourism. · Where every journey feels like home · Tea, mist and winding roads · Planning Sri Lanka by hand · Rohana Hettiarachchi · The blue train through the hills · W |
| [/mice/](https://sunbirdtours.lk/mice/) | 200 | MICE – Meetings, Incentives, Conferences & Events · Top Paradise Destinations for MICE · Why Choose Us for Your MICE Events? · Our Services · Let’s Plan Your Next Event · Ayubowan. |
| [/contact-us/](https://sunbirdtours.lk/contact-us/) | 200 | Contact Us · Our Contact Information · Plan Your Trip · Ayubowan. |
| [/adventure-nature-based-tours/](https://sunbirdtours.lk/adventure-nature-based-tours/) | 200 | Adventure, Culture & Nature Escape · Day by day · Journey highlights · Insightful tips · FAQ · Guests who travelled with us · Enquire about the Adventure, Culture & Nature Escape · More |
| [/travel-agents/](https://sunbirdtours.lk/travel-agents/) | 200 | For Travel Agents · Your own team on the ground in Sri Lanka · Become a partner · Talk to us directly · Ayubowan. |
| [/cultural-heritage-tour/](https://sunbirdtours.lk/cultural-heritage-tour/) | 200 | Cultural & Heritage Tour · Day by day · Journey highlights · Insightful tips · FAQ · Guests who travelled with us · Enquire about the Cultural & Heritage Tour · More tours · Ayubowan. |
| [/north-east-cost-tour/](https://sunbirdtours.lk/north-east-cost-tour/) | 200 | North & East Coast Tour · Day by day · Journey highlights · Insightful tips · FAQ · Guests who travelled with us · Enquire about the North & East Coast Tour · More tours · Ayubowan. |
| [/sports-based-tour/](https://sunbirdtours.lk/sports-based-tour/) | 200 | Sports-Based Tour · Day by day · Journey highlights · Insightful tips · FAQ · Guests who travelled with us · Enquire about the Sports-Based Tour · More tours · Ayubowan. |
| [/sustainable-tour-itinerary/](https://sunbirdtours.lk/sustainable-tour-itinerary/) | 200 | Sustainable Tour · Day by day · Journey highlights · 💡 insightful tips for the eco-traveler · FAQ · Guests who travelled with us · Enquire about the Sustainable Tour · More tours · Ayu |
| [/wellness-tour-itinerary/](https://sunbirdtours.lk/wellness-tour-itinerary/) | 200 | Wellness Tour · Day by day · Journey highlights · Insightful tips · FAQ · Guests who travelled with us · Enquire about the Wellness Tour · More tours · Ayubowan. |
| [/destinations/sigiriya/](https://sunbirdtours.lk/destinations/sigiriya/) | 200 | Sigiriya · What to see in Sigiriya · Hidden gems · Good to know · Tours that visit Sigiriya · More in the Cultural Triangle · Ayubowan. |
| [/destinations/nuwara-eliya/](https://sunbirdtours.lk/destinations/nuwara-eliya/) | 200 | Nuwara Eliya · What to see in Nuwara Eliya · Hidden gems · Good to know · Tours that visit Nuwara Eliya · More in the hill country · Ayubowan. |
| [/destinations/ella/](https://sunbirdtours.lk/destinations/ella/) | 200 | Ella · What to see in Ella · Hidden gems · Good to know · Tours that visit Ella · More in the hill country · Ayubowan. |
| [/destinations/yala/](https://sunbirdtours.lk/destinations/yala/) | 200 | Yala · What to see in Yala · Good to know · Tours that visit Yala · More wildlife parks · Ayubowan. |
| [/destinations/mirissa/](https://sunbirdtours.lk/destinations/mirissa/) | 200 | Mirissa · What to see in Mirissa · Hidden gems · Good to know · Tours that visit Mirissa · More along the coast · Ayubowan. |
| [/destinations/galle/](https://sunbirdtours.lk/destinations/galle/) | 200 | Galle · What to see in Galle · Hidden gems · Good to know · Tours that visit Galle · More along the coast · Ayubowan. |
| [/bird-watching-tour/](https://sunbirdtours.lk/bird-watching-tour/) | 200 | Bird Watching Tour · Day by day · Journey highlights · Insightful tips · FAQ · Guests who travelled with us · Enquire about the Bird Watching Tour · More tours · Ayubowan. |
| [/family-tour/](https://sunbirdtours.lk/family-tour/) | 200 | Family Tour · Day by day · Journey highlights · Insightful tips · FAQ · Families who travelled with us · Enquire about the Family Tour · More tours · Ayubowan. |
| [/luxury-bespoke-tour/](https://sunbirdtours.lk/luxury-bespoke-tour/) | 200 | Luxury Bespoke Tour · Day by day · Journey highlights · Insightful tips · FAQ · Couples who travelled with us · Enquire about the Luxury Bespoke Tour · More tours · Ayubowan. |
| [/romantic-central-southern-beaches/](https://sunbirdtours.lk/romantic-central-southern-beaches/) | 200 | Romantic Central &amp; Southern Beaches · Day by day · Journey highlights · Insightful tips · FAQ · Couples who travelled with us · Enquire about the Romantic Central &amp; Southern Bea |
| [/negombo-lagoon-day-tour/](https://sunbirdtours.lk/negombo-lagoon-day-tour/) | 200 | Negombo Lagoon Day Tour · Tour highlights – not to miss! · Things you'll experience · FAQ · Families who travelled with us · Enquire about the Negombo Lagoon Day Tour · More tours · Ayu |
| [/best-time-to-visit-sri-lanka/december/](https://sunbirdtours.lk/best-time-to-visit-sri-lanka/december/) | 200 | Sri Lanka in December · Is December a good time to visit Sri Lanka? · Where the sun is in December · Rain and temperature in December · Where to go in December · What’s on in December · |
| [/ella-train/](https://sunbirdtours.lk/ella-train/) | 200 | Take the train to Ella · Put the train to Ella in your trip |
| [/privacy-policy/](https://sunbirdtours.lk/privacy-policy/) | 200 | Privacy Policy · 01Who we are · 02What we collect · 03Why we use it · 04Who we share it with · 05Sending it abroad · 06How long we keep it · 07Keeping it safe · 08Your rights · 09Childr |
| [/cookie-policy/](https://sunbirdtours.lk/cookie-policy/) | 200 | Cookie Policy · 01Cookies we need · 02Statistics (optional) · 03Ads (optional) · 04Counting visits without cookies · 05Your choice · 06Questions? · Ayubowan. |
| [/booking-terms-conditions/](https://sunbirdtours.lk/booking-terms-conditions/) | 200 | Booking Terms &amp; Conditions · 01Confirmation of booking · 02Tour package inclusions · 03Tour package exclusions · 04Cancellation &amp; refund policy · 05Travel safety &amp; force maj |

## Validation and delivery

TypeScript checking, Vite production build and standalone packaging completed. Chrome tests in check.cjs exercised 390 and 1440 pixel viewports, selected monthly and regional states, booking transfer, internal anchor targets, decoded page images, both themes and all five languages. touch.cjs exercised touch swipe on both albums and reviews and visited each explorer tab and its destination markers in all five languages. The touch checks used a simulated mobile viewport with system dark preference. No real-device test or production deployment was performed.

The ZIP includes sources, data, public assets, reports, tests, the portable HTML and the dist directory. Use npm ci, npm run build, then npm test with Chrome installed. Use node touch.cjs for the additional touch checks. Clipboard originals and downloaded reference HTML are not required at runtime. The icon and review import helpers require their original source inputs only when reimporting.

Generated application entries in dist/assets are index-5txh30un.css, index-DTUDwoWz.js. The web build also contains dist/index.html and copies of the public assets.
