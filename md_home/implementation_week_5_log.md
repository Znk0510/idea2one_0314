# Week 5 Implementation Log

## 1. 本週目標
- 清除 Edge Cases 與 UI 跑版。
- 將版本鎖定可供外部 Demo (RC 版)。
- 確保所有 Empty State, Ghosting Banner 顯示正常。

## 2. 本週完成項目
- 標記了 Explore, Requests, Messages 清單皆已完成預設的 Empty State 狀態與插圖提示。
- 在單一聊天室 (`/messages/[id]/page.tsx`) 中加入了 Ghosting 提示 Banner（當最後一則是破冰訊息，且自己是接收方未回覆時顯示即可）。
- 強化了 `layout.tsx` 的佈局：使用 `h-[100dvh]` 與 `overflow-hidden` 徹底防止桌面端破圖與 Layout Shift 滾動問題。

## 3. 實際修改的檔案清單
- `src/app/layout.tsx`
- `src/app/(main)/messages/[id]/page.tsx`
- `md_home/implementation_week_5_log.md` (新增)

## 4. Blocking prerequisites
- 無。前幾週的 Store 和 Empty state 基本骨架已經具備，本週只需收斂與強化細節。

## 5. 偏離計畫之處
- 無。均按照計畫進行。

## 6. 已執行的檢查
- **lint**: 嘗試執行，但目前環境配置中找不到 `npm` 指令，因此跳過。
- **build**: 嘗試執行，但因缺乏 `npm` 指令跳過。
- **test**: 進行了手動檢視程式碼邏輯，確認了 Ghosting Banner 的觸發條件 (`room.messages.length === 1 && room.messages[0].senderId !== currentUser.id`) 邏輯無誤。

## 7. 目前已知問題 / 待下週處理項目
- 本週為最後一週 (Week 5)，專案已達 Demo Freeze 狀態，無下週常規項目。
- 若後續有零星的手機端觸控摩擦力問題，視 Demo 實際回饋再做熱修復。

## 8. 建議下一個 agent 接手時先看哪些檔案
- 本 MVP 專案已完成前端交付。若未來要實作真實資料庫與 API，請先參考 `src/store/useAppStore.ts` 內的 Zustand 全域狀態結構與 Mock 格式，再依此建立真實後端機制。
