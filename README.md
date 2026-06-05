# 何昕陽 Portfolio

以 Vue + Vite 製作的繁體中文個人作品集網站，內容依 `code/design.md` 建置，涵蓋品牌設計、廣告設計、插畫、排版、攝影與網頁設計。

## 技術棧

- Vue 3
- Vite
- TypeScript
- 分層 CSS
- GitHub Pages / GitHub Actions 部署準備

## 本機啟動

```bash
npm install
npm run dev
```

## 建置與檢查

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

`npm run build` 會從本機保留的 `source-assets` 重新產生圖片並輸出 `dist`。`npm run build:ci` 使用已提交的最佳化圖片建置，不需要公開原始高畫質作品。兩者都會複製 `dist/index.html` 為 `dist/404.html`，讓 GitHub Pages 可支援 `/projects/...` 直接路由 fallback。

## GitHub Pages 部署

1. 將專案推到 GitHub repository。
2. 到 repository 的 Settings -> Pages。
3. Source 選擇 GitHub Actions。
4. 確認 `.github/workflows/deploy.yml` 已存在；workflow 已使用 `/Portfolio_website/` 作為 base path。
5. 若 repository 更名，需同步更新 workflow 的 `VITE_BASE_PATH`：

```bash
VITE_BASE_PATH=/repository-name/ npm run build:ci
```

原始作品圖片與內部規劃文件會由 `.gitignore` 排除；GitHub 僅保留網站程式碼與實際部署使用的最佳化圖片。

## 圖片處理紀錄

原始作品圖片保留在 `source-assets/works`，不會直接發布到網站。`npm run dev` 與 `npm run build` 執行前會透過 Sharp 自動產生：

- `640px` WebP：Works Index 系列縮圖與小尺寸裝置。
- `1280px` WebP：首頁、專案頁與一般圖片展示。
- `2400px` WebP：使用者開啟燈箱後才載入的高畫質圖片。

可單獨執行 `npm run generate:images` 重新產生圖片。建置最後會執行資源驗證，確保 `dist` 不包含原始 JPG／PNG 作品圖。
