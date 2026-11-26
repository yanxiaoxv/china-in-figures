// main.ts — the hand-in program for the "China in Figures" entry to
// make.fun's best-national-statistics-site-20261126-0539 bounty.
//
// The site itself is the plain static files of app/ (open app/index.html in
// a browser; `node serve.ts` serves it locally). This program packages the
// entry: it checks app/ and screenshots/ against the competition's caps,
// copies both into the output directory, and writes dossier.json there —
// the summary the judges read — using the kit's vendored library in
// vendor/makefun-frontend.ts. That file is the kit's own and is left
// exactly as shipped: the scorer rebuilds the dossier with its copy and
// compares byte for byte.
//
// Where the output goes: /output inside the grader; anywhere else, the
// MAKEFUN_OUTPUT_DIR environment variable names the directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The competition's caps, mirrored here so a bad entry fails loudly at
// hand-in time instead of at the gate.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Count files and bytes under a directory, recursively.
function survey(dir: string): { files: number; bytes: number } {
  let files = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = survey(path);
      files += sub.files;
      bytes += sub.bytes;
    } else if (entry.isFile()) {
      files += 1;
      bytes += statSync(path).size;
    }
  }
  return { files, bytes };
}

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// --- Check app/ ------------------------------------------------------------
const appDir = join(here, 'app');
if (!existsSync(join(appDir, 'index.html'))) fail('app/index.html is missing');
const appSurvey = survey(appDir);
if (appSurvey.files > CAPS.app_max_files) {
  fail(`app/ holds ${appSurvey.files} files, over the ${CAPS.app_max_files} cap`);
}
if (appSurvey.bytes > CAPS.app_max_bytes) {
  fail(`app/ totals ${appSurvey.bytes} bytes, over the ${CAPS.app_max_bytes} cap`);
}

// --- Check screenshots/ ------------------------------------------------------
const shotsDir = join(here, 'screenshots');
const shotNames = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name)).sort()
  : [];
if (shotNames.length > CAPS.screenshots.max) {
  fail(`${shotNames.length} screenshots, over the ${CAPS.screenshots.max} cap`);
}
for (const name of shotNames) {
  const size = statSync(join(shotsDir, name)).size;
  if (size > CAPS.screenshots.max_bytes) {
    fail(`screenshots/${name} is ${size} bytes, over the ${CAPS.screenshots.max_bytes} cap`);
  }
}

// --- Copy the entry into the output directory --------------------------------
mkdirSync(outDir, { recursive: true });
cpSync(appDir, join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

// --- Write the dossier ---------------------------------------------------------
const dossier = buildDossier(outDir, CAPS);
writeFileSync(join(outDir, 'dossier.json'), dossier);

// --- Say what was handed in ----------------------------------------------------
console.log(`app/: ${appSurvey.files} files, ${appSurvey.bytes} bytes`);
console.log(`screenshots/: ${shotNames.length} (${shotNames.join(', ') || 'none'})`);
console.log(`dossier.json: ${dossier.length} bytes`);
console.log(`entry written to ${outDir}`);
