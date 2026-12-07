// The Teahouse at Dusk — the hand-in program (Node 22+, standard library only).
//
// It copies this repository's game/ and screenshots/ beside it into the
// output directory and writes output/dossier.json, the summary the judge
// reads, using the make.fun library vendored under vendor/.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output; inside
// the grader the program runs with no network and writes to /output.
// Note: /output is a mount in the grader, so this program never removes
// the output directory itself — only the files it writes inside it.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

// The scorer's own caps for this competition: the text budget shapes the
// dossier's bytes; the rest refuse an entry the scorer would refuse.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function main(): void {
  const here = fileURLToPath(new URL('.', import.meta.url));
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  // Start clean so a stale file from an earlier run can never ride along.
  // Only the known children are removed, never the output directory itself:
  // in the grader /output is a mount, and removing the mount itself fails
  // with EBUSY (that is what rejected the first submission).
  for (const child of ['game', 'screenshots', 'dossier.json']) {
    rmSync(join(out, child), { recursive: true, force: true });
  }
  mkdirSync(out, { recursive: true });

  const gameSrc = join(here, 'game');
  const shotsSrc = join(here, 'screenshots');
  if (!existsSync(gameSrc)) {
    console.error(`main.ts: game/ is missing beside main.ts (looked in ${gameSrc})`);
    process.exitCode = 1;
    return;
  }
  cpSync(gameSrc, join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(shotsSrc)) {
    cpSync(shotsSrc, join(out, 'screenshots'), { recursive: true });
  }

  let dossier: string;
  try {
    dossier = buildDossier(out, CAPS);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: wrote ${join(out, 'dossier.json')} (${Buffer.byteLength(dossier)} bytes)`);
}

main();
