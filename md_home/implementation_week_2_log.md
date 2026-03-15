# 第 2 週實作紀錄 (Implementation Week 2 Log)

## 1. 本週目標
- 完成應用框架，打通各頁面導航流程，掛載全域 Mock 狀態 (`Zustand`)。

## 2. 本週完成項目
- [x] 撰寫 `src/store/useAppStore.ts` (定義 Zustand Store 與 `localStorage` persist 機制)
- [x] 建立 Route Groups (`(auth)` & `(main)`)
- [x] 實作 `/login` (Demo 登入頁) 與假路由保護邏輯
- [x] 實作 Bottom Navigation Layout (`app/(main)/layout.tsx`)
- [x] 建立各 Tab 靜態空殼頁 (`/explore`, `/requests`, `/messages`, `/profile`)
- [x] 建立單一聊天室專用 Layout (`/messages/[id]/page.tsx`) 並隱藏底部分頁列

## 3. 實際修改的檔案清單
- `src/store/useAppStore.ts` (New)
- `src/app/(auth)/login/page.tsx` (New)
- `src/app/(main)/layout.tsx` (New)
- `src/app/(main)/explore/page.tsx` (New)
- `src/app/(main)/requests/page.tsx` (New)
- `src/app/(main)/messages/page.tsx` (New)
- `src/app/(main)/messages/[id]/page.tsx` (New)
- `src/app/(main)/profile/page.tsx` (New)

## 4. Blocking prerequisites
- 無。（與第一週相同，缺少 Node.js 環境無法執行測試與檢查，但未阻礙程式碼骨架編寫）

## 5. 偏離計畫之處
- 依據 `package.json` 中的依賴設定，這週本應安裝 `zustand` 與 `lucide-react`。但因本機環境無 npm，此兩項依賴將等待開發者後續於本地端手動安裝。這導致目前 Component 內有 `import` 但尚未能正確啟動 Dev Server。

## 6. 已執行的檢查
- **lint**: 無法執行 (本機無 node_modules)
- **build**: 無法執行 (本機無 node_modules)
- **test**: 無法執行 (本週無要求 test)

## 7. 目前已知問題 / 待下週處理項目
- 目前 Explore 空殼頁先導入了 `src/app/page.tsx` 的測試組件。下週 (Week 3) 將會把 PoC 組件拔除，並替換為具有 Swipe 右滑 50 字驗證機制的正式元件。
- 編輯器若出現 `lucide-react` 找不到模組的紅字，純屬正常現象，待安裝依賴後即會消失。

## 8. 建議下一個 agent 接手時先看哪些檔案
- `src/store/useAppStore.ts`: 本檔案定義了所有可用的全域操作。下週處理扣除 Quota、發送破冰邀請時，將直接呼叫這個 Store 的 Methods。
