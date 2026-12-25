import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.join(__dirname, "content-manifest.json");
const statePath = path.join(__dirname, ".content-sync-state.json");
const imagesDir = path.join(__dirname, "assets", "images");

const PROTECTED_IMAGES = new Set([
  "ali-khadar-founder.jpg",
  "masshaw-favicon.png",
  "masshaw-logo-dark.png",
  "masshaw-logo.png",
  "masshaw-og.png",
]);

function getTargetFiles() {
  const targets = [];
  for (const name of fs.readdirSync(__dirname)) {
    if (name.endsWith(".html")) targets.push(path.join(__dirname, name));
  }
  const vendorDir = path.join(__dirname, "scripts", "vendor");
  if (fs.existsSync(vendorDir)) {
    for (const name of fs.readdirSync(vendorDir)) {
      if (name === "cms-overrides.mjs") continue;
      if (name.endsWith(".mjs") || name.endsWith(".js")) targets.push(path.join(vendorDir, name));
    }
  }
  const miscDir = path.join(__dirname, "assets", "misc");
  if (fs.existsSync(miscDir)) {
    for (const name of fs.readdirSync(miscDir)) {
      const full = path.join(miscDir, name);
      if (!fs.statSync(full).isFile()) continue;
      const ext = path.extname(name).toLowerCase();
      if ([".png", ".jpg", ".jpeg", ".woff2", ".mp4", ".svg", ".webp"].includes(ext)) continue;
      targets.push(full);
    }
  }
  return targets;
}

function replaceCategoryNearTitle(text, titleVariants, fromCat, toCat) {
  let out = text;
  for (const title of titleVariants) {
    if (!title) continue;
    let searchFrom = 0;
    while (true) {
      const idx = out.indexOf(title, searchFrom);
      if (idx === -1) break;
      const windowEnd = Math.min(out.length, idx + title.length + 450);
      const slice = out.slice(idx, windowEnd);
      const catPos = slice.indexOf(fromCat);
      if (catPos !== -1) {
        out = out.slice(0, idx + catPos) + toCat + out.slice(idx + catPos + fromCat.length);
        searchFrom = idx + catPos + toCat.length;
      } else {
        searchFrom = idx + title.length;
      }
    }
  }
  return out;
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const state = fs.existsSync(statePath)
  ? JSON.parse(fs.readFileSync(statePath, "utf8"))
  : { cards: [], workCards: [] };

const stateMap = new Map((state.cards || []).map((c) => [c.id, c]));
const workStateMap = new Map((state.workCards || []).map((c) => [c.id, c]));
const targetFiles = getTargetFiles();
const fileContents = new Map(targetFiles.map((f) => [f, fs.readFileSync(f, "utf8")]));

const oldImagesToCheck = new Set();
let totalReplacements = 0;

// Sync Home 3D Hall cards across HTML / vendor / misc
for (const next of manifest.cards || []) {
  const prev = stateMap.get(next.id);
  if (!prev) {
    stateMap.set(next.id, { ...next });
    continue;
  }

  const pairs = [];
  if (prev.image && next.image && prev.image !== next.image) {
    pairs.push([prev.image, next.image]);
    oldImagesToCheck.add(prev.image);
  }
  if (prev.title && next.title && prev.title !== next.title) {
    pairs.push([prev.title, next.title]);
  }
  if (prev.alt && next.alt && prev.alt !== next.alt) {
    pairs.push([prev.alt, next.alt]);
  }

  const categoryChanged = prev.category && next.category && prev.category !== next.category;

  if (pairs.length > 0 || categoryChanged) {
    for (const [filePath, content] of fileContents.entries()) {
      let updated = content;
      for (const [from, to] of pairs) {
        if (updated.includes(from)) {
          updated = updated.split(from).join(to);
          totalReplacements++;
        }
      }
      if (categoryChanged) {
        const beforeCat = updated;
        updated = replaceCategoryNearTitle(updated, [next.title, prev.title], prev.category, next.category);
        if (updated !== beforeCat) totalReplacements++;
      }
      if (updated !== content) {
        fileContents.set(filePath, updated);
      }
    }
    stateMap.set(next.id, { ...next });
  }
}

// Track old images from workCards changes without mutating Home HTML
for (const next of manifest.workCards || []) {
  const prev = workStateMap.get(next.id);
  if (!prev) {
    workStateMap.set(next.id, { ...next });
    continue;
  }
  if (prev.image && next.image && prev.image !== next.image) {
    oldImagesToCheck.add(prev.image);
  }
  workStateMap.set(next.id, { ...next });
}

for (const [filePath, content] of fileContents.entries()) {
  const original = fs.readFileSync(filePath, "utf8");
  if (content !== original) {
    fs.writeFileSync(filePath, content, "utf8");
    console.log("Updated:", path.relative(__dirname, filePath));
  }
}

const activeManifestImages = new Set([
  ...(manifest.cards || []).map((c) => c.image),
  ...(manifest.workCards || []).map((c) => c.image),
]);

for (const oldImg of oldImagesToCheck) {
  if (PROTECTED_IMAGES.has(oldImg) || activeManifestImages.has(oldImg)) continue;
  const oldPath = path.join(imagesDir, oldImg);
  if (!fs.existsSync(oldPath)) continue;

  let stillUsed = false;
  for (const content of fileContents.values()) {
    if (content.includes(oldImg)) {
      stillUsed = true;
      break;
    }
  }
  if (!stillUsed) {
    fs.unlinkSync(oldPath);
    console.log("Removed old asset:", path.join("assets", "images", oldImg));
  }
}

fs.writeFileSync(
  statePath,
  JSON.stringify(
    {
      cards: Array.from(stateMap.values()),
      workCards: Array.from(workStateMap.values()),
    },
    null,
    2
  ) + "\n",
  "utf8"
);

function toOverrideMap(list) {
  const out = {};
  for (const card of list || []) {
    if (card.slug) {
      out[card.slug] = {
        title: card.title,
        category: card.category,
        description: card.description ?? "",
        image: card.image,
        video: card.video || "",
        alt: card.alt || card.title,
        ratio: card.ratio || "",
      };
    }
  }
  return out;
}

const hallOverrides = toOverrideMap(manifest.cards);
const workPageOverrides = toOverrideMap(manifest.workCards);

const overridesJs = `// Auto-generated by sync-content.mjs from content-manifest.json
export const WORK_OVERRIDES = ${JSON.stringify(hallOverrides, null, 2)};

export const WORK_PAGE_OVERRIDES = ${JSON.stringify(workPageOverrides, null, 2)};

const RATIO_ENUMS = {
  "21:9": "GlNqVQHF3",
  "16:9": "DuYXGom2j",
  "4:3": "GlzyPqSMb",
  "1:1": "Y9GfDwLmm",
  "4:5": "pCLmedPVW",
  "3:4": "LP_ocje12",
  "9:16": "QPhavq6fY",
};

const hallCache = new WeakMap();
const workCache = new WeakMap();

function mapRows(rows, overrides, includeDescription, cache) {
  if (!Array.isArray(rows)) return rows;
  const cached = cache.get(rows);
  if (cached) return cached;
  const seenSlugs = new Set();
  const mapped = rows.map((row) => {
    if (!row || typeof row !== "object") return row;
    if (row.kbOrhagx5) seenSlugs.add(row.kbOrhagx5);
    const ov = row.kbOrhagx5 ? overrides[row.kbOrhagx5] : undefined;
    if (!ov) return row;
    const imgPath = \`assets/images/\${ov.image}\`;
    const next = {
      ...row,
      KOiwsPZn7: ov.title,
      KKZ6RVjyc: ov.category,
      DDgYeKk7U: ov.video ? \`assets/videos/\${ov.video}\` : "",
      Zq0UbQTqg: {
        ...(row.Zq0UbQTqg && typeof row.Zq0UbQTqg === "object" ? row.Zq0UbQTqg : {}),
        src: imgPath,
        srcSet: imgPath,
        alt: ov.alt || ov.title,
      },
    };
    if (ov.ratio && RATIO_ENUMS[ov.ratio]) {
      next.QG5Si_vb8 = RATIO_ENUMS[ov.ratio];
    }
    if (includeDescription) {
      next.HlX3VsPjo = ov.description ?? "";
      if (ov.category) {
        next.fnEkrHWPp = [
          {
            id: \`cat-\${row.kbOrhagx5}\`,
            hHwSJ7EBZ: ov.category,
            MAiWnHcn7: "custom",
          },
        ];
      }
    }
    return next;
  });
  if (includeDescription && rows.length > 0) {
    const template = rows[0];
    for (const [slug, ov] of Object.entries(overrides)) {
      if (seenSlugs.has(slug)) continue;
      const imgPath = \`assets/images/\${ov.image}\`;
      mapped.push({
        ...template,
        id: \`custom-\${slug}\`,
        kbOrhagx5: slug,
        KOiwsPZn7: ov.title,
        KKZ6RVjyc: ov.category,
        HlX3VsPjo: ov.description ?? "",
        DDgYeKk7U: ov.video ? \`assets/videos/\${ov.video}\` : "",
        QG5Si_vb8: (ov.ratio && RATIO_ENUMS[ov.ratio]) || RATIO_ENUMS["4:3"],
        Zq0UbQTqg: {
          ...(template.Zq0UbQTqg && typeof template.Zq0UbQTqg === "object" ? template.Zq0UbQTqg : {}),
          src: imgPath,
          srcSet: imgPath,
          alt: ov.alt || ov.title,
        },
        fnEkrHWPp: ov.category
          ? [{ id: \`cat-\${slug}\`, hHwSJ7EBZ: ov.category, MAiWnHcn7: "custom" }]
          : [],
      });
    }
  }
  let result = mapped;
  if (includeDescription) {
    const order = Object.keys(overrides);
    result = mapped
      .filter((r) => r && r.kbOrhagx5 && overrides[r.kbOrhagx5])
      .sort((a, b) => order.indexOf(a.kbOrhagx5) - order.indexOf(b.kbOrhagx5));
  }
  cache.set(rows, result);
  return result;
}

export function applyWorkOverrides(rows) {
  return mapRows(rows, WORK_OVERRIDES, false, hallCache);
}

export function applyWorkPageOverrides(rows) {
  return mapRows(rows, WORK_PAGE_OVERRIDES, true, workCache);
}
`;
fs.writeFileSync(path.join(__dirname, "scripts", "vendor", "cms-overrides.mjs"), overridesJs, "utf8");
console.log(`Sync complete (${totalReplacements} field replacements across files).`);
