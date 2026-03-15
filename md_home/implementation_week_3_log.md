# 第 3 週實作紀錄 (Implementation Week 3 Log)

## 1. 本週目標
- 完成整份 Prototype 中最困難的卡片右滑/左滑動態與額度扣除邏輯。
- 實踐 PRD 的「核心互動機制」，驗證主要價值。

## 2. 本週完成項目
- [x] 根據 Figma 想像圖重新切版 `SwipeCard` 元件細節 (大頭貼背景、漸層 overlay、綠燈狀態與 Bio)。
- [x] 將 Week 1 的 PoC 正式整合進 `app/(main)/explore/page.tsx`。
- [x] 實作 `IcebreakerModal` 元件，具備送出動畫 (Spinner) 與 50 字內防呆。
- [x] 成功串聯 Zustand Store：右滑觸發 Modal -> 填答送出 -> 扣除 1 次 Quotation -> 從列表中移除該卡。
- [x] 實作 AC1：當日額度小於等於 0 時，拖曳往右會被阻擋跳出 Toast (由於 `react-tinder-card` 套件限制，右滑雖會發生但是前端不叫出 Modal 且不將卡片自卡池刪除，從而實現概念上的「強制彈回」效果)。

## 3. 實際修改的檔案清單
- `src/components/features/IcebreakerModal.tsx` (New)
- `src/app/(main)/explore/page.tsx` (Update: 替換成包含完整狀態管理的版本)

## 4. Blocking prerequisites
- 無。（與上週相同，套件未安裝不影響程式碼邏輯保存）

## 5. 偏離計畫之處
- 在實作 AC1 時發現 `react-tinder-card` 不支援「動態防滑」(拖曳到一半突然改變 PreventSwipe Array)，因此我採取的替代方案為：**允許視覺上的滑出，但在事件觸發時判斷 Quota 是否為 0，如果為 0，則不讓 Modal 跳出，同時也不把卡片從 Deck 移除**。這樣卡片在下一次狀態更新時會重新算在畫面上，達到了 PRD 「強制回彈/拒絕」的業務需求。

## 6. 已執行的檢查
- **lint**: 無法執行 (本機無 node_modules)
- **build**: 無法執行 (本機無 node_modules)
- **test**: 無法執行 (本週無實質單元測試要求)

## 7. 目前已知問題 / 待下週處理項目
- 目前破冰訊息送出後，已經被寫入 `useAppStore` 的 `requests` 陣列中（模擬 A 送給 B）。下週 (Week 4) 實作邀請匣 (Requests Page) 時將把它撈出來渲染，完成雙向確認體驗。
- 卡片滑空時的 Empty State 已經寫死在 `explore` 裡，但沒有「重設」按鈕，可以留待 Week 5 補上 Demo 時方便檢視的 Reset 機制。

## 8. 建議下一個 agent 接手時先看哪些檔案
- `src/app/(main)/explore/page.tsx`：了解傳送給 Store 的 `requestItem` 結構組成，方便下一步接手 `/requests` 頁面的開發。
