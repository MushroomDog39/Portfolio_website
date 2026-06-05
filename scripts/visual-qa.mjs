import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const port = 4173;
const baseUrl = `http://127.0.0.1:${port}`;
const screenshotDir = path.join(root, "qa-screenshots");
const failures = [];
const consoleErrors = [];
const notFoundUrls = [];
const imageRequests = [];

const preview = spawn(
  process.platform === "win32" ? "cmd.exe" : "npm",
  process.platform === "win32"
    ? ["/c", "npm", "run", "preview", "--", "--host", "127.0.0.1", "--port", String(port)]
    : ["run", "preview", "--", "--host", "127.0.0.1", "--port", String(port)],
  { cwd: root, stdio: ["ignore", "pipe", "pipe"] }
);

const stopPreview = () =>
  new Promise((resolve) => {
    if (!preview.pid) {
      resolve();
      return;
    }
    if (process.platform === "win32") {
      const killer = spawn("taskkill", ["/pid", String(preview.pid), "/T", "/F"], { stdio: "ignore" });
      killer.on("close", resolve);
      return;
    }
    preview.kill("SIGTERM");
    resolve();
  });

const waitForServer = async () => {
  const started = Date.now();
  while (Date.now() - started < 20000) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
  }
  throw new Error("Preview server did not respond within 20 seconds.");
};

const check = (condition, message) => {
  if (!condition) failures.push(message);
};

const loadLazyImages = async (page) => {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = Math.max(240, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(150);
};

try {
  await fs.mkdir(screenshotDir, { recursive: true });
  await waitForServer();

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("console", (message) => {
    if (message.type() === "error") {
      const text = message.text();
      if (!text.includes("Failed to load resource: the server responded with a status of 404")) {
        consoleErrors.push(text);
      }
    }
  });
  page.on("response", (response) => {
    if (response.status() === 404) notFoundUrls.push(response.url());
  });
  page.on("request", (request) => {
    if (request.resourceType() === "image") imageRequests.push(request.url());
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  check((await page.locator("html").getAttribute("data-theme")) === "light", "First visit does not default to light theme.");
  check((await page.title()).includes("何昕陽 Portfolio"), "Homepage title is missing portfolio text.");
  check(await page.locator("h1", { hasText: "何昕陽 Portfolio" }).isVisible(), "Hero heading is not visible.");
  check(await page.getByText("作品展示", { exact: true }).isVisible(), "Works Index heading was not updated.");
  check((await page.getByText("Let’s work together.", { exact: true }).count()) === 0, "Removed contact heading is still visible.");
  check(
    await page.getByText("以柔和敘事與清楚視覺結構，整理 2022-2026 的在校品牌、廣告、插畫、排版、攝影與網頁設計作品。", { exact: true }).isVisible(),
    "Hero introduction was not updated."
  );

  for (const id of ["featured", "works", "about", "contact"]) {
    check(await page.locator(`#${id}`).isVisible(), `Homepage section #${id} is not visible.`);
  }
  check(
    await page.evaluate(
      () => Array.from(document.querySelectorAll(".featured-card figure")).every(
        (element) => getComputedStyle(element).backgroundColor === "rgb(255, 255, 255)"
      )
    ),
    "Featured Project image backgrounds are not pure white."
  );
  check(await page.locator(".ambient-background").isVisible(), "Ambient gradient background is not visible.");
  const themeToggle = page.getByRole("button", { name: "切換至深色模式" });
  check(await themeToggle.isVisible(), "Theme toggle is not visible.");
  check((await themeToggle.getAttribute("aria-pressed")) === "false", "Theme toggle light state is incorrect.");
  check((await themeToggle.locator("svg mask").count()) === 1, "Theme toggle SVG moon mask is missing.");
  await themeToggle.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(950);
  check((await page.locator("html").getAttribute("data-theme")) === "dark", "Theme toggle did not switch to dark mode.");
  check((await page.getByRole("button", { name: "切換至淺色模式" }).getAttribute("aria-pressed")) === "true", "Theme toggle dark state is incorrect.");
  const darkToggleState = await page.locator(".theme-toggle").evaluate((element) => {
    const thumb = element.querySelector(".theme-toggle-thumb");
    const symbol = element.querySelector(".theme-toggle-symbol");
    const cutout = element.querySelector(".theme-toggle-mask-cutout");
    const thumbMatrix = new DOMMatrixReadOnly(getComputedStyle(thumb).transform);
    const symbolMatrix = new DOMMatrixReadOnly(getComputedStyle(symbol).transform);
    const cutoutMatrix = new DOMMatrixReadOnly(getComputedStyle(cutout).transform);
    return {
      thumbX: thumbMatrix.e,
      symbolAngle: Math.atan2(symbolMatrix.b, symbolMatrix.a) * (180 / Math.PI),
      cutoutX: cutoutMatrix.e
    };
  });
  check(Math.abs(darkToggleState.thumbX - 24) < 0.1, "Theme toggle thumb did not move 24px to the dark position.");
  check(Math.abs(darkToggleState.symbolAngle - 35) < 0.2, "Theme toggle moon did not rotate to the 35deg final angle.");
  check(Math.abs(darkToggleState.cutoutX - 17.5) < 0.1, "Theme toggle mask did not form the intended final crescent.");
  check(
    await page.locator(".featured-card figure").first().evaluate(
      (element) => getComputedStyle(element).backgroundColor === "rgb(255, 255, 255)"
    ),
    "Featured Project image background changed in dark mode."
  );
  check(
    await page.locator("body").evaluate(
      (element) => getComputedStyle(element).backgroundColor === "rgb(23, 26, 23)"
    ),
    "Dark mode page background is incorrect after the theme transition."
  );
  await page.screenshot({ path: path.join(screenshotDir, "dark.png"), fullPage: false });
  await page.reload({ waitUntil: "networkidle" });
  check((await page.locator("html").getAttribute("data-theme")) === "dark", "Dark theme was not remembered after reload.");
  await page.getByRole("button", { name: "切換至淺色模式" }).click();

  for (const category of [
    "Brand Design",
    "Advertising Design",
    "Illustration",
    "Layout / Typography",
    "Photography",
    "Web Design"
  ]) {
    check((await page.getByRole("button", { name: category }).count()) === 1, `Missing category filter: ${category}`);
  }

  await page.getByRole("button", { name: "Photography" }).click();
  check(await page.getByText("攝影作品系列").isVisible(), "Photography filter did not reveal photography work.");
  check(
    (await page.locator(".work-card", { hasText: "攝影作品系列" }).locator(".work-series button").count()) === 8,
    "Photography series does not show all eight images."
  );

  await page.getByRole("button", { name: "All", exact: true }).click();
  for (const [title, count] of [
    ["UCC 廣告視覺", 3],
    ["gogoro 廣告視覺", 2],
    ["插畫練習系列", 3],
    ["排版設計系列", 8],
    ["攝影作品系列", 8]
  ]) {
    check(
      (await page.locator(".work-card", { hasText: title }).locator(".work-series button").count()) === count,
      `${title} does not show all ${count} images.`
    );
  }

  check(!imageRequests.some((url) => url.includes("-2400.webp")), "A 2400px lightbox image loaded before the lightbox opened.");
  const lightboxImageResponse = page.waitForResponse((response) => response.url().includes("ucc-1-2400.webp"));
  await page.getByRole("button", { name: "放大UCC 廣告視覺一" }).click();
  check(await page.locator(".lightbox").isVisible(), "Works Index lightbox did not open.");
  await lightboxImageResponse;
  check(imageRequests.some((url) => url.includes("ucc-1-2400.webp")), "Lightbox did not request the 2400px image.");
  check(
    await page.getByRole("button", { name: "下一張圖片" }).evaluate((button) => {
      const buttonBox = button.getBoundingClientRect();
      const iconBox = button.querySelector("svg")?.getBoundingClientRect();
      if (!iconBox) return false;
      const buttonCenter = { x: buttonBox.left + buttonBox.width / 2, y: buttonBox.top + buttonBox.height / 2 };
      const iconCenter = { x: iconBox.left + iconBox.width / 2, y: iconBox.top + iconBox.height / 2 };
      return Math.abs(buttonCenter.x - iconCenter.x) <= 1 && Math.abs(buttonCenter.y - iconCenter.y) <= 1;
    }),
    "Lightbox navigation icon is not centered in its circle."
  );
  await page.getByRole("button", { name: "下一張圖片" }).click();
  check(await page.locator(".lightbox img[alt='UCC 廣告視覺二']").isVisible(), "Lightbox next-image control did not update the image.");
  await page.keyboard.press("Escape");
  check((await page.locator(".lightbox").count()) === 0, "Lightbox did not close with Escape.");

  const mailto = await page.locator('a[href="mailto:mor0000007@gmail.com"]').count();
  check(mailto > 0, "mailto link is missing.");

  for (const route of [
    "/projects/delay-or-deliver-dungeon",
    "/projects/follow-me-rental",
    "/projects/daydream-bookstore"
  ]) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    check(await page.locator(".project-hero").isVisible(), `Project hero missing on ${route}.`);
    check(
      await page.locator(".project-hero-image").evaluate(
        (element) => getComputedStyle(element).backgroundColor === "rgb(255, 255, 255)"
      ),
      `Project hero image background is not pure white on ${route}.`
    );
    check((await page.locator("img[alt]").count()) >= 3, `Project gallery images missing alt text on ${route}.`);
  }

  await page.goto(`${baseUrl}/projects/delay-or-deliver-dungeon`, { waitUntil: "networkidle" });
  check(
    (await page.locator('a[href="https://mushroomdog39.github.io/DDD-test/"]').count()) === 1,
    "Delay or Deliver external CTA is missing."
  );
  check(await page.getByText("專案成品", { exact: true }).isVisible(), "Delay or Deliver product group is missing.");
  check(await page.getByText("拖延地牢地圖貼圖插畫", { exact: true }).isVisible(), "Delay or Deliver illustration group title is missing.");
  check(await page.getByText("地圖插畫", { exact: true }).isVisible(), "Delay or Deliver focus was not updated.");

  await page.goto(`${baseUrl}/projects/follow-me-rental`, { waitUntil: "networkidle" });
  check(await page.getByText("發囉蜜租車LOGO", { exact: true }).isVisible(), "Follow Me logo group is missing.");
  check(await page.getByText("LOGO模擬", { exact: true }).isVisible(), "Follow Me logo mockup group is missing.");
  check(
    (await page.locator(".gallery-group", { hasText: "發囉蜜租車LOGO" }).locator(".gallery-item").count()) === 3,
    "Follow Me logo group is not three images."
  );
  check(
    (await page.locator(".gallery-group", { hasText: "發囉蜜租車LOGO" }).locator(".gallery-group-grid").evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length
    )) === 3,
    "Follow Me logo group is not rendered in three columns."
  );
  await page.getByRole("button", { name: "放大發囉蜜租車彩色 LOGO", exact: true }).click();
  check(await page.locator(".lightbox").isVisible(), "Project gallery lightbox did not open.");
  await page.getByRole("button", { name: "關閉圖片" }).click();

  await page.goto(`${baseUrl}/projects/daydream-bookstore`, { waitUntil: "networkidle" });
  check(await page.getByText("標準字色彩組合", { exact: true }).isVisible(), "Daydream type group is missing.");
  check(
    (await page.locator(".gallery-group", { hasText: "品牌VIS" }).locator(".gallery-group-grid").evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length
    )) === 2,
    "Daydream VIS group is not rendered in two columns."
  );
  check(
    (await page.locator(".gallery-group", { hasText: "標準字色彩組合" }).locator(".gallery-group-grid").evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length
    )) === 3,
    "Daydream type group is not rendered in three columns."
  );
  check((await page.locator("img[src*='fan-1.png']").count()) === 0, "Removed Daydream fan image is still visible.");

  for (const [name, width, height] of [
    ["desktop", 1440, 900],
    ["tablet", 1024, 768],
    ["mobile", 390, 844]
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await loadLazyImages(page);
    await page.screenshot({ path: path.join(screenshotDir, `${name}.png`), fullPage: false });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    check(!overflow, `${name} viewport has horizontal overflow.`);
    check(await page.locator(".theme-toggle").isVisible(), `${name} theme toggle is not visible.`);
    await page.getByRole("button", { name: "放大UCC 廣告視覺一" }).click();
    check(await page.locator(".lightbox").isVisible(), `${name} lightbox did not open.`);
    check((await page.locator(".lightbox-nav svg").count()) === 2, `${name} lightbox SVG arrows are missing.`);
    await page.keyboard.press("Escape");
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  check(
    await page.locator(".ambient-background").evaluate(
      (element) => getComputedStyle(element).animationDuration === "0.001s"
    ),
    "Ambient gradient motion is not disabled for reduced-motion users."
  );
  await page.getByRole("button", { name: "切換至深色模式" }).click();
  const reducedMotionDurations = await page.locator(".theme-toggle").evaluate((element) => {
    const thumb = element.querySelector(".theme-toggle-thumb");
    const symbol = element.querySelector(".theme-toggle-symbol");
    const cutout = element.querySelector(".theme-toggle-mask-cutout");
    return [
      getComputedStyle(thumb).transitionDuration,
      getComputedStyle(symbol).transitionDuration,
      getComputedStyle(cutout).transitionDuration
    ];
  });
  check(
    reducedMotionDurations.every((duration) => duration.split(", ").every((value) => value === "0.001s")),
    "Theme toggle motion is not disabled for reduced-motion users."
  );

  check(notFoundUrls.length === 0, `404 resources found: ${notFoundUrls.join(" | ")}`);
  check(consoleErrors.length === 0, `Console errors found: ${consoleErrors.join(" | ")}`);
  await browser.close();
} finally {
  await stopPreview();
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Visual QA passed.");
console.log(`Screenshots: ${path.relative(root, screenshotDir)}`);
process.exit(0);
