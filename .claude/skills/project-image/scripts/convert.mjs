// Converts an image to WebP for the site.
// Usage: node .claude/skills/project-image/scripts/convert.mjs <input> <output.webp> [--card] [--position=<sharp position>]
//   --card      Crops to 1600x900 for project cards
//   --position  Where to crop from with --card, such as top or left (default: centre)
// Without --card, the image keeps its shape and is shrunk to 1600px wide at most.
// Run it from the repo root, so it can find sharp in node_modules.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const require = createRequire(resolve(process.cwd(), "package.json"));
const sharp = require("sharp");

const args = process.argv.slice(2);
const [input, output] = args.filter((arg) => !arg.startsWith("--"));
const isCard = args.includes("--card");
const position =
  args.find((arg) => arg.startsWith("--position="))?.split("=")[1] ?? "centre";

if (!input || !output?.endsWith(".webp")) {
  console.error(
    "Usage: convert.mjs <input> <output.webp> [--card] [--position=top]",
  );
  process.exit(1);
}

mkdirSync(dirname(output), { recursive: true });

const image = sharp(input);
const source = await image.metadata();
if (isCard && (source.width < 1600 || source.height < 900)) {
  console.warn(
    `Warning: the original is ${source.width}x${source.height}, so it was stretched to fit 1600x900 and may look blurry.`,
  );
}
const resized = isCard
  ? image.resize(1600, 900, { fit: "cover", position })
  : image.resize({ width: 1600, withoutEnlargement: true });

const { width, height, size } = await resized
  .webp({ quality: 82 })
  .toFile(output);

console.log(`${output}: ${width}x${height}, ${Math.round(size / 1024)} KB`);
