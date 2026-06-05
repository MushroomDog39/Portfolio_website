import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const requiredFiles = [
  "index.html",
  "src/main.ts",
  "src/App.vue",
  "src/components/ui/ThemeToggle.vue",
  "src/lib/paths.ts",
  "src/data/works.ts",
  "src/components/sections/Hero.vue",
  "src/components/sections/FeaturedProjects.vue",
  "src/components/sections/WorksIndex.vue",
  "src/components/sections/About.vue",
  "src/components/sections/Contact.vue",
  "src/components/project/ProjectPage.vue",
  "src/components/ui/ResponsiveImage.vue",
  "src/components/ui/ImageLightbox.vue",
  "scripts/generate-images.mjs",
  ".gitignore",
  ".github/workflows/deploy.yml",
  "README.md"
];

const requiredRoutes = [
  "/projects/delay-or-deliver-dungeon",
  "/projects/follow-me-rental",
  "/projects/daydream-bookstore"
];

const requiredCategories = [
  "Brand Design",
  "Advertising Design",
  "Illustration",
  "Layout / Typography",
  "Photography",
  "Web Design"
];

const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file));

const failures = [];

for (const file of requiredFiles) {
  if (!exists(file)) failures.push(`Missing required file: ${file}`);
}

if (exists("src/data/works.ts")) {
  const data = read("src/data/works.ts");
  for (const route of requiredRoutes) {
    if (!data.includes(route)) failures.push(`Missing project route in data: ${route}`);
  }
  for (const category of requiredCategories) {
    if (!data.includes(category)) failures.push(`Missing category in data: ${category}`);
  }
  if (!data.includes("mor0000007@gmail.com")) failures.push("Missing public email in data.");
  if (!data.includes("https://mushroomdog39.github.io/DDD-test/")) {
    failures.push("Missing Delay or Deliver external CTA.");
  }
  if (!/workImage\("[^"]+",\s*"[^"]+"/.test(data)) failures.push("Image alt text metadata is missing.");
  for (const token of ["thumbnailSrc:", "displaySrc:", "lightboxSrc:"]) {
    if (!data.includes(token)) failures.push(`Missing optimized image metadata: ${token}`);
  }

  for (const token of [
    'year: "2026"',
    'title: "gogoro 廣告視覺"',
    'title: "專案成品"',
    'title: "拖延地牢地圖貼圖插畫"',
    'title: "發囉蜜租車LOGO"',
    'title: "LOGO模擬"',
    'title: "標準字色彩組合"',
    '"illustrator"',
    'series:'
  ]) {
    if (!data.includes(token)) failures.push(`Missing updated work data token: ${token}`);
  }

  for (const removedToken of ['title: "GGR 廣告視覺"', "fan-1.png"]) {
    if (data.includes(removedToken)) failures.push(`Removed work data is still present: ${removedToken}`);
  }
}

if (exists("src/components/ui/ResponsiveImage.vue")) {
  const responsiveImage = read("src/components/ui/ResponsiveImage.vue");
  for (const token of ["image.thumbnailSrc", "image.displaySrc", "srcset", "fetchpriority"]) {
    if (!responsiveImage.includes(token)) failures.push(`Responsive image is missing: ${token}`);
  }
}

if (exists("src/components/ui/ImageLightbox.vue")) {
  const lightbox = read("src/components/ui/ImageLightbox.vue");
  if (!lightbox.includes("activeImage.lightboxSrc")) failures.push("Lightbox does not request the optimized high-quality image.");
  if (lightbox.includes(">‹<") || lightbox.includes(">›<")) failures.push("Lightbox still uses font glyph navigation arrows.");
  if ((lightbox.match(/<svg/g) ?? []).length < 2) failures.push("Lightbox SVG navigation arrows are missing.");
}

if (exists("src/App.vue")) {
  const app = read("src/App.vue");
  for (const section of ["Hero", "FeaturedProjects", "WorksIndex", "About", "Contact"]) {
    if (!app.includes(section)) failures.push(`Homepage does not compose ${section}.`);
  }
  if (!app.includes("stripBasePath")) failures.push("App does not strip the deployment base path.");
  if (!app.includes("ambient-background")) failures.push("App ambient gradient background is missing.");
}

if (exists("src/components/layout/Header.vue")) {
  const header = read("src/components/layout/Header.vue");
  if (!header.includes("ThemeToggle")) failures.push("Header theme toggle is missing.");
}

if (exists("src/components/ui/ThemeToggle.vue")) {
  const themeToggle = read("src/components/ui/ThemeToggle.vue");
  for (const token of [
    "portfolio-theme",
    "dataset.theme",
    "aria-pressed",
    "theme-toggle",
    "theme-toggle-symbol",
    "theme-toggle-mask-cutout",
    "<mask",
    'mask="url(#theme-toggle-moon-mask)"'
  ]) {
    if (!themeToggle.includes(token)) failures.push(`Theme toggle is missing: ${token}`);
  }
}

if (exists("src/main.ts")) {
  const main = read("src/main.ts");
  if (!main.includes('document.documentElement.dataset.theme')) failures.push("Main does not initialize the theme before mount.");
}

if (exists("src/styles/global.css")) {
  const styles = read("src/styles/global.css");
  for (const token of [
    '[data-theme="dark"]',
    ".ambient-background",
    "@keyframes ambientDrift",
    ".theme-toggle",
    ".theme-toggle-mask-cutout"
  ]) {
    if (!styles.includes(token)) failures.push(`Global theme styles are missing: ${token}`);
  }
  if (styles.includes(".theme-toggle-symbol::after")) failures.push("Theme toggle still uses the old pseudo-element moon cutout.");
}

if (exists("src/lib/paths.ts")) {
  const paths = read("src/lib/paths.ts");
  for (const token of ["import.meta.env.BASE_URL", "withBasePath", "stripBasePath"]) {
    if (!paths.includes(token)) failures.push(`Deployment path helper is missing: ${token}`);
  }
}

if (exists("src/components/sections/Hero.vue")) {
  const hero = read("src/components/sections/Hero.vue");
  if (!hero.includes("2022-2026 的在校品牌")) failures.push("Hero introduction was not updated.");
}

if (exists("src/components/sections/FeaturedProjects.vue")) {
  const featured = read("src/components/sections/FeaturedProjects.vue");
  if (featured.includes("三個先讓審閱者看見的核心作品")) {
    failures.push("Featured Projects old description is still present.");
  }
}

if (exists("src/components/sections/WorksIndex.vue")) {
  const worksIndex = read("src/components/sections/WorksIndex.vue");
  if (!worksIndex.includes("作品展示")) failures.push("Works Index heading was not updated.");
  if (!worksIndex.includes("ImageLightbox")) failures.push("Works Index lightbox is missing.");
}

if (exists("src/components/sections/Contact.vue")) {
  const contact = read("src/components/sections/Contact.vue");
  if (contact.includes("Let’s work together.")) failures.push("Contact old heading is still present.");
}

if (exists("src/components/project/ProjectPage.vue")) {
  const projectPage = read("src/components/project/ProjectPage.vue");
  if (!projectPage.includes("galleryGroups")) failures.push("Project gallery groups are missing.");
  if (!projectPage.includes("ImageLightbox")) failures.push("Project gallery lightbox is missing.");
}

const requiredAssets = [
  "source-assets/works/advertising/ucc-2.png",
  "source-assets/works/photography/photo-8.jpg",
  "public/assets/works/advertising/ucc-2-640.webp",
  "public/assets/works/advertising/ucc-2-1280.webp",
  "public/assets/works/advertising/ucc-2-2400.webp",
  "public/assets/works/photography/photo-8-640.webp",
  "public/assets/works/photography/photo-8-1280.webp",
  "public/assets/works/photography/photo-8-2400.webp"
];

for (const asset of requiredAssets) {
  if (!exists(asset)) failures.push(`Missing required optimized-image asset: ${asset}`);
}

if (exists("public/assets/works")) {
  const publicOriginals = fs.readdirSync(path.join(root, "public/assets/works"), { recursive: true })
    .filter((file) => /\.(png|jpe?g)$/i.test(file));
  if (publicOriginals.length > 0) failures.push(`Public originals must not be deployed: ${publicOriginals.join(", ")}`);
}

if (exists("index.html")) {
  const html = read("index.html");
  for (const token of [
    "何昕陽 Portfolio | Visual Design",
    "og:title",
    "og:description",
    "og:image"
  ]) {
    if (!html.includes(token)) failures.push(`Missing SEO token: ${token}`);
  }
  if (!html.includes('data-theme="light"')) failures.push("HTML does not default to light theme.");
}

if (exists("package.json")) {
  const packageJson = read("package.json");
  if (!packageJson.includes('"build:ci"')) failures.push("Missing CI build script.");
}

if (exists(".github/workflows/deploy.yml")) {
  const workflow = read(".github/workflows/deploy.yml");
  if (!workflow.includes("VITE_BASE_PATH: /Portfolio_website/")) {
    failures.push("GitHub Pages workflow is missing the repository base path.");
  }
  if (!workflow.includes("npm run build:ci")) failures.push("GitHub Pages workflow does not use the CI build.");
}

if (exists(".gitignore")) {
  const gitignore = read(".gitignore");
  for (const token of ["node_modules/", "dist/", "source-assets/", "qa-screenshots/", "design.md", "prompt.md", ".env*"]) {
    if (!gitignore.includes(token)) failures.push(`.gitignore is missing: ${token}`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Content verification passed.");
