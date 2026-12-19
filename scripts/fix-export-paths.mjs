// On Windows, `next build` exports prefetch files as __next.page\__PAGE__.txt
// while the client requests __next.page.__PAGE__.txt. Does nothing elsewhere.
import { readdir, rename, rmdir } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = "out";

async function flatten(dir, prefix, target) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const source = path.join(dir, entry.name);
    const name = `${prefix}.${entry.name}`;

    if (entry.isDirectory()) await flatten(source, name, target);
    else await rename(source, path.join(target, name));
  }
  await rmdir(dir);
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;

    const child = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(child, entry.name, dir);
    else await walk(child);
  }
}

await walk(OUT_DIR);
