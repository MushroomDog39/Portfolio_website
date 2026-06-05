import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceRoot = path.join(root, "source-assets", "works");
const outputRoot = path.join(root, "public", "assets", "works");
const widths = [
  { width: 640, quality: 78 },
  { width: 1280, quality: 82 },
  { width: 2400, quality: 86 }
];

const walk = async (directory) => {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const absolutePath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(absolutePath) : absolutePath;
  }));
  return files.flat();
};

const generateVariants = async (sourcePath) => {
  const relativePath = path.relative(sourceRoot, sourcePath);
  const parsed = path.parse(relativePath);
  const outputDirectory = path.join(outputRoot, parsed.dir);
  await fs.mkdir(outputDirectory, { recursive: true });

  await Promise.all(widths.map(({ width, quality }) =>
    sharp(sourcePath)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toFile(path.join(outputDirectory, `${parsed.name}-${width}.webp`))
  ));
};

await fs.rm(outputRoot, { recursive: true, force: true });
await fs.mkdir(outputRoot, { recursive: true });

const sources = (await walk(sourceRoot)).filter((file) => /\.(png|jpe?g)$/i.test(file));
await Promise.all(sources.map(generateVariants));

console.log(`Generated ${sources.length * widths.length} optimized images from ${sources.length} sources.`);
