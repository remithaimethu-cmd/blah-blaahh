# Trip Sri Lanka | Guide and Guest Words audit

## Guest Words

All five cards were matched to names, years and wording in **Client Testimonials** on the [legacy Trip Sri Lanka homepage](https://www.tripsrilanka.co/). The site lists the same +94 77 350 7005 contact as the brief. The indexed public page was readable. A direct automated HTML request returned HTTP 403, so source badges point to the original homepage and do not imply live review syncing.

| Published name | Year | Trip context from the entry | Verification |
| --- | --- | --- | --- |
| Kavetha Velusamy | 2023 | Four weeks with children and elderly parents | Legacy entry matched |
| Indran Indrakumaran | 2023 | One-month holiday | Legacy entry matched |
| Abdul Qadir Zohair | 2023 | Honeymoon itinerary | Legacy entry matched |
| Dhammi dela | 2022 | Flight seat arrangements | Legacy entry matched, flight service only |
| Stephen Bolger | 2022 | Guided July holiday with Athula | Legacy entry matched |

The quoted snippets are verbatim English fragments. The accompanying descriptions and trip labels are editorial summaries. The legacy text mentions Serene Vacations in several entries. Publication on the old site establishes provenance only. Individual identities and bookings have not been independently authenticated.

**Import needed for each of the five** — no individual rating or country was established. Both fields remain null in reviews.json. No platform verification, stars, flags or aggregate score are inferred. The archive at [tripsrilanka.lk](https://tripsrilanka.lk/testimonial/) uses different contact details. Its entries are excluded pending confirmation of business identity. No matching platform export was available from the connected files searched.

For additional entries, match the listing to the business, collect the review permalink, public display name, verbatim excerpt, date, published country if available, numeric rating and scale if published, trip context and permission to republish. Check for duplicates across Google, Tripadvisor, Viator and GetYourGuide. Use only documented five-point ratings in the current schema. Add a matching summary and context in all five languages in guide-strings.txt, keeping the same order. Rebuild to update both dist and the offline file. The feed has no runtime dependence on an external API.

## Map and seasonal data

- [geoBoundaries gbOpen LKA ADM2](https://www.geoboundaries.org/api/current/gbOpen/LKA/ADM2/) supplied 25 district polygons and islands. The snapshot is LKA-ADM2-46371173, representing 2017, sourced from OpenStreetMap and Wambacher. See sources/geo.json for the immutable URL. The boundary data and derived district paths are available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) with [OpenStreetMap attribution](https://www.openstreetmap.org/copyright).
- sources/compile.cjs projects longitude and latitude onto a 600 × 580 grid with an equirectangular projection at 7.85° N. The island, highlands and pin anchors share this transform. Labels sit outside the coastline with leader lines. The five colour groups are editorial travel areas based on whole districts, not official climate or park boundaries. Pin locations are approximate visitor landmarks.
- [Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) supplied Terrarium zoom 7 tiles 92–93 / 60–61. Shading levels mark elevations above 200, 450, 900 and 1,500 metres. This is a travel overview, unsuitable for navigation.
- [WMO World Weather Information Service](https://worldweather.wmo.int/en/city.html?cityId=340) and Sri Lanka’s National Meteorological Centre provided the 1961–1990 climate tables. The inputs follow https://worldweather.wmo.int/en/json/340_en.json with city IDs 227, 338, 339, 340, 341, 342, 343 and 345. Only climate normals are used. Hambantota uses [JICA table 2.4](https://openjicareport.jica.go.jp/pdf/11720414_02.pdf#page=9) for daily minima and maxima and [DWD station 43497](https://www.dwd.de/DWD/klima/beratung/ak/ak_434970_di.pdf) for precipitation over the same period.
- Station pairs are Galle for Galle and Mirissa, Hambantota for Yala, Colombo for Colombo, Trincomalee for Nilaveli, Batticaloa for Arugam Bay, Anuradhapura for the three Cultural Triangle sites, and their namesake stations for Jaffna, Kandy and Nuwara Eliya. Values are rounded daily mean lows and highs and average monthly precipitation. Individual beaches, parks and highland trails can differ materially from these historical station readings.
- [Sri Lanka Tourism seasonal overview](https://www.srilanka.travel/weather-climate), [coasts](https://www.srilanka.travel/what-to-do/pristine-beach-holidays), [Arugam Bay](https://www.srilanka.travel/attractions/arugam-bay) and [Mirissa](https://www.srilanka.travel/attractions/whale-watching-in-mirissa) informed the seasonal guidance. The activity windows are editorial recommendations. Planning hints use rainfall below 100, 100–199 or at least 200 mm per month. They are not operational forecasts. Confirm daily swell, sailing availability, park closures, guides and sightings locally.

## File inventory

| Path | Change |
| --- | --- |
| main.ts | Updated guide and review mounting, shared state, map actions and seasonal postcard handoff |
| map.ts | Replaced the hand-drawn outline and three-pin rotation with projection, district groups, sites, inspector and view switching |
| geography.json | Added derived district paths, projection and elevation raster |
| climate.json | Added nine station series, 108 monthly records |
| reviews.ts, reviews.json | Added carousel and five legacy records |
| locale.ts, guide-strings.txt | Removed the sample review text and added multilingual guide and carousel copy |
| style.css | Updated map, inspector, touch targets, review layout, motion and theme rules |
| tsconfig.json | Enabled JSON imports |
| check.cjs | Updated browser regression checks |
| sources/compile.cjs | Reproducible climate and cartographic processing |
| sources/geo.json, sources/lka.geojson, sources/cities.txt | Source metadata, geometry and WMO station directory |
| sources/227.json, 338.json, 339.json, 340.json, 341.json, 342.json, 343.json, 345.json | Raw WMO responses in sources |
| sources/92-60.png, 92-61.png, 93-60.png, 93-61.png | Original terrain tiles in sources |
| AUDIT.md | Review register, sources, limitations and change list |
| dist/, Trip Sri Lanka.html | Rebuilt Vite output and standalone file |
| 390.jpg, 1440.jpg, 390dark.jpg, 1440dark.jpg, 390map.jpg, 1440map.jpg, about.jpg | Refreshed browser captures |
| 390atlas.jpg, 1440atlas.jpg, 390night.jpg, 1440night.jpg, 390reviews.jpg, 1440reviews.jpg | New browser captures |

Run node sources/compile.cjs to regenerate the two map data files. Run npm run build to type-check and package the site, then npm test with Chrome installed. No additional runtime dependencies were introduced.

Before publication, obtain any missing country and rating data directly from the operator, review the four non-English translations, and confirm seasonal recommendations with local guides. Historic reviews stay in their original language. No message was sent and no production site was modified.
