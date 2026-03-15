# 第 4 週實作紀錄 (Implementation Week 4 Log)

## 1. 本週目標
- 補齊周邊業務流程，使整個 E2E Journey 能閉環完成 (從接收邀請到聊天，以及點數兌換)。

## 2. 本週完成項目
- [x] 更新 `useAppStore.ts` 提供 Mock 預設 Inbox 邀請 (Jason 發給 Kai)，並實作 `acceptRequest`, `declineRequest`, `addMessage` 邏輯。
- [x] 實作 `/requests` (邀請匣)：列表顯示、接受/拒絕的動畫渲染。
- [x] 實作 `/messages` (聊天列表)：讀取已建立的 ChatRoom，顯示最後一則訊息與時間。
- [x] 實作 `/messages/[id]` (單一聊天室)：文字對話排列 (己方靠右、對方靠左)、自動捲動置底效果 (`scrollIntoView`)、禁止發送空訊息防呆。
- [x] 實作 `CoinStoreModal`：驗證 AC2 (Atomic Operation 模擬)，包含故意寫入的 `setTimeout` 網路延遲模擬，與 50% 機率強迫失敗 (商品搶空) 的 Rollback 體驗。
- [x] 將 `CoinStoreModal` 整合至 `/profile` 頁面內的 Swipe Coins 板塊。

## 3. 實際修改的檔案清單
- `src/store/useAppStore.ts` (Update)
- `src/app/(main)/requests/page.tsx` (Update)
- `src/app/(main)/messages/page.tsx` (Update)
- `src/app/(main)/messages/[id]/page.tsx` (Update)
- `src/app/(main)/profile/page.tsx` (Update)
- `src/components/features/CoinStoreModal.tsx` (New)

## 4. Blocking prerequisites
- 無。（與上週相同，套件未安裝不影響程式碼邏輯儲存）

## 5. 偏離計畫之處
- PRD 提到「使用者必須互送邀請」。為了讓單一使用者 (我們 Mock 是 Kai) 能夠順暢在第一時間體驗 Requests 邀請匣，我在 `useAppStore` 中直接預埋了一筆 Jason (User B) 寄給 Kai 的 Pending 邀請。
- 為了讓 Prototype 動畫效果更自然，Requests 接受/婉拒的點擊後，我加了 `400ms` 的 scale down 與 fade out 延遲，才將它從 DOM 中移除。

## 6. 已執行的檢查
- **lint**: 無法執行 (本機無 node_modules)
- **build**: 無法執行 (本機無 node_modules)
- **test**: 無法執行 (本週無要求 test)

## 7. 目前已知問題 / 待下週處理項目
- 目前如果在 `/explore` 將卡片滑空，或是把 Inbox 清空，畫面會顯示簡單的提示文字。下週 (Week 5) 則須要整體巡視各裝置 Layout Shift 問題並進行 Feature Freeze 收尾。
- 點數商城目前扣完 300 點就不夠扣了，但因為這個 Prototype 沒有撰寫太複雜的加點邏輯 (如回答 10 句加點)，如有需要 Demo 多次，下週可考慮寫一個 Debug / Reset 按鈕把所有點數跟狀態重置。

## 8. 建議下一個 agent 接手時先看哪些檔案
- 本專案所有核心邏輯皆已完成。下一個負責 Week 5 收尾的 Agent 建議通盤檢視 UI 一致性與 RWD 問題。
