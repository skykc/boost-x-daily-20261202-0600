// boost-x-daily-20261202-0600 — entry point.
// Copies the POSTS.json manifest (the list of X posts carrying this
// entry's scored quote posts) into the output directory, byte for byte.
// Stdlib only, deterministic: the same input always produces the same bytes.

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

function clearDirContents(dir) {
  // Never remove the output directory itself: on the grader it can be a
  // mount point, and removing it fails with EPERM. Remove entries instead.
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

mkdirSync(outDir, { recursive: true });
clearDirContents(outDir);

const posts = readFileSync(join(here, "POSTS.json"));
writeFileSync(join(outDir, "POSTS.json"), posts);

// Verify the copy landed byte for byte before reporting success.
const written = readFileSync(join(outDir, "POSTS.json"));
if (!written.equals(posts)) {
  throw new Error("POSTS.json copy mismatch: output bytes differ from input");
}
console.log(`wrote ${join(outDir, "POSTS.json")} (${posts.length} bytes, verified)`);
