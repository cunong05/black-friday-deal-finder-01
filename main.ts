// Deal Rush — black-friday-deal-finder-01 entry (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files (index.html,
// style.css, app.js and the deal data in deals.js) that a browser opens with
// no build step and no network request. This program hands it in: it copies
// app/ and screenshots/ beside this file into the output directory and
// writes output/dossier.json, the summary the judge reads, using the vendored
// make.fun library. vendor/makefun-frontend.ts is the kit's copy, unchanged.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (see the kit's RULES.txt): text_max_bytes shapes the
// dossier text; the other limits refuse an entry the scorer would refuse
// (more than 4 screenshots or one over 256 KiB; more than 993 files and
// directories in app/ or 16 MiB of app files). The program runs twice in the
// grader and must write identical bytes both times — it writes only what
// buildDossier computes from app/ and screenshots/, so it does.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
