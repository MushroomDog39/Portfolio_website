import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distWorks = path.join(root, "dist", "assets", "works");
const files = fs.readdirSync(distWorks, { recursive: true });
const originals = files.filter((file) => /\.(png|jpe?g)$/i.test(file));
const optimized = files.filter((file) => /-(640|1280|2400)\.webp$/i.test(file));

if (originals.length > 0) {
  console.error(`Build contains original work images: ${originals.join(", ")}`);
  process.exit(1);
}

if (optimized.length !== 159) {
  console.error(`Expected 159 optimized work images in build, found ${optimized.length}.`);
  process.exit(1);
}

console.log("Build asset verification passed.");
