import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");

function walkFiles(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

export function verifyMobileAudioSafety() {
  const errors = [];
  const srcFiles = walkFiles(SRC_DIR, [".ts", ".tsx"]);

  for (const file of srcFiles) {
    const rel = path.relative(ROOT, file).replace(/\\/g, "/");
    if (rel.startsWith("src/web/")) continue;
    const text = fs.readFileSync(file, "utf8");

    // 1. Disallow legacy Html5Audio import from "remotion"
    const remotionImportRe = /import\s*\{([^}]+)\}\s*from\s*["']remotion["']/g;
    let m;
    while ((m = remotionImportRe.exec(text)) !== null) {
      const specifiers = m[1].split(",").map((s) => s.trim().split(/\s+as\s+/)[0]);
      if (specifiers.includes("Audio")) {
        errors.push(`${rel}: imports legacy Audio from "remotion". Use \`import { Audio } from "@remotion/media";\` to avoid mobile audio distortion.`);
      }
    }

    // 2. Disallow layout="none" (breaks premounting for Audio/Sfx on mobile)
    if (/layout\s*=\s*["']none["']/.test(text)) {
      errors.push(`${rel}: uses layout="none" on <Sequence>, which disables premountFor on mobile. Use \`premountFor={90} style={{ pointerEvents: "none" }}\`.`);
    }

    // 3. Disallow heavy CSS blur filters inside compositions (causes mobile GPU/audio lag)
    if (/backdropFilter\s*:|filter\s*:\s*["'`][^"'`]*blur\(/i.test(text)) {
      errors.push(`${rel}: uses CSS blur()/backdropFilter which causes mobile GPU lag. Use radial gradients or solid rgba() instead.`);
    }
  }

  // 4. Verify Player configuration in src/web/App.tsx
  const appPath = path.join(SRC_DIR, "web", "App.tsx");
  const appText = fs.readFileSync(appPath, "utf8");
  if (!/numberOfSharedAudioTags=\{0\}/.test(appText)) {
    errors.push("src/web/App.tsx: <Player> must set numberOfSharedAudioTags={0} for clean mobile audio.");
  }
  if (!/\bpreservePitch\b/.test(appText)) {
    errors.push("src/web/App.tsx: <Player> must enable preservePitch.");
  }

  // 5. Verify every course in src/web/catalog.ts has valid exports and voiceover MP3s
  const catalogPath = path.join(SRC_DIR, "web", "catalog.ts");
  const catalogText = fs.readFileSync(catalogPath, "utf8");
  const entryRe = /audioFolder:\s*"([^"]+)"[\s\S]*?import\("\.\.\/([^"]+)"\)/g;
  let cm;
  let courseCount = 0;
  while ((cm = entryRe.exec(catalogText)) !== null) {
    courseCount++;
    const audioFolder = cm[1];
    const courseDir = cm[2];
    const indexTs = path.join(SRC_DIR, courseDir, "index.ts");
    if (!fs.existsSync(indexTs)) {
      errors.push(`src/${courseDir}/index.ts: missing barrel export required by src/web/catalog.ts.`);
    }
    const scriptJsonPath = path.join(SRC_DIR, courseDir, "script.json");
    if (fs.existsSync(scriptJsonPath)) {
      const scenes = JSON.parse(fs.readFileSync(scriptJsonPath, "utf8"));
      let missingCount = 0;
      for (const sc of scenes) {
        const lines = Array.isArray(sc.lines) ? sc.lines : [];
        for (let i = 0; i < lines.length; i++) {
          const mp3 = path.join(PUBLIC_DIR, "audio", audioFolder, "vo", `${sc.id}_${String(i).padStart(2, "0")}.mp3`);
          if (!fs.existsSync(mp3) || fs.statSync(mp3).size === 0) {
            missingCount++;
          }
        }
      }
      if (missingCount > 0) {
        errors.push(`public/audio/${audioFolder}/vo: missing or empty ${missingCount} MP3 file(s) referenced by src/${courseDir}/script.json.`);
      }
    }
  }

  if (courseCount === 0) {
    errors.push("src/web/catalog.ts: no courses found in COURSE_CATALOG.");
  }

  if (errors.length > 0) {
    console.error("\n[Mobile Audio Guard Failed]");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(`[Mobile Audio Guard] Verified ${courseCount} courses — @remotion/media, premounting, Player settings, and all VO MP3s OK.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  verifyMobileAudioSafety();
}
