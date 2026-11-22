import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataPath = path.join(root, "lib", "data.ts");
const coversPath = path.join(root, "scripts", "covers.json");
const outDir = path.join(root, "public", "tiktok");
const jsonPath = path.join(root, "lib", "tiktok-data.json");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const dataTs = readFileSync(dataPath, "utf8");
const urls = [
  ...new Set(
    dataTs.match(/https:\/\/www\.tiktok\.com\/@[\w.]+\/video\/\d+/g) ?? []
  ),
];

if (urls.length === 0) {
  console.error("No TikTok URLs found in lib/data.ts");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

// Cover image links collected from the TikTok profile page.
let coverLinks = {};
if (existsSync(coversPath)) {
  try {
    coverLinks = JSON.parse(readFileSync(coversPath, "utf8"));
  } catch {
    console.error("scripts/covers.json is not valid JSON. Paste it again.");
    process.exit(1);
  }
} else {
  console.log("No scripts/covers.json found. Using saved images only.\n");
}

// Anything saved earlier, so a re-run never loses a good image.
let previous = [];
if (existsSync(jsonPath)) {
  try {
    previous = JSON.parse(readFileSync(jsonPath, "utf8"));
  } catch {
    previous = [];
  }
}
const previousById = new Map(previous.map((v) => [v.videoId, v]));

function extFor(contentType) {
  if (contentType.includes("webp")) return "webp";
  if (contentType.includes("png")) return "png";
  return "jpg";
}

// An image you saved by hand: public/tiktok/<videoId>.jpg / .png / .webp
function findLocalCover(videoId) {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    if (existsSync(path.join(outDir, `${videoId}.${ext}`))) {
      return `/tiktok/${videoId}.${ext}`;
    }
  }
  return "";
}

async function downloadImage(link, videoId) {
  const res = await fetch(link, {
    headers: { "User-Agent": UA, Referer: "https://www.tiktok.com/" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) throw new Error(`not an image (${type})`);
  const ext = extFor(type);
  writeFileSync(
    path.join(outDir, `${videoId}.${ext}`),
    Buffer.from(await res.arrayBuffer())
  );
  return `/tiktok/${videoId}.${ext}`;
}

const results = [];

for (const url of urls) {
  const videoId = url.match(/video\/(\d+)/)[1];
  const old = previousById.get(videoId);
  let cover = "";
  let source = "";
  let note = "";

  if (coverLinks[videoId]) {
    try {
      cover = await downloadImage(coverLinks[videoId], videoId);
      source = "downloaded";
    } catch (err) {
      note = `download failed: ${err.message}`;
    }
  } else {
    note = "not in covers.json";
  }

  if (!cover) {
    cover = findLocalCover(videoId);
    if (cover) source = "your saved image";
  }

  if (!cover && old?.cover) {
    cover = old.cover;
    source = "earlier copy";
  }

  results.push({
    url,
    videoId,
    title: old?.title ?? "",
    author: old?.author ?? "kiaramabuza",
    cover,
    coverW: old?.coverW ?? 720,
    coverH: old?.coverH ?? 1280,
  });

  console.log(
    cover
      ? `OK        ${videoId}  (${source})`
      : `NO IMAGE  ${videoId}  (${note || "unknown"})`
  );
}

writeFileSync(jsonPath, JSON.stringify(results, null, 2));

const withImage = results.filter((r) => r.cover).length;
console.log(
  `\nSaved ${results.length} videos to lib/tiktok-data.json, ${withImage} with an image.`
);
if (withImage < results.length) {
  console.log(
    "If a download failed, collect the links again (Step 1) and re-run straight away. The links expire after a while."
  );
}