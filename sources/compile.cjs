// Run from project root after downloading the inputs listed in AUDIT.md.
const fs = require("node:fs"),
  { PNG } = require("pngjs");
const districtData = JSON.parse(fs.readFileSync("sources/lka.geojson"));
const projection = {
  west: 78.18,
  north: 10.12,
  scale: 128,
  ratio: Math.cos((7.85 * Math.PI) / 180),
};
const { west, north, scale, ratio } = projection;
const districts = districtData.features.map(
  ({ geometry: g, properties: p }) => {
    const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    return {
      name: p.shapeName.replace(" District", ""),
      path: polys
        .flat()
        .map(
          (ring) =>
            "M" +
            ring
              .map(([lon, lat]) =>
                [
                  Math.round((lon - west) * scale * ratio * 10) / 10,
                  Math.round((north - lat) * scale * 10) / 10,
                ].join(","),
              )
              .join(" ") +
            "Z",
        )
        .join(""),
    };
  },
);
const tiles = {};
for (let x of [92, 93])
  for (let y of [60, 61])
    tiles[x + "-" + y] = PNG.sync.read(
      fs.readFileSync("sources/" + x + "-" + y + ".png"),
    );
const terrain = new PNG({ width: 600, height: 580 });
for (let y = 0; y < 580; y++)
  for (let x = 0; x < 600; x++) {
    const lon = west + x / (scale * ratio),
      lat = north - y / scale;
    const u = Math.floor(((lon + 180) / 360) * 32768),
      v = Math.floor(
        (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) * 16384,
      );
    const tile = tiles[(u >> 8) + "-" + (v >> 8)];
    if (!tile) continue;
    const k = ((v % 256) * 256 + (u % 256)) * 4,
      alt = tile.data[k] * 256 + tile.data[k + 1] - 32768;
    terrain.data.set(
      [
        27,
        83,
        55,
        alt > 1500
          ? 170
          : alt > 900
            ? 120
            : alt > 450
              ? 75
              : alt > 200
                ? 33
                : 0,
      ],
      4 * (600 * y + x),
    );
  }
const stations = [227, 338, 339, 340, 341, 342, 343, 345].map((n) => {
  const { cityName, climate } = require("./" + n + ".json").city;
  if (
    climate.datab !== 1961 ||
    climate.datae !== 1990 ||
    climate.climateMonth.length !== 12
  )
    throw Error(cityName);
  return {
    id: n,
    name: cityName,
    months: climate.climateMonth.map(({ minTemp, maxTemp, rainfall }, i) => {
      if (!minTemp || !maxTemp || !rainfall) throw Error(cityName + i);
      return [minTemp, maxTemp, rainfall].map(Number);
    }),
  };
});
// Hambantota, 1961–90. JICA table 2.4 temperatures and DWD 43497 rainfall.
const low = [
  22.8, 23, 23.9, 25, 25.5, 25.2, 24.7, 24.6, 24.5, 24.2, 23.6, 23.3,
];
const high = [
  29.8, 30.2, 30.9, 31.2, 30.7, 30.3, 30.6, 30.1, 29.9, 30, 29.8, 29.6,
];
const rain = [58, 47, 66, 95, 89, 59, 48, 55, 71, 151, 188, 118];
stations.push({
  id: 43497,
  name: "Hambantota",
  months: low.map((v, i) => [v, high[i], rain[i]]),
});
fs.writeFileSync(
  "geography.json",
  JSON.stringify({
    projection,
    districts,
    terrain:
      "data:image/png;base64," + PNG.sync.write(terrain).toString("base64"),
  }),
);
fs.writeFileSync("climate.json", JSON.stringify(stations, null, 2));
