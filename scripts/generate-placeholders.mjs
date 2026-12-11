/**
 * Generates stand-in artwork for the five "Painted Rooms" works.
 *
 * These are NOT the artist's paintings. They are flat-colour compositions built
 * from the palettes and motifs described in docs/UI-UX-Analysis.md so the site
 * can be built, tested and reviewed before the real photographs arrive.
 *
 * To use the real paintings: drop your files at the paths listed in
 * content/works.ts (public/works/<slug>/cover.png, detail-1.png, detail-2.png),
 * then run `bun run prepare`. Nothing else needs to change.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const INK = "#14110F";
const CREAM = "#F6F1E3";
const CRIMSON = "#D61F3A";
const GOLD = "#C79A3B";
const BLUSH = "#E9A0A8";

const stroke = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/** A stylised frontal figure used in several works. */
function figure({ cx, cy, r, face, hair, dress, cheeks = BLUSH, collar = null }) {
  return `
    <g>
      <path d="M${cx - r * 1.5} ${cy + r * 3.4} q${r * 0.2} ${-r * 1.7} ${r * 1.5} ${-r * 1.8} q${r * 1.3} .1 ${r * 1.5} ${r * 1.8} Z"
            fill="${dress}" ${stroke(5)} />
      ${collar ? `<path d="M${cx - r * 1.5} ${cy + r * 1.65} q${r * 1.5} ${r * 0.55} ${r * 3} 0" fill="none" stroke="${collar}" stroke-width="${r * 0.22}" />` : ""}
      <path d="M${cx - r * 1.08} ${cy - r * 0.5} q0 ${-r * 1.5} ${r * 1.08} ${-r * 1.6} q${r * 1.08} .1 ${r * 1.08} ${r * 1.6} q0 ${r * 1.3} ${-r * 1.08} ${r * 1.45} q${-r * 1.08} ${-r * 0.15} ${-r * 1.08} ${-r * 1.45} Z"
            fill="${hair}" ${stroke(5)} />
      <ellipse cx="${cx}" cy="${cy}" rx="${r * 0.86}" ry="${r * 0.95}" fill="${face}" ${stroke(5)} />
      <path d="M${cx - r * 0.86} ${cy - r * 0.15} q${r * 0.4} ${-r * 0.55} ${r * 0.86} ${-r * 0.2}" fill="none" stroke="${INK}" stroke-width="${r * 0.16}" />
      <path d="M${cx + r * 0.86} ${cy - r * 0.15} q${-r * 0.4} ${-r * 0.55} ${-r * 0.86} ${-r * 0.2}" fill="none" stroke="${INK}" stroke-width="${r * 0.16}" />
      <circle cx="${cx - r * 0.36}" cy="${cy + r * 0.18}" r="${r * 0.2}" fill="${cheeks}" />
      <circle cx="${cx + r * 0.36}" cy="${cy + r * 0.18}" r="${r * 0.2}" fill="${cheeks}" />
      <path d="M${cx - r * 0.2} ${cy + r * 0.55} q${r * 0.2} ${r * 0.16} ${r * 0.4} 0" fill="none" stroke="${INK}" stroke-width="${r * 0.1}" />
    </g>`;
}

function heart(cx, cy, s, fill, sw = 4) {
  return `<path d="M${cx} ${cy + s} C${cx - s * 1.6} ${cy - s * 0.4} ${cx - s * 0.9} ${cy - s * 1.7} ${cx} ${cy - s * 0.7} C${cx + s * 0.9} ${cy - s * 1.7} ${cx + s * 1.6} ${cy - s * 0.4} ${cx} ${cy + s} Z" fill="${fill}" ${sw ? `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"` : ""} />`;
}

const works = {
  // 5:4 landscape, streaky green ground, beam, girl, birds
  iqra: () => {
    const W = 1600, H = 1280;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#A9DDA4"/><stop offset=".55" stop-color="#6BBF7A"/><stop offset="1" stop-color="#3F9A55"/>
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#A9C6E8"/><stop offset="1" stop-color="#A9C6E8" stop-opacity=".35"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
      ${Array.from({ length: 26 }, (_, i) => `<rect x="0" y="${i * 50}" width="${W}" height="14" fill="#F6F1E3" opacity=".07"/>`).join("")}
      <path d="M700 0 L900 0 L880 620 L760 620 Z" fill="url(#beam)" stroke="#5B86C2" stroke-width="5"/>
      <g opacity=".55" fill="#5B86C2">
        ${Array.from({ length: 14 }, (_, i) => `<circle cx="${760 + ((i * 97) % 120)}" cy="${80 + i * 34}" r="6"/>`).join("")}
      </g>
      <path d="M240 1210 q160 -230 320 -250" fill="none" stroke="#5A2418" stroke-width="26" stroke-linecap="round"/>
      <path d="M1360 1210 q-160 -230 -320 -250" fill="none" stroke="#5A2418" stroke-width="26" stroke-linecap="round"/>
      ${[["#3F9A55", 300, 980], ["#3F9A55", 1300, 980]].map(([, x, y]) => `<ellipse cx="${x}" cy="${y}" rx="70" ry="46" fill="${CREAM}" ${stroke(5)}/><path d="M${x - 20} ${y} h40" stroke="${INK}" stroke-width="5"/><path d="M${x + 62} ${y - 6} l26 6 -26 10 Z" fill="#F28C28" ${stroke(3)}/>`).join("")}
      ${heart(300, 1060, 16, GOLD, 3)}${heart(1300, 1060, 16, GOLD, 3)}
      ${figure({ cx: 800, cy: 700, r: 150, face: "#D2AE2C", hair: "#5A2418", dress: CREAM })}
      ${[ [-120, 0], [120, 0], [-160, 40], [160, 40] ].map(([dx, dy]) => `<path d="M${800 + dx} ${700 + dy} l-40 24 l40 24" fill="none" stroke="${GOLD}" stroke-width="6"/>`).join("")}
      <rect x="742" y="900" width="116" height="84" rx="8" fill="#D98A92" ${stroke(5)}/>
      <path d="M842 900 v84" stroke="${GOLD}" stroke-width="10"/>
      ${heart(800, 980, 13, CRIMSON, 3)}
    </svg>`;
  },

  // 3:4 portrait, charcoal ground, rainbow, girl among monsters
  "perfect-depression": () => {
    const W = 1200, H = 1600;
    const monster = (x, y, r, c) => `
      <g>
        <path d="M${x - r} ${y + r * 0.9} q${r * 0.2} ${-r * 1.8} ${r} ${-r * 1.8} q${r * 0.8} 0 ${r} ${r * 1.8} Z" fill="${c}" ${stroke(6)}/>
        <circle cx="${x - r * 0.35}" cy="${y + r * 0.1}" r="${r * 0.22}" fill="${CREAM}"/>
        <circle cx="${x + r * 0.35}" cy="${y + r * 0.1}" r="${r * 0.22}" fill="${CREAM}"/>
        <circle cx="${x - r * 0.35}" cy="${y + r * 0.1}" r="${r * 0.1}" fill="${INK}"/>
        <circle cx="${x + r * 0.35}" cy="${y + r * 0.1}" r="${r * 0.1}" fill="${INK}"/>
        <path d="M${x - r * 0.8} ${y - r * 1.1} l${r * 0.3} ${-r * 0.6} l${r * 0.3} ${r * 0.5}" fill="${c}" ${stroke(6)}/>
        <path d="M${x + r * 0.8} ${y - r * 1.1} l${-r * 0.3} ${-r * 0.6} l${-r * 0.3} ${r * 0.5}" fill="${c}" ${stroke(6)}/>
      </g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <rect width="${W}" height="${H}" fill="#3B3E40"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 137) % W}" cy="${(i * 233) % H}" r="2" fill="${CREAM}" opacity=".18"/>`).join("")}
      <g fill="none" stroke-width="34">
        <path d="M180 640 a420 420 0 0 1 840 0" stroke="#F5E62E"/>
        <path d="M220 640 a380 380 0 0 1 760 0" stroke="#4AA3D8"/>
        <path d="M260 640 a340 340 0 0 1 680 0" stroke="#D61F3A"/>
        <path d="M300 640 a300 300 0 0 1 600 0" stroke="#6BBF7A"/>
      </g>
      ${monster(150, 900, 90, "#C77DB5")}
      ${monster(1050, 900, 90, "#F28C28")}
      ${monster(120, 1220, 80, "#2E9E87")}
      ${monster(1080, 1220, 80, "#4AA3D8")}
      ${monster(330, 1420, 70, "#E8731F")}
      ${monster(870, 1420, 70, "#A24A9A")}
      ${heart(300, 720, 26, CRIMSON, 5)}${heart(900, 720, 26, CRIMSON, 5)}
      ${figure({ cx: 600, cy: 800, r: 150, face: "#EBDD8F", hair: "#7A1A12", dress: "#C9CACA" })}
      ${Array.from({ length: 16 }, (_, i) => `<circle cx="${520 + (i % 4) * 54}" cy="${700 + Math.floor(i / 4) * 42}" r="7" fill="${CRIMSON}"/>`).join("")}
      <path d="M540 880 l30 14 l30 -14 l30 14 l30 -14" fill="none" stroke="${GOLD}" stroke-width="9"/>
      <path d="M556 842 q-8 26 4 44" fill="none" stroke="#4AA3D8" stroke-width="9"/>
      <path d="M644 842 q8 26 -4 44" fill="none" stroke="#4AA3D8" stroke-width="9"/>
      <path d="M600 640 v90" stroke="${CREAM}" stroke-width="3"/>
      <ellipse cx="600" cy="620" rx="46" ry="56" fill="${CRIMSON}" ${stroke(5)}/>
    </svg>`;
  },

  // 1:1 patchwork panels + split face
  union: () => {
    const W = 1400, H = 1400;
    const heartTile = (x, y, s, bg, fg) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${bg}"/>${heart(x + s / 2, y + s / 2, s * 0.22, fg, 4)}${[0.18, 0.82].map((f) => `<circle cx="${x + s * f}" cy="${y + s * (f === 0.18 ? 0.16 : 0.84)}" r="${s * 0.035}" fill="${CREAM}"/>`).join("")}`;
    const dotsTile = (x, y, s, bg, fg) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${bg}"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${x + s * (0.2 + (i % 3) * 0.3)}" cy="${y + s * (0.2 + Math.floor(i / 3) * 0.3)}" r="${s * 0.05}" fill="${fg}"/>`).join("")}`;
    const zig = (x, y, s, bg, fg) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${bg}"/><path d="M${x + s * 0.4} ${y + s * 0.15} l${-s * 0.18} ${s * 0.35} h${s * 0.12} l${-s * 0.14} ${s * 0.35} l${s * 0.3} ${-s * 0.45} h${-s * 0.12} Z" fill="${fg}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <rect width="${W}" height="${H}" fill="#A24A9A"/>
      ${heartTile(0, 0, 200, "#A24A9A", CRIMSON)}
      ${dotsTile(200, 0, 200, "#D61F3A", CREAM)}
      ${zig(400, 0, 200, "#3B3E40", CREAM)}
      ${dotsTile(600, 0, 200, "#2E9E87", "#7A1A12")}
      ${zig(800, 0, 200, "#2E9E87", "#7A1A12")}
      ${heartTile(1000, 0, 200, "#A24A9A", CRIMSON)}
      ${dotsTile(1200, 0, 200, "#4AA3D8", INK)}
      ${dotsTile(0, 200, 200, "#4AA3D8", INK)}
      ${zig(0, 400, 200, "#3B3E40", CREAM)}
      ${heartTile(0, 600, 200, "#A24A9A", CRIMSON)}
      ${dotsTile(0, 800, 200, "#D61F3A", CREAM)}
      ${zig(0, 1000, 200, "#3B3E40", CREAM)}
      ${dotsTile(0, 1200, 200, "#4AA3D8", INK)}
      ${dotsTile(1200, 200, 200, "#2E9E87", "#7A1A12")}
      ${heartTile(1200, 400, 200, "#A24A9A", CRIMSON)}
      ${zig(1200, 600, 200, "#3B3E40", CREAM)}
      ${dotsTile(1200, 800, 200, "#D61F3A", CREAM)}
      ${heartTile(1200, 1000, 200, "#A24A9A", CRIMSON)}
      ${dotsTile(1200, 1200, 200, "#4AA3D8", INK)}
      ${dotsTile(400, 1200, 200, "#2E9E87", "#7A1A12")}
      ${zig(700, 1200, 200, "#3B3E40", CREAM)}
      ${heartTile(1000, 1200, 200, "#A24A9A", CRIMSON)}
      <g>
        <path d="M420 300 h280 v800 h-280 Z" fill="#EBDD8F" ${stroke(8)}/>
        <path d="M700 300 h280 v800 h-280 Z" fill="#4C8FBF" ${stroke(8)}/>
        <circle cx="590" cy="690" r="92" fill="${CREAM}" ${stroke(8)}/>
        <circle cx="590" cy="690" r="40" fill="#5A2418"/>
        <path d="M470 600 q60 -70 140 -40" fill="none" stroke="${INK}" stroke-width="18"/>
        <path d="M760 700 q50 -40 100 0" fill="none" stroke="${INK}" stroke-width="14"/>
        <path d="M780 780 q40 30 80 0" fill="none" stroke="${CRIMSON}" stroke-width="18"/>
        <path d="M420 300 q140 -80 280 0" fill="${INK}"/>
        <path d="M700 300 q140 -80 280 0" fill="#7A1A12"/>
        ${heart(900, 860, 22, CRIMSON, 5)}
      </g>
    </svg>`;
  },

  // 5:8 tall, ray burst, faces at edges
  liberation: () => {
    const W = 1250, H = 2000, cx = W / 2, cy = 1300;
    const bands = ["#D98A92", "#F28C28", "#EBDD8F", "#A8E0D0", "#4AA3D8", "#C77DB5", "#4AA3D8", "#A8E0D0", "#EBDD8F", "#F28C28", "#D98A92"];
    const rays = bands.map((c, i) => {
      const a0 = Math.PI + (i * Math.PI) / bands.length;
      const a1 = Math.PI + ((i + 1) * Math.PI) / bands.length;
      const R = 1900;
      return `<path d="M${cx} ${cy} L${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} L${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R} Z" fill="${c}"/>`;
    }).join("");
    const face = (x, y, r, skin, eye) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${skin}" ${stroke(6)}/><circle cx="${x}" cy="${y}" r="${r * 0.52}" fill="${eye}" ${stroke(4)}/><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="${INK}"/></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <rect width="${W}" height="${H}" fill="${CREAM}"/>
      ${rays}
      ${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 211) % W}" cy="${(i * 307) % 1300}" r="5" fill="${CREAM}" opacity=".9"/>`).join("")}
      ${face(60, 260, 150, "#EBDD8F", "#4AA3D8")}
      ${face(1190, 260, 150, "#A8E0D0", "#6BBF7A")}
      ${face(20, 700, 130, "#D98A92", "#D61F3A")}
      ${face(1230, 700, 130, "#EBDD8F", "#4AA3D8")}
      ${face(180, 60, 120, "#4C8FBF", CREAM)}
      ${face(1070, 60, 120, "#E9A0A8", "#4AA3D8")}
      <rect x="0" y="1300" width="${W / 2}" height="700" fill="#7A1A12"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect x="40" y="${1360 + i * 60}" width="${W / 2 - 80}" height="6" fill="${GOLD}"/>`).join("")}
      <rect x="${W / 2}" y="1300" width="${W / 2}" height="700" fill="#D61F3A"/>
      ${Array.from({ length: 12 }, (_, i) => `<g><circle cx="${760 + (i % 3) * 150}" cy="${1380 + Math.floor(i / 3) * 150}" r="46" fill="#1E3FA0" ${stroke(4)}/><circle cx="${760 + (i % 3) * 150}" cy="${1380 + Math.floor(i / 3) * 150}" r="18" fill="${CREAM}"/></g>`).join("")}
      <g>
        <path d="M${cx - 80} 1260 q-40 -120 40 -150" fill="none" stroke="${GOLD}" stroke-width="16"/>
        <circle cx="${cx}" cy="1010" r="46" fill="#4AA3D8" ${stroke(5)}/>
        <path d="M${cx - 18} 1010 q18 -22 36 0 q-18 22 -36 0" fill="none" stroke="${INK}" stroke-width="5"/>
        ${figure({ cx, cy: 1160, r: 110, face: "#D2AE2C", hair: "#C79A3B", dress: "#1B2F7A" })}
      </g>
    </svg>`;
  },

  // 5:4 landscape, grey brushed ground, flame aura
  passion: () => {
    const W = 1600, H = 1280;
    const flame = (s, fill) => `<path transform="translate(800 640) scale(${s}) translate(-100 -130)" d="M100 0 C130 40 190 90 190 170 C190 230 150 260 100 260 C50 260 10 230 10 170 C10 90 70 40 100 0Z" fill="${fill}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <rect width="${W}" height="${H}" fill="#8E9092"/>
      ${Array.from({ length: 30 }, (_, i) => `<rect x="0" y="${i * 44}" width="${W}" height="9" fill="${CREAM}" opacity=".08"/>`).join("")}
      ${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 173) % W}" cy="${(i * 293) % H}" r="${4 + (i % 4) * 2}" fill="${GOLD}" opacity=".5"/>`).join("")}
      ${flame(1.0, "#B3121F")}
      ${flame(0.86, "#E8731F")}
      ${flame(0.72, "#F28C28")}
      ${flame(0.58, "#D9992B")}
      ${figure({ cx: 800, cy: 640, r: 118, face: "#F5E62E", hair: "#5A2418", dress: CREAM, collar: "#2E9E87" })}
      <path d="M640 720 q40 -40 60 -10" fill="none" stroke="${CREAM}" stroke-width="26" stroke-linecap="round"/>
      <path d="M960 720 q-40 -40 -60 -10" fill="none" stroke="${CREAM}" stroke-width="26" stroke-linecap="round"/>
      <rect x="690" y="880" width="220" height="16" fill="#2E9E87"/>
      ${heart(1300, 300, 18, GOLD, 3)}
    </svg>`;
  },
};

const SIZES = {
  iqra: [1600, 1280],
  "perfect-depression": [1200, 1600],
  union: [1400, 1400],
  liberation: [1250, 2000],
  passion: [1600, 1280],
};

for (const [slug, build] of Object.entries(works)) {
  const dir = `public/works/${slug}`;
  await mkdir(dir, { recursive: true });
  const svg = Buffer.from(build());
  const [w, h] = SIZES[slug];

  await sharp(svg).resize(w).png({ compressionLevel: 9 }).toFile(`${dir}/cover.png`);

  // Two close-ups, cropped from a high-resolution render.
  const big = await sharp(svg).resize(2400).png().toBuffer();
  const meta = await sharp(big).metadata();
  const bw = meta.width ?? w;
  const bh = meta.height ?? h;

  const crop1 = Math.round(Math.min(bw, bh) * 0.42);
  await sharp(big)
    .extract({ left: Math.round(bw * 0.29), top: Math.round(bh * 0.3), width: crop1, height: crop1 })
    .resize(900, 900, { fit: "cover" })
    .png({ compressionLevel: 9 })
    .toFile(`${dir}/detail-1.png`);

  const crop2w = Math.round(Math.min(bw, bh * 0.8) * 0.5);
  const crop2h = Math.round(crop2w * 1.25);
  await sharp(big)
    .extract({
      left: Math.max(0, Math.round(bw * 0.5 - crop2w * 0.5)),
      top: Math.max(0, Math.round(bh * 0.18)),
      width: Math.min(crop2w, bw),
      height: Math.min(crop2h, bh),
    })
    .resize(800, 1000, { fit: "cover" })
    .png({ compressionLevel: 9 })
    .toFile(`${dir}/detail-2.png`);

  console.log(`✔ ${slug}: cover ${w}×${h}, detail-1 900×900, detail-2 800×1000`);
}

// Canvas noise tile (used at 6% opacity by body::after).
const noise = Buffer.alloc(256 * 256 * 4);
for (let i = 0; i < noise.length; i += 4) {
  const v = 120 + Math.floor(Math.random() * 60);
  noise[i] = v;
  noise[i + 1] = v;
  noise[i + 2] = v;
  noise[i + 3] = 26;
}
await mkdir("public/textures", { recursive: true });
await sharp(noise, { raw: { width: 256, height: 256, channels: 4 } })
  .png({ compressionLevel: 9, palette: true })
  .toFile("public/textures/canvas-noise.png");
console.log("✔ public/textures/canvas-noise.png");
