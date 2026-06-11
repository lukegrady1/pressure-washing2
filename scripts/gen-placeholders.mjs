// Generates branded SVG placeholder "photos" into public/img.
// These stand in for real photography until the client supplies assets.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "img");
mkdirSync(OUT, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// A simple "house + ground + sky" scene, tinted by mood.
function scene({ w, h, sky, ground, house, roof, accent, label, sub, dirty }) {
  const grime = dirty
    ? `<g opacity="0.5">
         ${Array.from({ length: 60 })
           .map((_, i) => {
             const x = (i * 53) % w;
             const y = h * 0.45 + ((i * 37) % (h * 0.5));
             const r = 2 + ((i * 13) % 6);
             return `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a3a30"/>`;
           })
           .join("")}
         <rect x="0" y="${h * 0.42}" width="${w}" height="${h * 0.58}" fill="#5a5440" opacity="0.28"/>
       </g>`
    : `<g opacity="0.35">
         ${Array.from({ length: 14 })
           .map((_, i) => {
             const x = w * 0.55 + i * 6;
             return `<line x1="${x}" y1="${h * 0.2}" x2="${x - 40}" y2="${h * 0.6}" stroke="#ffffff" stroke-width="2"/>`;
           })
           .join("")}
       </g>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${sky[0]}"/>
      <stop offset="1" stop-color="${sky[1]}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  <!-- ground -->
  <rect x="0" y="${h * 0.66}" width="${w}" height="${h * 0.34}" fill="${ground}"/>
  <!-- house -->
  <rect x="${w * 0.16}" y="${h * 0.4}" width="${w * 0.5}" height="${h * 0.3}" fill="${house}"/>
  <polygon points="${w * 0.13},${h * 0.4} ${w * 0.41},${h * 0.22} ${w * 0.69},${h * 0.4}" fill="${roof}"/>
  <rect x="${w * 0.22}" y="${h * 0.48}" width="${w * 0.06}" height="${h * 0.09}" fill="${sky[0]}" opacity="0.7"/>
  <rect x="${w * 0.34}" y="${h * 0.55}" width="${w * 0.06}" height="${h * 0.15}" fill="${roof}" opacity="0.8"/>
  <rect x="${w * 0.46}" y="${h * 0.48}" width="${w * 0.06}" height="${h * 0.09}" fill="${sky[0]}" opacity="0.7"/>
  ${grime}
  <!-- label chip -->
  <rect x="${w * 0.04}" y="${h * 0.04}" width="${Math.max(90, label.length * 11)}" height="34" rx="6" fill="${accent}"/>
  <text x="${w * 0.04 + 14}" y="${h * 0.04 + 23}" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#faf8f4" letter-spacing="1">${esc(label)}</text>
  ${sub ? `<text x="${w * 0.04 + 2}" y="${h * 0.04 + 64}" font-family="Arial, sans-serif" font-size="13" fill="#faf8f4" opacity="0.92">${esc(sub)}</text>` : ""}
</svg>`;
}

const CLEAN = {
  sky: ["#bfe0f5", "#eaf4fb"],
  ground: "#c9c2b0",
  house: "#f4f1ea",
  roof: "#6f7884",
  accent: "#1e8e3e",
};
const DIRTY = {
  sky: ["#9fb0ae", "#c2c4b4"],
  ground: "#7d745c",
  house: "#b9b29a",
  roof: "#3f4138",
  accent: "#16181d",
};

function write(name, svg) {
  writeFileSync(join(OUT, name), svg);
  console.log("wrote", name);
}

// Hero — wide bright scene
write(
  "hero.svg",
  scene({ w: 1280, h: 1100, ...CLEAN, label: "HOLDEN, MA", sub: "Pro Pressure Washing", dirty: false }),
);

// Service cards (4:3)
const svc = [
  ["service-house.svg", "HOUSE WASHING"],
  ["service-driveway.svg", "DRIVEWAY & CONCRETE"],
  ["service-deck.svg", "DECK & PATIO"],
  ["service-roof.svg", "ROOF CLEANING"],
];
for (const [file, label] of svc) {
  write(file, scene({ w: 800, h: 600, ...CLEAN, label, dirty: false }));
}

// About / crew
write(
  "crew.svg",
  scene({ w: 1000, h: 800, ...CLEAN, label: "THE CREW", sub: "Licensed & insured", dirty: false }),
);

// OG image (1200x630, ink bg, red wordmark)
write(
  "og.svg",
  `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#16181d"/>
  <rect x="0" y="0" width="1200" height="8" fill="#d8261e"/>
  <text x="80" y="300" font-family="Arial, sans-serif" font-size="92" font-weight="800" letter-spacing="2">
    <tspan fill="#d8261e">PRO</tspan><tspan fill="#faf8f4"> PRESSURE WASHING</tspan>
  </text>
  <text x="84" y="370" font-family="Arial, sans-serif" font-size="34" fill="#c9c4ba">Holden, MA · (508) 736-0089</text>
  <text x="84" y="470" font-family="Arial, sans-serif" font-size="40" font-weight="700" fill="#faf8f4">Your home, looking brand new by dinnertime.</text>
  <rect x="0" y="622" width="1200" height="8" fill="#d8261e"/>
</svg>`,
);

// Before/After pairs for the results gallery.
// category, town
const pairs = [
  ["house", "House Wash — Holden, MA"],
  ["driveway", "Driveway — Rutland, MA"],
  ["deck", "Deck — Sterling, MA"],
  ["roof", "Roof — Princeton, MA"],
  ["house", "House Wash — Paxton, MA"],
  ["driveway", "Walkway — West Boylston, MA"],
  ["deck", "Patio — Boylston, MA"],
  ["roof", "Roof — Shrewsbury, MA"],
];
pairs.forEach(([cat, caption], i) => {
  const n = i + 1;
  write(
    `ba-${cat}-${n}-before.svg`,
    scene({ w: 1000, h: 750, ...DIRTY, label: "BEFORE", sub: caption, dirty: true }),
  );
  write(
    `ba-${cat}-${n}-after.svg`,
    scene({ w: 1000, h: 750, ...CLEAN, label: "AFTER", sub: caption, dirty: false }),
  );
});

console.log("done");
