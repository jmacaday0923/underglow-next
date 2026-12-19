import { mkdir, writeFile } from "node:fs/promises";
import { drawSkin, skins } from "../src/lib/skin.ts";

const dir = new URL("../public/skin/", import.meta.url);
await mkdir(dir, { recursive: true });

for (const [name, options] of Object.entries(skins)) {
  for (const [layer, svg] of Object.entries(drawSkin(options))) {
    await writeFile(new URL(`${name}-${layer}.svg`, dir), svg);
  }
}

console.log("Drew the skin illustrations into public/skin/");
