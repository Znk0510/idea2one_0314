# 文件資訊
* **文件名稱：** Let's Have a Coffee (CareerSwipe) 前端實作規格書 (Spec)
* **文件版本：** v1.0
* **文件狀態：** Ready for Implementation
* **最後更新日期：** 2026-03-15
* **文件目的：** 提供前端工程師、QA 與 AI Coding Agent 具體可執行的實作指南，確保 Prototype 開發符合產品需求。
* **來源：** Spot (Problem Discovery) & PRD (v1.0 - 青年職涯與跨領域交流配對平台)
* **參考依據：** 官方 Next.js (App Router) 文件、Vercel 部署指南

# 前言
## Spec 目的
將 PRD 的商業需求與使用者體驗轉化為具體的系統架構、元件定義、狀態管理與技術實作標準。

## 文件定位
本文件為開發階段的最高指導原則。涵蓋前端架構、UI/UX 互動、Mock Data 結構與測試要求。

## 與 PRD 的關係
嚴格對齊 PRD v1.0。PRD 負責「做什麼 (What) 與為何做 (Why)」，本 Spec 負責定義「如何做 (How) 與架構長怎樣」。

## 本文件適用範圍
本次實作專注於 **MVP Prototype (Figma / 前端切版與互動驗證範圍)**。包含前端路由、卡片滑動互動、Mock Data 狀態流轉，不包含真實後端 API 與資料庫建置。

---

# 開發範圍與限制
## 本次實作範圍
* **配對機制**：基於 5-10 張 Mock 用戶卡片的滑動展示與互動動畫 (Swipe Right/Left)。
* **聊天室**：本地狀態 (Local State) 的文字氣泡呈現與傳遞。
* **註冊驗證**：Demo 級點擊跳轉流程（不串接真實 OAuth 或 OTP）。
* **配對邏輯**：A 發送邀請附帶破冰訊息 -> 本地狀態更新 -> 於邀請匣顯示。
* **點數機制**：前端狀態模擬扣點與加點的 UI 回饋。

## 不在本次範圍
* 語音 / 視訊通話功能。
* 履歷健檢工具、社群論壇 (Feed)。
* 商業化變現與金流串接。
* 真實的 WebSockets 即時通訊。
* 真實資料庫與分散式交易鎖 (Transaction Lock)。

## Prototype 限制
* 資料將儲存於 Client-side (如 Zustand store + localStorage)，重整網頁後若未做持久化處理，狀態將重置或恢復預設 Mock Data。
* 點數扣除與防超賣的「Atomic Operation」將以前端 `Promise` 加上 `setTimeout` 模擬非同步與 Error Modal，無真實 DB Lock。

## 風險提醒
* 滑動卡片 (Swipe) 的物理動畫手感在不同行動裝置瀏覽器上可能有差異，需依賴可靠的動畫函式庫 (如 Framer Motion) 並保留調校時間。

---

# 技術基準
* **Framework**：Next.js (最新官方穩定版，使用 App Router)。
* **Router**：App Router (`app/` 目錄結構)。
* **Language**：TypeScript (Strict Mode)。
* **Styling**：Tailwind CSS (搭配 `cn` / `clsx` / `tailwind-merge` 處理動態 class)。
* **Deployment target**：Vercel。
* **Git-based workflow**：GitHub (Feature branch -> PR -> Main)。
* **Preview / Production 邏輯**：
  * PR 發起後觸發 Vercel Preview Deployment 供 QA 與 PM 檢視。
  * Merge 至 `main` 分支後自動觸發 Production 部署。
* **Mock Data**：全面使用 Mock Data。資料統一宣告於特定目錄，透過前端狀態管理庫進行跨頁面存取。
* **Auth / Session**：
  * **目前 (Demo)**：使用前端 Context 或 Store 紀錄 `isAuthenticated: boolean` 與假身分，實作 Demo 級路由保護 (Route Protection)。
  * **未來 (正式)**：將替換為 NextAuth.js (Auth.js) 處理 `.edu.tw` 與 LinkedIn OAuth。

---

# 專案結構建議
為符合 Next.js App Router 最佳實踐與 Prototype 維護性，建議採用以下結構：

```text
src/
├── app/
│   ├── (auth)/             # Route Group: 登入/註冊 (Demo)
│   │   └── login/page.tsx
│   ├── (main)/             # Route Group: 登入後主要畫面 (套用 Bottom Navigation Layout)
│   │   ├── explore/page.tsx   # [Tab 1] 探索
│   │   ├── requests/page.tsx  # [Tab 2] 邀請匣
│   │   ├── messages/          # [Tab 3] 聊天
│   │   │   ├── page.tsx       # 列表
│   │   │   └── [id]/page.tsx  # 單一聊天室 (不套用 Bottom Nav，或獨立 Layout)
│   │   └── profile/page.tsx   # [Tab 4] 個人
│   ├── layout.tsx          # Root Layout (載入字體、全域 Providers)
│   └── globals.css         # 全域 Tailwind CSS
├── components/
│   ├── ui/                 # 共用原子元件 (Button, Input, Modal, BottomSheet)
│   └── features/           # 業務邏輯元件 (SwipeCard, IcebreakerModal, ChatBubble)
├── lib/
│   └── utils.ts            # 工具函式 (classnames 處理, 日期格式化)
├── store/                  # 狀態管理 (Zustand 或 Context)
│   └── useAppStore.ts      # 存放 Mock User, Swipe Quota, Coins, Messages 狀態
├── mocks/
│   └── data.ts             # 預設的 User A, User B 等 Mock Data 定義
└── types/
    └── index.ts            # TypeScript 介面定義 (User, Message, Request)

```

**切分理由：**

1. **Route Groups (`(auth)`, `(main)`)**：允許登入頁與主應用程式擁有不同的 Layout（例如主應用需常駐 Bottom Navigation，登入頁不用），且不會影響 URL 路徑。
2. **`store/`**：因為是 Prototype，需要跨頁面保持「滑動後的卡片狀態」、「發送出去的邀請」與「扣除的點數」，使用狀態管理庫（如 Zustand）可避免複雜的 Props Drilling，並可輕鬆掛載 `localStorage`。

---

# 路由與頁面規格

| 路由路徑 | 頁面目的 | 使用者情境 (When/What/Where) | 畫面區塊 | 導頁與錯誤處理規則 |
| --- | --- | --- | --- | --- |
| `/login` | Demo 登入 | 首次進入網站，點擊「Demo 登入」進入主應用。 | Logo, 假登入按鈕。 | 點擊後將 Store `isAuth` 設為 true 並導向 `/explore`。 |
| `/explore` | **[Tab 1]** 尋找配對 | 查看推薦卡片，左滑 Pass，右滑觸發邀請。 | Filter 觸發鈕, SwipeCard 疊放區, 底部 Pass/Request 按鈕。 | 每日滿 5 次邀請時跳出 Toast/Modal 阻擋。無卡片時顯示 Empty State。 |
| `/requests` | **[Tab 2]** 處理邀請 | 查看收到的破冰邀請，決定接受或婉拒。 | Pending List (頭像、身分、破冰預覽), 接受/婉拒按鈕。 | 無邀請時顯示「目前尚無新邀請」。接受後狀態移至聊天室。 |
| `/messages` | **[Tab 3]** 聊天列表 | 查看已配對成功的聊天室清單。 | 對話列表 (頭像、最新訊息、時間)。 | 點擊單一列導向 `/messages/[id]`。 |
| `/messages/[id]` | 單一聊天室 | 與配對對象傳送文字訊息。 | 頂部 Header (對方狀態), 訊息對話框, 底部輸入區。 | 模擬發送，將訊息加入 Store。若為無效 ID 導回 `/messages`。 |
| `/profile` | **[Tab 4]** 個人檔案 | 查看/編輯個人狀態、標籤，進入點數商城。 | 使用者基本資訊, Coin 餘額入口, 標籤展示區。 | 未授權者若直接輸入網址，透過 Middleware 或 Layout 導回 `/login`。 |

---

# Server / Client 邊界

* **Server-First 思維適用處**：
* Layouts (`app/layout.tsx`, `app/(main)/layout.tsx`)。
* Metadata 宣告 (Title, Description)。
* 若未來接真實 API，資料 Fetch 應優先在 Server Component 進行，再傳給 Client。但在本 Prototype 中，由於重度依賴前端 Mock Store，大部份頁面將作為 Client Component 運行。


* **強制 Client Component (`'use client'`) 適用處**：
* `/explore`：卡片滑動需要綁定 Touch/Drag 事件與手勢動畫。
* `IcebreakerModal` / `BottomSheet`：需處理表單輸入 (`onChange`) 與開關狀態。
* `store/` 依賴：任何使用 Zustand 或 React Context 取出跨頁面互動狀態的元件。


* **避免過度 Client 化**：
* UI 的靜態圖示 (Icons)、不牽涉狀態的排版 Wrapper 仍應盡量保持輕量。



---

# 畫面區塊與元件規格

## 1. 元件：`SwipeCard`

* **用途**：展示配對對象資訊，支援手勢拖曳。
* **顯示內容**：頭像背景、暱稱、當前狀態、我想探索 (Tags)、我能分享 (Tags)。點擊可展開詳細 Bio。
* **輸入 / Props**：`user: UserProfile` 介面資料。
* **輸出 / Events**：`onSwipeLeft(userId)`, `onSwipeRight(userId)`。
* **狀態**：`isBioExpanded` (boolean)。
* **互動行為**：拖曳超過卡片寬度 30% 放開即觸發 Event 並飛出畫面；未滿 30% 則回彈至中央。

## 2. 元件：`IcebreakerModal`

* **用途**：右滑後觸發，強製作答破冰訊息。
* **顯示內容**：對方頭像縮圖、Textarea 輸入框 (最多 50 字)、字數計數器、確認送出按鈕、取消按鈕。
* **狀態**：`message` (string), `isSubmitting` (boolean)。
* **錯誤狀態**：若字數為 0 或超過 50，禁用 (Disabled) 確認按鈕。
* **成功行為**：點擊送出後，模擬延遲 500ms，更新全域 Store (扣除每日額度、新增一筆 Request 紀錄給對方/或存入己方寄出紀錄)，關閉 Modal 並播放成功 Toast。

## 3. 元件：`CoinStoreModal` (點數商城模擬)

* **用途**：展示點數兌換機制並驗證 AC 2 (Atomic Operation 模擬)。
* **顯示內容**：目前點數餘額、定價 300 點的商品按鈕。
* **互動行為**：
1. 點擊兌換。
2. 進入 `loading` 狀態 (Button spinner)。
3. 執行 Promise：模擬 50% 機率成功 (扣除 300 點並發放票券)，50% 機率失敗 (觸發「商品剛剛被搶空了」 Error Modal，**不扣點**)。



---

# 資料與 Mock Data 規格

## 檔案位置建議

* `/src/mocks/data.ts` 存放初始靜態資料。
* `/src/store/useAppStore.ts` 初始化時載入上述資料。

## 資料模型 (TypeScript Interfaces)

```typescript
type Tag = string;

interface UserProfile {
  id: string;
  name: string;
  status: string;           // e.g., "台大社會系 大三 / Google SWE"
  exploreTags: Tag[];       // 限制 3 個
  shareTags: Tag[];         // 限制 3 個
  bio: string;
  avatarUrl: string;
}

interface RequestItem {
  id: string;
  senderId: string;
  receiverId: string;
  icebreakerMessage: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

interface ChatRoom {
  id: string;
  participantIds: string[];
  messages: ChatMessage[];
}

interface AppState {
  currentUser: UserProfile;
  swipeQuota: number;       // 今日剩餘次數，預設 5
  coins: number;            // 預設給予 300 供測試
  deck: UserProfile[];      // 待滑動的卡片池
  requests: RequestItem[];  // 收到的邀請
  chatRooms: ChatRoom[];    // 進行中的對話
}

```

## 初始資料設定

* 依據 PRD 建立 **User A (Kai)** 與 **User B (Jason Lin)**。
* 將當前登入者預設為 User A。
* Deck (卡片池) 放入包含 User B 在內的 5-10 筆假資料。

---

# 驗證 / 權限 / Session Flow

* **進入條件**：直接訪問 `/` 會看到 Landing Page，必須點擊「進入 Demo」按鈕。
* **Route Protection 規則**：
* 利用 Middleware (`middleware.ts`) 或高階元件 (HOC) 檢查。
* 若 `isAuthenticated === false` 且訪問 `/explore` 等保護路由，重導向至 `/login`。


* **Demo 做法**：
* 不實作真實密碼與 Token。
* `isAuthenticated` 存在 `localStorage`，點擊即為 true。


* **正式產品未來替換方式**：
* 改用 NextAuth.js，配置 Email Provider (限 `.edu.tw` regex) 與 LinkedIn Provider。
* Middleware 替換為 `export { default } from "next-auth/middleware"`。



---

# 狀態與互動規格

* **表單狀態**：Icebreaker 訊息即時監聽 length，不符合規範即時呈現紅色警告文字，並 disabled 送出按鈕。
* **清單狀態 (Requests)**：接受或婉拒後，該卡片需有縮放消失 (Scale out) 動畫，再將其從 DOM 移除，避免生硬閃爍。
* **狀態變化方式 (邀請發送)**：
1. 向右滑動 Jason Lin。
2. 填寫破冰並送出。
3. 檢查 `swipeQuota > 0`。若為 0 則回彈並報錯。
4. `swipeQuota - 1`。
5. 將對象從 `deck` 移除。


* **重複提交處理**：所有 API 模擬動作 (如送出破冰、接受邀請、兌換商品) 按鈕點擊後即進入 `isSubmitting` 狀態，遮罩並顯示 Spinner，防止連點。

---

# RWD / UX / Accessibility 規格

* **Mobile First 要求**：因產品性質類似 Tinder，開發以行動裝置佈局為主。若在桌機瀏覽，應將 App 畫面限制在 `max-width: 430px`，並置中顯示（外圍留白或上背景色），模擬手機 App 體驗。
* **點擊區域 (Touch Targets)**：所有按鈕、Tab 點擊區域需大於 `44px * 44px`。
* **對比與可讀性**：Tag 背景色與文字、卡片背景與文字需符合 WCAG AA 級對比度標準。
* **狀態辨識**：錯誤狀態不可只靠紅色辨識，需帶有明確 Icon (如 ⚠️) 或文字說明 (如 "字數不可為空")。
* **長內容處理**：
* Bio 文字過長時預設隱藏，透過「查看更多」展開。
* 聊天室訊息過多時，必須啟用 `overflow-y-auto`，並在發送新訊息時自動捲動至最底部 (`scrollIntoView`)。



---

# 錯誤與例外處理

| 情境 | 處理方式 (UI/UX 行為) |
| --- | --- |
| **滑動次數耗盡** | 拖曳右滑時強制卡片回彈，彈出 Toast：「今日 5 次邀請額度已用完，請明天再來！」 |
| **卡片池滑空** | 顯示 Empty State：「目前沒有符合條件的對象了，試試放寬篩選條件吧！」 |
| **點數兌換高併發 (Mock)** | 觸發商品搶空邏輯時，關閉 Loading，彈出 Modal 提示：「商品剛剛被搶空了」，且餘額數字保持不變。 |
| **訊息傳送超時** | 訊息氣泡旁顯示紅色驚嘆號，點擊可「重新傳送」。 |
| **表單錯誤輸入** | 破冰訊息超過 50 字截斷或顯示紅字；空白時送出按鈕鎖死。 |
| **單方面不回覆 (Ghosting)** | Prototype 階段：點開配對成功的聊天室，若最後一則為破冰訊息，且無新訊息，UI 底部自動顯示提示 Banner：「[對方] 正在等待你的回覆喔！簡單打個招呼吧。」 |

---

# 測試掛鉤需求

* **Unit Test 適合範圍**：
* 點數計算邏輯 (`calculatePoints(actionType)`)，包含完善檔案 +50、雙重認證 +150、每日登入 +5 等。
* 字數驗證函式。


* **Integration Test 適合範圍**：
* 扣除點數與發放票券的 Atomic 模擬函式，確保狀態不會出現不一致。


* **E2E Test 適合範圍 (User Journey)**：
* A 點擊右滑 -> 填寫破冰 -> 送出 -> 檢查額度減少 1。
* 進入邀請匣 -> 點擊接受 -> 確認對象移轉至聊天室列表 -> 進入聊天室可看到該破冰訊息。


* **Manual QA 驗證重點**：
* 拖曳卡片的「手感」與流暢度。
* 跨裝置 (iOS Safari / Android Chrome) 的 100vh 問題與 Bottom Sheet 彈出遮罩體驗。
* 桌機版 `max-width` 限制的呈現。



---

# 部署與環境規格（高層）

* **GitHub Repo 前提**：專案託管於 GitHub，設定 Branch Protection Rules（`main` 分支需 PR 才能合併）。
* **Vercel 部署假設**：
* 根目錄綁定 Vercel Project。
* Build Command 預設使用 `next build`。
* Node.js 版本設定為 `20.x`。


* **CI/CD 最低要求**：
* PR 建立時自動執行 TypeScript Type Check (`tsc --noEmit`) 與 ESLint 檢查。
* Vercel 針對每一個 PR 產生 Preview URL 供設計與 PM 走查。



---

# 不做事項

（嚴格界定 Prototype 範圍，防堵 Scope Creep）

1. 不串接任何真實後端 API、資料庫 (PostgreSQL/MongoDB) 與 Redis 快取。
2. 不實作真實 WebSockets，對話僅限本地自己發送、自己看到。
3. 不實作「檢舉並封鎖」後台審核機制，前端僅做按鈕切版。
4. 不實作防刷對話偵測的自然語言處理，僅做字數或句數的 Mock 計算。
5. 不實作真實 Email 信箱認證信發送。

---

# 假設與待確認事項

1. **Swipe 動畫套件**：假設前端團隊使用 `framer-motion` 實作手勢與物理動畫。若開發成本過高，是否允許改用開源的 Tinder Card UI 套件（如 `react-tinder-card`）？（需在 Implementation Plan 拍板）。
2. **狀態持久化**：假設 Prototype 驗證過程可能重新整理網頁，需確認是否需要將 Zustand store 綁定 `localStorage` (persist)？預設採用綁定，以免 QA 測試到一半重整資料全失。
3. **Filter 邏輯**：PRD 提到條件篩選器，但在 mock data 數量極少 (5-10筆) 的情況下，假設 Filter 僅做 UI 展示，或僅做極簡易的全端陣列過濾 `filter()`，不實作複雜的交集聯集搜尋。

---

# 給 Build / Test 的交接備註

* **給 Frontend (Implementation)**：
* 請優先拍板：Swipe 卡片的實作方式（手刻 Framer Motion 還是找現成套件）。這會大幅影響開發時程。
* 開發時務必注意手機端瀏覽器的 `100vh` 問題，建議使用 Tailwind 的 `h-[100dvh]` 確保底部選單不會被瀏覽器導覽列遮擋。
* 點數商城的「Transaction Rollback」雖然是後端名詞，但在前端必須用 Try-Catch 包裝 Promise，並確保 State 改變的同步性，寫死一段 throw Error 的路徑供展示。


* **給 QA (Testing)**：
* 請優先覆蓋：卡片滑動操作與每日 5 次配額限制的邊界條件 (第 5 次與第 6 次的行為)。
* 請留意「破冰訊息字數 50 字」的限制測試，包含邊界值 (0, 1, 50, 51)。
