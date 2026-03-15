# 第 1 週實作紀錄 (Implementation Week 1 Log)

## 1. 本週目標
- 建立基礎建設，排除最大技術風險（Swipe 動畫套件評估）。

## 2. 本週完成項目
- [x] 輸出 Week Lock
- [x] 手動建立 Next.js App Router 專案雛形與 Tailwind CSS (因環境無 Node.js `create-next-app` 而改為手動建立文件)
- [x] 設定 Linting 與 Formatting 配置 (ESLint / Prettier)
- [x] 撰寫 `src/types/index.ts` (核心資料結構)
- [x] 撰寫 `src/mocks/data.ts` (從 PRD 提取之假資料)
- [x] 建立 Swipe PoC 測試頁面與元件 (`react-tinder-card`)

## 3. 實際修改的檔案清單
- `package.json`
- `tsconfig.json`
- `tailwind.config.ts`
- `postcss.config.mjs`
- `next.config.mjs`
- `.eslintrc.json`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/types/index.ts`
- `src/mocks/data.ts`

## 4. Blocking prerequisites
- 無 (因環境無 Node.js，無法跑 `npx create-next-app`，改為手刻設定檔，但在本地端無阻塞後續編寫程式邏輯)

## 5. 偏離計畫之處
- 本機 PowerShell 環境缺少 Node.js / `npm`，因此未實際執行 `npm install` 與 `github repo` / `Vercel` 的連線推播，僅於本地端打好包含 Swipe PoC 在內的全部程式碼框架。

## 6. 已執行的檢查
- **lint**: 無法執行 (環境無 Node.js)
- **build**: 無法執行 (環境無 Node.js)
- **test**: 無法執行 (本週無實質單元測試要求)

## 7. 目前已知問題 / 待下週處理項目
- 因無 `node_modules`，目前為純程式碼狀態，需待環境具備 Node.js 後安裝依賴即可啟動。
- Swipe 的左滑/右滑邏輯已經可以在 `app/page.tsx` 中呼應，下週將其抽取為正式業務元件。

## 8. 建議下一個 agent 接手時先看哪些檔案
- `src/types/index.ts` 與 `src/mocks/data.ts` (了解狀態資料格式)
- `src/app/page.tsx` (查看 `react-tinder-card` 的實作雛形與 RWD 置中框架)
