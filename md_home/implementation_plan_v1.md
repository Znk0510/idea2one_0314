# 實作計畫：Let's Have a Coffee (CareerSwipe) Prototype

## 1. 文件資訊
- **文件名稱：** implementation_plan_v1.md
- **版本：** v1.0
- **狀態：** Approved for Execution
- **最後更新日期：** 2026-03-15
- **來源文件：** spot.md, prd.md, spec.md

## 2. 專案摘要
- **專案目標：** 建立專門連結大學生與青年工作者職涯交流的 Tinder-like 跨領域配對平台。
- **專案性質：** MVP Prototype（純前端切版與互動驗證，無真實後端 API 與資料庫）。
- **核心交付物：** 使用 Next.js 開發之 Web App，具備假登入、卡片滑動配對 (Swipe)、破冰邀請審核、假聊天室與點數模擬。
- **五週後預期成果：** 產出流暢且可線上 Demo 的 Vercel 部署版本，能在行動裝置螢幕上完整展示「探索 -> 邀請 -> 配對 -> 聊天」的 E2E 使用者旅程。

## 3. 實作策略總覽
- **順序安排：** 先確立專案架構與全域狀態（Zustand + Mock Data），再進行各頁面切版與路由，最後攻克高難度的 Swipe 動態互動與 Edge Cases 處理。
- **哪些先做：** Next.js App Router 基礎建置、Vercel CI/CD 串接、共用 UI 元件庫（Button, Modal）、Zustand Mock Store 架構。
- **哪些後做：** 高階動畫微調、點數兌換高併發的 Error Flow 模擬、Empty States (無資料狀態)。
- **哪些可以並行：** UI/UX 設計定稿可與「前端架構基礎與 Mock Data 定義」並行進行。
- **哪些不能太早做：** 在確保 Swipe 套件可行性前，不要把卡片 CSS 全部刻死。
- **技術驗證（PoC）：** 第一週必須建立獨立分支，去測試 `framer-motion` 或 `react-tinder-card` 的物理滑動手感，確認 Prototype 開發效率。

## 4. Workstreams
- **Product / PM alignment：** 釐清各項 Edge case UI 字眼與 User Journey 順暢度，並提供 Demo Script。
- **Design / UI finalization：** 提供 Figma 設計稿，明確標註 RWD (max-width: 430px) 佈局限制與 Swipe 動畫預期效果。
- **Frontend architecture：** 建立 Next.js (App Router) 骨架、Tailwind 設置、Zustand store 狀態規劃。
- **Route & navigation：** 切分 Auth 群組與 Main 群組，實作 Bottom Navigation 與簡單路由保護機制。
- **Mock data / state：** 定義清楚的 TypeScript 介面 (UserProfile, RequestItem, ChatRoom 等)，並寫死初始的假資料。
- **Auth / guard demo flow：** 實作 Demo 登入頁 (`/login`) 並將狀態寫入 localstorage，不用串接真實 OAuth。
- **Core page implementation：** 開發 Explore 卡片頁、Requests 邀請匣、Messages 對話視窗、Profile 頁面。
- **QA / test readiness：** 針對破冰文字字數驗證、AC（可用額度防空機制）與錯誤情境規劃測試步驟與 Unit Tests。
- **GitHub / Vercel / CI/CD setup：** 設定 PR 規則與 GitHub Actions 自動部署預覽環境、掛載 ESLint / TS Check。
- **Demo hardening：** 收尾高頻次當機可能點，確認防止 Demo 途中因重整 (Refresh) 造成狀態歸零。

## 5. 五週總覽
- **Week 1：** 專案地基與技術驗證 (Project Setup & Swipe PoC)
- **Week 2：** 路由架構與核心狀態 (Routing & Global State Management)
- **Week 3：** 核心配對互動開發 (Swipe Interaction & Quota Logic)
- **Week 4：** 業務流程補齊 (Requests Inbox, Chat UI & Coin Store)
- **Week 5：** 品質優化與交付準備 (Polishing, Edge Cases & Demo Freeze)

## 6. Detailed Weekly Plan

### Week 1：專案地基與技術驗證
- **本週目標：** 建立基礎建設，排除最大技術風險（Swipe 動畫套件評估）。
- **本週核心產出：** Git Repo、Vercel Preview URL、確認的 Swipe 技術方案。
- **主要工作項目：**
  1. 初始化 Next.js App Router 專案與 Tailwind CSS。
  2. 設定 GitHub Repo，加入 ESLint/Prettier，並開啟 Branch Protection (`main` 需要 PR 合併)。
  3. 綁定 Vercel Project，確定 PR 自動產生 Preview URL。
  4. **PoC：** 獨立拉分支測試 `framer-motion` vs `react-tinder-card` 拖曳手感。
  5. 根據 Spec 撰寫 `types/index.ts` 與 `mocks/data.ts` (核心資料結構)。
- **每項任務目的：** 透過及早確立架構與工具鏈，消除開發中後期的不確定性，特別是滑動卡片的驗證至關重要。
- **每項任務的依賴：** PoC 依賴基礎的 Next.js 與 Tailwind 原型。
- **是否可並行：** DevOps 設置與 PoC 可並行；Data Flow 設計亦可並行。
- **本週交付物：** 一個能正常部署在 Vercel 並顯示 `/explore` 空白頁面的 Repo；一份 Swipe 方案評估結論。
- **本週驗收方式：** 提交測試用 PR 能看到 Vercel Bot 派發正確的 URL，且無編譯錯誤。
- **本週風險與注意事項：** 對 App Router 的 Client/Server component 邊界不熟可能導致報錯；對策為嚴格把關 `'use client'` 的宣告位置。

### Week 2：路由架構與核心狀態
- **本週目標：** 完成應用框架，打通各頁面導航流程，掛載全域 Mock 狀態。
- **本週核心產出：** 包含 Login 到各 Tab 切換的完整 UI 骨架。
- **主要工作項目：**
  1. 建立 Zustand Store (`useAppStore`)，包含 `currentUser`, `deck`, `coins`, `swipeQuota`，並啟用 localstorage 持久化。
  2. 實作 Demo 登入頁 (`/login`) 並透過 Middleware (或 HOC) 加上路由保護策略。
  3. 實作 Bottom Navigation Layout 供主頁面群組使用。
  4. 切出基本的 UI 原子元件（`Button`, `Input`, `BottomSheet`）。
- **每項任務目的：** 讓後面的開發可以直接存取 State，不用煩惱 Props 傳遞與畫面切換的問題。
- **每項任務的依賴：** 需等待 Week 1 的 Repo 基礎與 Type 介面設定完成。
- **是否可並行：** 切出共用 UI 元件可與 Zustand Store 架構並行。
- **本週交付物：** 一個網頁，登入後可透過底部選單切換 Explore / Requests / Messages / Profile (皆為靜態空殼)。
- **本週驗收方式：** 隨意在 Tab 中切換並重新整理網頁，仍能保持在該分頁且未被登出。
- **本週風險與注意事項：** Mobile Device `100vh` 造成底部 Nav 被原生瀏覽器工具列遮擋；對策為 CSS 全面採用 `100dvh`。

### Week 3：核心配對體驗開發
- **本週目標：** 完成整份 Prototype 中最困難的卡片右滑/左滑與額度扣除邏輯。
- **本週核心產出：** 順滑的 `/explore` 頁面與破冰發送體驗。
- **主要工作項目：**
  1. 切版完成 `SwipeCard` 元件 (頭像、標籤、彈出 Bio)。
  2. 整合 PoC 驗證過的 Swipe 手勢功能。
  3. 實作右滑彈出 `IcebreakerModal`，並檢查「破冰文字限 50 字」的字數運算防呆。
  4. 串接 Zustand Store，送出邀請後扣除 1 次每日額度，並將該卡片從 Deck 移除。
  5. AC1 實踐：當 `swipeQuota === 0` 時向右滑強制回彈，並跳出阻擋 Toast。
- **每項任務目的：** 實踐 PRD 的「核心互動機制」，驗證這個 App 的主要價值。
- **每項任務的依賴：** 依賴 Week 2 定義完成的卡片狀態列與 Component 元件。
- **是否可並行：** 卡片切版與 Modal 驗證邏輯可以獨立分工開發。
- **本週交付物：** 在手機版面上流暢進行左右滑動判定，填寫破冰並能正常耗盡額度。
- **本週驗收方式：** QA 連續往右滑 5 次發送，檢查第 6 次是否徹底無法滑動並出現提示。
- **本週風險與注意事項：** 動畫手感生硬；對策：快速與設計師確認摩擦力、回彈參數的體感數據。表單狀態若沒跟 Swipe 同位可能引發 Memory leak 或連鎖 Bug。

### Week 4：邀請審核、聊天與商城機制
- **本週目標：** 補齊周邊業務流程，使整個 E2E Journey 能閉環完成。
- **本週核心產出：** 邀請匣處理、假聊天室與商城模擬。
- **主要工作項目：**
  1. 實作 `/requests` 頁：顯示收到的 Pending 對象並帶有接受/婉拒選項（點擊後更新 Store 將該對象轉入 ChatRooms）。
  2. 實作 `/messages` 列表與 `/messages/[id]` 對話視窗，包含自己發送文字訊息置底滾動的功能。
  3. 實作 `/profile` 中的 `CoinStoreModal`，模擬兌換商品的 `Promise`，並實作用 `setTimeout` 包裝的 50% 鎖庫存失敗提示 (防超賣 Mock)。
- **每項任務目的：** 補足配對成功後的後續體驗以及點數扣除情境，展示 AC2 (Atomic Operation 模擬)。
- **每項任務的依賴：** 必須先能在 Week 3 生成一筆「已發出的邀請」，才方便在 Week 4 做確認流程。
- **是否可並行：** 邀請匣、假聊天室與商城三者完全可以獨立實作與切版。
- **本週交付物：** 對話清單能正確新增紀錄，且可在商城點擊扣除硬幣。
- **本週驗收方式：** 進入邀請匣接受一則模擬的邀請（Jason），並自動轉至聊天室完成 10 句文字對答。
- **本週風險與注意事項：** Store 內的 Array 操作會變極其複雜；對策為確保 Zustand reducer 函數保持單一職責，並多編寫邊界檢查。

### Week 5：品質優化與交付
- **本週目標：** 清除 Edge Cases 與 UI 跑版，將版本鎖定可供外部 Demo。
- **本週核心產出：** 穩定的 Release Candidate (RC) 版，完成 Demo Script 確認。
- **主要工作項目：**
  1. 實作所有 Empty State：如「滑空卡片池」、「無待處理邀請」、「無訊息」的插圖及提示語。
  2. 加入 Ghosting 提示 Banner 等等單純前端 Mock 顯示。
  3. 桌面版防破圖防護：確保如果用 Mac 螢幕開，網頁會強制套用 `max-width: 430px` 並置中。
  4. 執行 Manual QA Checklist，清除 Layout Shift 或是 iOS/Android 特有版面問題。
  5. 執行 Feature Freeze，所有對 `main` 發出的 PR 僅限於 Bug fixing。
- **每項任務目的：** 不讓低級錯誤毀掉 Demo 當天的質感，確保跨裝置瀏覽器順利呈現。
- **每項任務的依賴：** 所有前導的開發必須在 Week 4 前落地。
- **是否可並行：** 全員分派 Bug Ticket 同時修改，不可新增功能。
- **本週交付物：** 無當機 Bug 且畫面符合規格的 Vercel Production Link。
- **本週驗收方式：** PM 根據 Demo 腳本順暢跑完，毫無卡頓也無狀態錯亂。
- **本週風險與注意事項：** 臨時發現「若一開場把滑動次數扣光就沒辦法 Demo 聊天室」；對策：在開發與 QA 時把 Quota 改為無限大或提供一鍵 Reset 按鈕，Demo 前再恢復正常數值。

## 7. 關鍵技術決策點
| 決策內容 | 最晚應拍板週次 | 不拍板的後果 | 建議保守方案 |
| -- | -- | -- | -- |
| **滑動動畫套件 (Swipe Library)** | Week 1 | 延誤整個核心互動機制的實作，導致 Week 3 開天窗。 | 直接採用 `react-tinder-card` 快速打通，若最後一週有餘裕再改由 `framer-motion` 手刻。 |
| **資料持久化方式 (Mock State Persist)** | Week 2 | QA 或 Demo 途中如果不小心 Refresh 網頁，資料會恢復預設，導致流程中斷。 | 使用 `zustand/middleware/persist` 將 State 綁定 `localStorage`，保證刷新存在。 |
| **元件渲染策略 (Server vs Client)** | Week 1 | 將互動綁死在 Server Component 導致狀態難以跨頁面存取，浪費時間大重構。 | 全部大量採用 `'use client'`，本 Prototype 專注互動而非極致 SEO。 |

## 8. GitHub / Vercel / CI/CD 里程碑
- **Week 1 (Day 1)：建立 Repo，連結 Vercel** (確保 Production/Preview 雙環境暢通)。
- **Week 1 (Day 3)：增加最小 CI**（設定 PR GitHub Actions 自動執行 `tsc --noEmit` 與 `eslint`）。
- **Week 2 結尾：完成 Auth & Layout 佈署驗證**。
- **Week 5 (Day 1)：Freeze Main Branch**，禁止任何非 Bug-fix 的功能合併。
- **Week 5 (Day 4)：建立獨立的 Demo Branch**（選配），確認 Demo 當日的短網址與網域配置正確。

## 9. Definition of Done
- **功能層：** MVP 要求之流程 (登入、破冰驗證、配對、接受邀請、本機假發言 10 句、商城點數模擬) 可順暢單向完成。
- **UI 層：** 桌面端縮至 430px 置中；行動端能順應不同長寬螢幕，不會被系統列遮擋 `100dvh`。
- **路由與互動層：** 未授權登入下點開其餘網址皆會導向 `/login`，所有表單不正確輸入都會鎖定 `disabled` 狀態不可操作。
- **測試層：** 單元測試覆蓋破冰字數檢查邏輯、點數模擬增減邏輯；QA 完成 E2E Manual Test 未發現重啟或死機。
- **部署層：** `main` 分支在 Vercel 建置綠燈不報錯，且線上版展示狀態與本地端開發結果一致。
- **Prototype 限制說明：** 開發團隊成功展示此為完全前端依賴 `localStorage` 存放的體驗版，不包含網路後端處理層。

## 10. Demo Readiness Checklist
- [ ] **重置開局：** 已建立清除本機 `localStorage` 的功能，確保打開預設首頁呈現完整的初始 User B 首抽卡片。
- [ ] **畫面尺寸：** 投影 Demo 狀態下，版面置中且不會因為放大縮小造成元件解體。
- [ ] **次數阻擋：** 送出 5 次破冰邀請後，再進行滑動確實被卡死，跳出對應失敗訊息。
- [ ] **表單保護：** 破冰對話字數輸入 51 字被自動截斷或阻止送出。
- [ ] **並發模擬：** 進入商城兌換時，觸發了故意寫死的 Error Modal 表達出商品搶空機制（且沒扣到點）。
- [ ] **對話測試：** 接受配對後，假聊天室能把畫面捲動到最底下，看到歷史加上剛剛發送的文字泡泡。

## 11. 風險清單與對策
| 風險情況 | 問題描述 | 應對對策 |
| -- | -- | -- |
| **PRD/Spec 模糊** | 搜尋條件 (Filter) 過濾方式沒明確寫出交集運算或聯集運算。 | **對策：** 實作寫死的 Mock 反應，點擊篩選只不過濾假陣列的特定數量，不做極複雜交叉關聯比對，以 UI 展示為主。 |
| **技術風險** | `framer-motion` 物理慣性非常難調。 | **對策：** 設定 Week 1 Timebox (4~6小時) 內必須評估出結果，若不行就轉降級。 |
| **設計延遲風險** | UI 設計圖如果難趕上 Week 2 的切版進度。 | **對策：** 使用 Tailwind 預設的灰階元件快速打底，後續再替換配色及字型。 |
| **真實資料與 Mock 差距** | 文字長短在真實世界落差極大（可能打幾百字），撐破卡片。 | **對策：** 所有 Bio 設計都強制加入 `line-clamp-3` 及「展開更多」按鈕。聊天氣泡加上 `break-words`。 |
| **Demo 假身分被當真** | Stakeholders 誤以為我們已有完整的資安登入認證或資料庫系統。 | **對策：** 介面上明顯處加上 `(Mock / MVP Preview)` 小浮水印，或事先打好預防針。 |
| **時程壓力** | 若最後發現聊天室細節刻不完。 | **對策：** 優先捨棄 Coin Store 商城的完整性；最壞情況下只展示卡片能滑動和送出邀請的局部。 |

## 12. 執行紀律
- **後續寫 Code 遵循方式：** 每週的第一個 PR 必須對齊當週「核心產出」，開發者需依賴此文件的 Week 1 ~ Week 5 敘述建立 Jira/GitHub Issues 進行追蹤排程。
- **什麼情況可偏離計畫：** 發現特定第三方套件或 Next.js 升級存在無法抗拒的 bug 需調整技術選型時，經過 PM 知會。
- **什麼情況不可偏離計畫：** 任何試圖偷帶「不在 PRD 範圍的真實系統建置」（如：串接真實 Firebase, 搞真實 DB 或真實 Auth）。這會嚴重毀掉 MVP 5 週順產目標。
- **偏離時的紀錄方式：** 當某週發生 Scope 削減或移期，必須更新這份 `implementation_plan_v1.md` 的修訂紀錄區，並重新對齊後續週次的 Checklist。
