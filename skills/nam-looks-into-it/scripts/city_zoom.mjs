// Fetches everything the globe-to-city zoom (move C1) needs, all public domain:
//   globe.jpg       NASA Blue Marble, equirectangular, for the R3F globe
//   zNN.jpg|png     9:16 satellite frames centered on the city, each half the width of the last
//   place.geojson   Census TIGER city boundary (EPSG:4326)
//   manifest.json   center, level bboxes (EPSG:3857), credits
// Usage: node city_zoom.mjs "Raleigh" NC [outDir=public/map] [endWidthKm=12]

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const FIPS = {
  AL: "01", AK: "02", AZ: "04", AR: "05", CA: "06", CO: "08", CT: "09", DE: "10", DC: "11", FL: "12",
  GA: "13", HI: "15", ID: "16", IL: "17", IN: "18", IA: "19", KS: "20", KY: "21", LA: "22", ME: "23",
  MD: "24", MA: "25", MI: "26", MN: "27", MS: "28", MO: "29", MT: "30", NE: "31", NV: "32", NH: "33",
  NJ: "34", NM: "35", NY: "36", NC: "37", ND: "38", OH: "39", OK: "40", OR: "41", PA: "42", RI: "44",
  SC: "45", SD: "46", TN: "47", TX: "48", UT: "49", VT: "50", VA: "51", WA: "53", WV: "54", WI: "55",
  WY: "56", PR: "72",
};

const [city, st, outDir = "public/map", endKm = "12"] = process.argv.slice(2);
if (!city || !FIPS[st?.toUpperCase()]) {
  console.error('Usage: node city_zoom.mjs "City" ST [outDir] [endWidthKm]');
  process.exit(1);
}

const UA = { "User-Agent": "Mozilla/5.0 (compatible; city-zoom)" };
const TIGER = "https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Places_CouSub_ConCity_SubMCD/MapServer";
const GIBS = "https://gibs.earthdata.nasa.gov/wms";
const USGS = "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export";
const R = 6378137;
const START_KM = 6000; // continent-scale first flat frame; the globe hands off here
const USGS_BELOW_KM = 200; // NASA Blue Marble above; USGS below (it paints black no-data patches at wider scales)
const [W, H] = [2160, 3840]; // 2x a 1080x1920 frame, so each level stays sharp through a 2x zoom

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(60_000) }).catch((e) => e);
    if (res.ok) return res;
    if (attempt === 3) throw new Error(`${res.status ?? res.message} for ${url}`);
  }
}

async function findPlace() {
  // Layer 4: incorporated places; 5: census designated places (unincorporated towns).
  for (const layer of [4, 5]) {
    const q = new URLSearchParams({
      where: `BASENAME='${city.replaceAll("'", "''")}' AND STATE='${FIPS[st.toUpperCase()]}'`,
      outFields: "NAME,BASENAME,GEOID,INTPTLAT,INTPTLON",
      returnGeometry: "true",
      outSR: "4326",
      geometryPrecision: "5",
      f: "geojson",
    });
    const fc = await (await get(`${TIGER}/${layer}/query?${q}`)).json();
    if (fc.features?.length) {
      if (fc.features.length > 1) console.warn(`${fc.features.length} matches, using ${fc.features[0].properties.NAME}`);
      return fc.features[0];
    }
  }
  throw new Error(`No Census place named "${city}" in ${st}`);
}

const toMercator = (lat, lon) => [
  R * (lon * Math.PI) / 180,
  R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)),
];

const place = await findPlace();
const lat = Number(place.properties.INTPTLAT);
const lon = Number(place.properties.INTPTLON);
const [cx, cy] = toMercator(lat, lon);
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "place.geojson"), JSON.stringify(place));

const globe = `${GIBS}/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=BlueMarble_ShadedRelief_Bathymetry&STYLES=&CRS=EPSG:4326&BBOX=-90,-180,90,180&WIDTH=4096&HEIGHT=2048&FORMAT=image/jpeg`;
await writeFile(join(outDir, "globe.jpg"), Buffer.from(await (await get(globe)).arrayBuffer()));

// Widths are in Web Mercator meters (projected, wider than ground distance away from the equator).
const levels = [];
for (let km = START_KM, i = 0; km >= Number(endKm); km /= 2, i++) {
  const w = km * 1000;
  const h = (w * H) / W;
  const bbox = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
  const source = km >= USGS_BELOW_KM ? "nasa" : "usgs";
  const url =
    source === "nasa"
      ? `${GIBS}/epsg3857/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=BlueMarble_ShadedRelief_Bathymetry&STYLES=&CRS=EPSG:3857&BBOX=${bbox.join(",")}&WIDTH=${W}&HEIGHT=${H}&FORMAT=image/jpeg`
      : `${USGS}?bbox=${bbox.join(",")}&bboxSR=3857&imageSR=3857&size=${W},${H}&format=png32&transparent=true&f=image`;
  // USGS has no-data holes (open ocean, some edges); transparent PNG lets the coarser level show through.
  const file = `z${String(i).padStart(2, "0")}.${source === "nasa" ? "jpg" : "png"}`;
  await writeFile(join(outDir, file), Buffer.from(await (await get(url)).arrayBuffer()));
  levels.push({ file, widthMeters: w, bbox, source });
  console.log(`${file}  ${Math.round(km)} km  ${source}`);
}

const manifest = {
  name: place.properties.NAME,
  geoid: place.properties.GEOID,
  lat,
  lon,
  center3857: [cx, cy],
  frame: [W, H],
  levels,
  credits: "Imagery: NASA Blue Marble, USGS The National Map. Boundary: U.S. Census Bureau TIGER.",
};
await writeFile(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`${manifest.name}: ${levels.length} levels -> ${outDir}`);
