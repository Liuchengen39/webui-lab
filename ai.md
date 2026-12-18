# AI Pair Programming Log (W01–W12)

> 整理 W01–W12 每週紀錄中「我如何使用 AI、採納或調整建議，以及如何驗證」。
> 提示與摘要依各週紀錄整理；沒有測試證據的項目不視為已完成。

---

# W01 Learning Log

## 1. 本週 Project Goal
請 AI 協助建立容易理解的開發流程、Git 初始化原則與初始專案架構。

## 2. 本週完成
- [x] 詢問 `.gitignore` 的作用及時機
- [x] 詢問 LF / CRLF 警告原因
- [x] 詢問原生前端專案的初始分層

## 3. 問 AI 的三個重要問題
- [x] Q1：為什麼要在 `git add` 前建立 `.gitignore`？— 已追蹤檔案不會因新增忽略規則而自動移除。
- [x] Q2：LF 轉 CRLF 是錯誤嗎？— 通常是格式警告，仍要看 Git 狀態確認是否加入成功。
- [x] Q3：初始專案架構怎麼安排？— 先依 HTML、CSS、JavaScript、資料和文件分層。

### Q1
**Prompt:** 為何先建 `.gitignore`，事後補上會如何？  
**AI 建議摘要:** 忽略規則主要影響尚未追蹤的檔案；若 Secret 已提交，需另外處理歷史並輪替憑證。  
**我原本不知道什麼:** 以為後補 `.gitignore` 會自動停止追蹤。  
**我驗證的方法:** 建立測試檔並查看 `git status`。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用先建立忽略規則，並只保留目前專案需要的內容。

### Q2
**Prompt:** Windows 上 LF / CRLF 警告是什麼，如何處理？  
**AI 建議摘要:** 解釋換行格式轉換，並建議以 `.gitattributes` 規範 Repository。  
**我原本不知道什麼:** 警告不一定代表 `git add` 失敗。  
**我驗證的方法:** 檢查 `git status` 和 Git 設定。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用統一換行設定，不隨意關閉 Git 檢查。

### Q3
**Prompt:** 原生 HTML / CSS / JavaScript 專案如何分層？  
**AI 建議摘要:** 依檔案責任分開管理，避免初期引入不需要的框架。  
**我原本不知道什麼:** 把樣式與程式散放會增加維護成本。  
**我驗證的方法:** 在瀏覽器確認相對路徑載入正常。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用分層，拒絕不必要的大型框架。

## 4. Web Concept of the Week
AI 協助我釐清 Git 忽略規則、暫存區與遠端 Repository 的差異，並把建議連回實際指令驗證。

## 5. Debugging Record
**Problem:** `git add` 出現換行警告。  
**Error / symptom:** LF / CRLF 訊息。  
**Root cause:** Git 與工作目錄可能採用不同換行格式。  
**How I found it:** 依 AI 建議檢查 status 和設定。  
**Fix:** 採用專案層級的換行規則。

## 6. Security Check
- [x] 請 AI 說明 `.env`、Token 和 Git 歷史風險
- [x] 以 `git status` / diff 驗證，而非只依賴文字建議

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 將 Git 概念拆成可以實際驗證的命令。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 通用設定可能過多，需自行縮小到專案需要的部分。  
**如果下次自己做，我會：** 提問時說明作業系統、技術棧和專案規模，並用 Git 狀態驗證建議。

---

# W02 Learning Log

## 1. 本週 Project Goal
請 AI 協助設計簡單的頁面骨架、語意標籤與 Project Milestone。

## 2. 本週完成
- [x] 以實際頁面討論語意化 HTML
- [x] 取得 CSS 分離建議
- [x] 整理專題需求與 MVP

## 3. 問 AI 的三個重要問題
- [x] Q1：為什麼不全部使用 `<div>`？— 有意義的區塊應使用語意標籤。
- [x] Q2：如何建立側欄與主內容版型？— 從簡單 HTML / CSS 骨架開始。
- [x] Q3：為什麼分離 CSS？— 降低結構和外觀的耦合。

### Q1
**Prompt:** 用實際例子比較 `<div>`、`<section>`、`<article>`、`<nav>` 和 `<main>`。  
**AI 建議摘要:** 說明語意、可讀性與輔助科技的用途。  
**我原本不知道什麼:** 樣式相同不代表語意相同。  
**我驗證的方法:** 查看 HTML 結構並對照頁面區塊。  
**最後我採用 / 修改 / 拒絕了什麼:** 有用途的區塊採語意標籤，純排版才用 `<div>`。

### Q2
**Prompt:** 用最簡單的 HTML / CSS 建立類似 WebUI 的側欄和主內容。  
**AI 建議摘要:** 建議先建立側欄、標題列、內容區與表單的基本骨架。  
**我原本不知道什麼:** 常見 App 畫面可以先拆成語意區域。  
**我驗證的方法:** 在 Elements 面板檢查 DOM 結構。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用版型概念，改成課表主題並維持簡單。

### Q3
**Prompt:** 將 CSS 移到 `css/`，保持 HTML 精簡。  
**AI 建議摘要:** 以 `<link>` 引入外部 CSS。  
**我原本不知道什麼:** 樣式分離後可獨立維護，但路徑仍須正確。  
**我驗證的方法:** 重載頁面並在 Network 檢查 CSS 回應。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用相對路徑，不使用不必要的行內樣式。

## 4. Web Concept of the Week
AI 用區塊示意幫助我理解語意標籤，並用 Project Milestone 把需求、使用者和 MVP 連起來。

## 5. Debugging Record
**Problem:** CSS 分離後頁面無樣式。  
**Error / symptom:** CSS 404。  
**Root cause:** 引用路徑寫錯。  
**How I found it:** 依 AI 建議看 Network 並比對檔案位置。  
**Fix:** 修正 CSS 相對路徑。

## 6. Security Check
- [x] 請 AI 檢查 HTML 中不應出現的 Secret / 個資
- [x] 採用虛構展示資料並於 Commit 前檢查

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 用簡單範例解釋標籤語意和頁面結構。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 可能一次產生超出 MVP 的 UI。  
**如果下次自己做，我會：** 明確要求小範圍和原生技術，再逐步擴充。

---

# W03 Learning Log

## 1. 本週 Project Goal
請 AI 協助排查子路徑、FastAPI 路由、靜態資源與部署後快取問題。

## 2. 本週完成
- [x] 討論 favicon 子路徑錯誤
- [x] 討論 HTML 移至 `html/` 的連帶影響
- [x] 討論線上頁面仍顯示舊版的原因

## 3. 問 AI 的三個重要問題
- [x] Q1：favicon 為何在子路徑失效？— 核對網域根目錄與部署子路徑。
- [x] Q2：HTML 可否集中在 `html/`？— 同步調整 server routes 和資源路徑。
- [x] Q3：本機更新後線上為何沒更新？— 檢查部署流程與瀏覽器快取。

### Q1
**Prompt:** 公開子路徑下 favicon 回應 404，請分析路徑。  
**AI 建議摘要:** 相對路徑會跟隨頁面子路徑，不應錯指網域根目錄。  
**我原本不知道什麼:** URL 以 `/` 開頭時代表網域根路徑。  
**我驗證的方法:** 對照瀏覽器請求 URL 與實際部署目錄。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用符合子路徑的資源引用並重新測試。

### Q2
**Prompt:** HTML 可不可以移到 `html/`？  
**AI 建議摘要:** 可以，但必須同步更新頁面路由、資源路徑和文件。  
**我原本不知道什麼:** 移動檔案可能影響 CSS、JS、API 和靜態路由。  
**我驗證的方法:** 測試頁面、資源和 API 回應。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用集中 HTML，保留 server、data 等必要目錄。

### Q3
**Prompt:** 為何線上測試站仍執行舊 JavaScript？  
**AI 建議摘要:** 可能未部署，或瀏覽器仍用快取資源。  
**我原本不知道什麼:** 本機檔案更新不會自動更新已部署站點。  
**我驗證的方法:** 更新版本參數、重新部署並重載測試站。  
**最後我採用 / 修改 / 拒絕了什麼:** 將版本參數作為快取處理，不把強制刷新當成程式修正。

## 4. Web Concept of the Week
AI 協助我把部署流程拆為瀏覽器、HTTPS、反向代理、TLS termination、應用伺服器與子路徑，並提醒逐層驗證。

## 5. Debugging Record
**Problem:** favicon 404。  
**Error / symptom:** 瀏覽器請求錯誤 URL。  
**Root cause:** 根目錄路徑與部署子路徑不一致。  
**How I found it:** 檢查 Network 中的完整 URL。  
**Fix:** 修正相對路徑並重新部署。

## 6. Security Check
- [x] 請 AI 提醒公開監聽、反向代理和 Secret 風險
- [x] 將部署後驗證納入測試步驟

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 讓部署問題回到實際請求路徑與伺服器路由。  
**AI 哪裡講錯、講不清楚或讓我誤判：** AI 無法僅靠本機修改證明公開站點已更新。  
**如果下次自己做，我會：** 要求 AI 區分本機與遠端環境，並親自測試公開 URL。

---

# W04 Learning Log

## 1. 本週 Project Goal
請 AI 協助規劃可維護的 CSS 結構與 RWD 版面。

## 2. 本週完成
- [x] 詢問專案目錄分層
- [x] 比較 CSS variables、Flex 與 Grid
- [x] 討論不同螢幕下的版面配置

## 3. 問 AI 的三個重要問題
- [x] Q1：專案要如何按職責整理？— 資源分層但保留現有後端和資料。
- [x] Q2：CSS variables 應放哪裡？— 在 `:root` 管理共用設定。
- [x] Q3：Flex 與 Grid 如何搭配？— Grid 建骨架，Flex 排內部元件。

### Q1
**Prompt:** 依 README、HTML、CSS、JS、assets、docs 整理專案。  
**AI 建議摘要:** 依職責分層，避免刪除現有後端和資料。  
**我原本不知道什麼:** 範例目錄不代表完整專案都要照搬。  
**我驗證的方法:** 檢查頁面、資源和 API。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用前端分層，保留 server/data/selenium。

### Q2
**Prompt:** CSS variables、Flex 和 Grid 怎麼組織？  
**AI 建議摘要:** variables 管理重複值，Flex/Grid 依版面維度分工。  
**我原本不知道什麼:** 它們處理的是不同層次問題。  
**我驗證的方法:** 用 DevTools 檢查變數和計算後樣式。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用共用 CSS variables。

### Q3
**Prompt:** Header、Sidebar、Main 該用 Flex 還是 Grid？  
**AI 建議摘要:** Grid 定義頁面骨架，Flex 排區塊內的項目。  
**我原本不知道什麼:** 兩種版面工具可以搭配使用。  
**我驗證的方法:** 切換不同螢幕寬度觀察排列。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用 Grid + Flex 和 breakpoint。

## 4. Web Concept of the Week
AI 協助我把 Box model、Mobile-first、Grid 和 Flex 拆成具體版面問題，並用 DevTools 的 computed style 和視窗尺寸驗證。

## 5. Debugging Record
**Problem:** 窄螢幕內容溢出。  
**Error / symptom:** 水平捲動或元素擠壓。  
**Root cause:** 固定寬度和 breakpoint 不適合容器。  
**How I found it:** 用 Device Toolbar 檢查多種寬度。  
**Fix:** 使用相對尺寸與響應式版面。

## 6. Security Check
- [x] 請 AI 提醒靜態目錄白名單和外部資源 HTTPS
- [x] 確認樣式檔不應保存個人資料

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 以元件用途說明版面工具。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 需先驗證手機版，而不是只接受桌機設計。  
**如果下次自己做，我會：** 要求先提供最小手機版，再擴充大螢幕。

---

# W05 Learning Log

## 1. 本週 Project Goal
請 AI 協助理解既有 JavaScript 互動、事件流程和小範圍修改。

## 2. 本週完成
- [ ] 完整讀懂 `app.js` top-down 流程
- [x] 完成一項互動功能
- [ ] 完整描述事件與 DOM 流程
- [ ] 完成全面回歸測試

## 3. 問 AI 的三個重要問題
- [x] Q1：設定頁如何保留 Google 登入？— 優先重用現有函式。
- [x] Q2：`hidden` 為何無效？— 檢查 CSS cascade 和 specificity。
- [x] Q3：刪除動畫後要如何避免破壞互動？— 分清視覺效果和事件邏輯。

### Q1
**Prompt:** 只保留登入 UI，沿用現有 function，不要重寫整份 JS。  
**AI 建議摘要:** 只修改目標 HTML 區塊並保留登入／登出流程。  
**我原本不知道什麼:** UI 結構和既有互動邏輯可以分開調整。  
**我驗證的方法:** 檢查 diff 並操作登入設定頁。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用最小改動，不重寫 JavaScript。

### Q2
**Prompt:** 未登入時不要顯示 `account-session`。  
**AI 建議摘要:** 作者 CSS 的 `display` 可能覆蓋 `hidden`。  
**我原本不知道什麼:** HTML 屬性仍受 cascade 影響。  
**我驗證的方法:** 在 Elements 查看 computed style。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用明確的 `[hidden] { display: none; }`。

### Q3
**Prompt:** 移除動畫相關程式時需要注意什麼？  
**AI 建議摘要:** 保留事件 listener，逐項測試選單、toast、對話框和卡片互動。  
**我原本不知道什麼:** 動畫與互動可能混在同一段程式中。  
**我驗證的方法:** 搜尋 transition / animation 並在瀏覽器操作。  
**最後我採用 / 修改 / 拒絕了什麼:** 只刪視覺轉場，不移除事件處理。

## 4. Web Concept of the Week
AI 協助我依 Event → Function → DOM Change 分析問題，並提醒先確認元素存在、listener 綁定及 state 更新。

## 5. Debugging Record
**Problem:** `hidden` 元素仍顯示。  
**Error / symptom:** CSS 設定讓區塊持續可見。  
**Root cause:** `display: grid` 覆蓋預設隱藏樣式。  
**How I found it:** 比較 computed style 和 CSS 規則。  
**Fix:** 加上明確的 `[hidden]` 規則。

## 6. Security Check
- [ ] 需要再確認修改範圍和回歸行為
- [ ] 檢查不受信任字串是否透過安全 DOM API 顯示
- [ ] 檢查事件輸入處理

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 提醒使用既有函式並循事件流程除錯。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 對動畫的刪除建議仍需比對實際事件程式。  
**如果下次自己做，我會：** 要 AI 先定位 listener，再提出最小 patch。

---

# W06 Learning Log

## 1. 本週 Project Goal
請 AI 協助排查 Fetch、OAuth、課程資料同步和重複時間解析邏輯。

## 2. 本週完成
- [ ] 完整驗證 Fetch 成功和失敗分支
- [x] 記錄 Google OAuth 登入／登出流程
- [x] 記錄一個 HTTP / OAuth / CORS 問題

## 3. 問 AI 的三個重要問題
- [x] Q1：新增課程未出現在課表？— 比對 storage key。
- [x] Q2：課表需要刷新？— 檢查瀏覽器快取與部署版本。
- [x] Q3：時間 parser 重複？— 抽出共用模組。

### Q1
**Prompt:** 新增課程後課表沒顯示，請依實際頁面追查。  
**AI 建議摘要:** 選課頁、課表頁使用不同 storage key，導致讀寫不一致。  
**我原本不知道什麼:** 多頁共享資料時，key 必須一致。  
**我驗證的方法:** 對照寫入和讀取程式，並在瀏覽器測試。  
**最後我採用 / 修改 / 拒絕了什麼:** 統一 key，並避免訪客初始化時誤清資料。

### Q2
**Prompt:** 為什麼課表刷新後才會讀到新版？  
**AI 建議摘要:** 可能是瀏覽器快取舊版 JavaScript，需部署新版本並刷新驗證。  
**我原本不知道什麼:** 本機修改不會更新已開啟頁面。  
**我驗證的方法:** 更新版本參數、部署並重載。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用版本參數解決快取，不把刷新當根本程式修正。

### Q3
**Prompt:** 將總覽與課表重複的時間解析抽成共用 function。  
**AI 建議摘要:** 共用 `course-time.js`，讓兩頁採用相同的星期和節次解析。  
**我原本不知道什麼:** 重複 parser 會逐漸產生不同規則。  
**我驗證的方法:** 跑語法檢查、解析案例與 diff 檢查。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用共用模組並保留連續節次呈現。

## 4. Web Concept of the Week
AI 提醒 `fetch()` 的網路失敗和 HTTP 4xx/5xx 不同；應查看 `response.ok` 和 Network 面板，而非只看 Promise 是否 reject。

## 5. Debugging Record
**Problem:** 課表頁讀不到已新增選課。  
**Error / symptom:** 兩個頁面對同一份 sessionStorage 資料讀寫不一致。  
**Root cause:** storage key 不同，另有快取舊版程式可能性。  
**How I found it:** 對照 key 並查看部署版本。  
**Fix:** 統一 key 並確認新版本載入。

## 6. Security Check
- [ ] 驗證前端不含 Secret
- [ ] 檢查 Fetch credentials 是否有必要且範圍正確
- [ ] 處理 401 / 403 和資料可見範圍

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 提供從資料 key 到 Network 的分層除錯路徑。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不可只根據畫面判斷，要檢查瀏覽器儲存和 HTTP 回應。  
**如果下次自己做，我會：** 要求 AI 明確指出 request、response 和 state 的證據。

---

# W07 Learning Log

## 1. 本週 Project Goal
請 AI 協助整理 API 呼叫、共用頁面外框與選課 UI 更新流程。

## 2. 本週完成
- [ ] 建立指定 root navigation 區塊
- [ ] 串接指定 `/api/root/co/{cid}` API
- [ ] 讓 dashboard cards 複用 `/api/root`
- [ ] 驗證 loading、成功與失敗狀態

## 3. 問 AI 的三個重要問題
- [x] Q1：三頁共用外框怎麼維護？— 小型專案先保留靜態 HTML。
- [x] Q2：如何整理重複的選課畫面更新？— 抽成 `renderSelectionState()`。
- [x] Q3：課程時間解析如何共用？— 讓總覽和課表使用同一模組。

### Q1
**Prompt:** 三個 HTML 重複 header/sidebar/footer，有什麼簡單做法？  
**AI 建議摘要:** 頁面不多時保留靜態 HTML，先抽共用 CSS。  
**我原本不知道什麼:** 不必為了重複就立刻引入模板或動態載入。  
**我驗證的方法:** 檢查三頁與共用資源載入。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用共用 CSS，暫不引入模板引擎。

### Q2
**Prompt:** 抽出 `renderSelectionState()`，不要改 Header / Sidebar。  
**AI 建議摘要:** 將新增、退選和移除後重複的渲染呼叫集中。  
**我原本不知道什麼:** 重複更新進度和列表容易造成漏改。  
**我驗證的方法:** JavaScript syntax check 和 diff 檢查。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用小型重構，保留頁面外框。

### Q3
**Prompt:** 將總覽和課表的課程時間解析統一。  
**AI 建議摘要:** 以共用模組回傳一致的星期與節次結果。  
**我原本不知道什麼:** 重複規則會造成跨頁行為差異。  
**我驗證的方法:** 測解析案例並確認兩頁載入。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用共用模組，保留原有課表行為。

## 4. Web Concept of the Week
AI 協助我把資料流寫成 Event → Function → fetch → HTTP/API → JSON → DOM，並在重構前提醒確認 API contract。

## 5. Debugging Record
**Problem:** 課程時間解析邏輯重複。  
**Error / symptom:** 更新格式規則時需要修改多處。  
**Root cause:** 兩頁各自解析相同資料。  
**How I found it:** 比對兩個 parser。  
**Fix:** 抽出共用 parser。

## 6. Security Check
- [ ] 區分 401 和 403 並呈現正確訊息
- [ ] 確認 API 只回傳必要欄位
- [ ] 安全呈現 API 字串

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 先識別重複，再提供小型共用函式。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 未執行和測試前，不能把重構視為完成。  
**如果下次自己做，我會：** 要 AI 先說明資料契約，再只修改指定範圍。

---

# W08 Learning Log

## 1. 本週 Project Goal
請 AI 協助檢查表單驗證、XSS、前端資料暴露和修改後的安全驗收。

## 2. 本週完成
- [ ] 建立姓名、Email、密碼表單
- [ ] 加入欄位驗證和錯誤訊息
- [ ] 檢查 `innerHTML`
- [ ] 測試正常與錯誤輸入

## 3. 問 AI 的三個重要問題
- [x] Q1：AI 修改後要檢查什麼？— 檔案、函式、API、dependency、Secret、回歸。
- [x] Q2：前端是否暴露 Token 或個資？— 檢查前端和後端回應。
- [x] Q3：如何避免 XSS？— 使用安全 DOM API 顯示不受信任字串。

### Q1
**Prompt:** 請列出變更檔案、function、API、dependency、Secret 和既有功能影響。  
**AI 建議摘要:** 每次修改後必須能清楚說明影響範圍。  
**我原本不知道什麼:** 程式看起來正常不代表已了解變更影響。  
**我驗證的方法:** 看 Git diff、syntax 與瀏覽器結果。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用六項檢查清單。

### Q2
**Prompt:** 檢查公開部署時的前端敏感資料、Console 和風險。  
**AI 建議摘要:** 不把 Secret 放前端；錯誤回應和 API 資料仍需最小化。  
**我原本不知道什麼:** 公開頁面不應把所有 API 資料或錯誤細節顯示給使用者。  
**我驗證的方法:** 檢查前端、API 回應與 Console。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用資料最小化與一般錯誤訊息。

### Q3
**Prompt:** 檢查 `innerHTML` 的 XSS 風險。  
**AI 建議摘要:** 優先用 `textContent`、`createElement` 和 DOM properties。  
**我原本不知道什麼:** 使用者輸入和 API 回傳都是不可信資料。  
**我驗證的方法:** 檢查字串從來源到 DOM 的渲染路徑。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用安全 DOM API，不直接插入未編碼字串。

## 4. Web Concept of the Week
AI 協助我分清必填、格式、範圍與伺服器驗證；前端驗證提供 UX，不能當成最終安全邊界。

## 5. Debugging Record
**Problem:** 不受信任資料可能被當成 HTML 插入。  
**Error / symptom:** `innerHTML` 會解析標記而非只顯示文字。  
**Root cause:** 字串直接進入 HTML sink。  
**How I found it:** 搜尋輸入與 API 回應的 DOM rendering。  
**Fix:** 優先使用 `textContent` / `createElement`，並保留伺服器驗證。

## 6. Security Check
- [ ] 檢查前端驗證可否被直接 HTTP request 繞過
- [ ] 檢查 XSS 安全輸出
- [ ] 密碼安全要求需按實際登入方式確認（專案使用 Google OAuth）

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 讓我同時檢查輸入驗證、伺服器和輸出位置。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不應把前端驗證當成資料可信的依據。  
**如果下次自己做，我會：** 明確要求 AI 區分 UX 驗證和伺服器安全驗證。

---

# W09 Learning Log

## 1. 本週 Project Goal
請 AI 協助理解 Google 登入錯誤、OAuth/OIDC、Session/Token 和帳號授權政策。

## 2. 本週完成
- [x] 討論 OAuth 2.0 / OIDC
- [x] 比較 Token / JWT 和 Session
- [x] 檢查個資蒐集欄位
- [x] 討論登入與登出測試

## 3. 問 AI 的三個重要問題
- [x] Q1：設定頁如何只保留 Google 登入？— 修改 UI 時沿用原登入流程。
- [x] Q2：登出後 Google 再出現 403？— 檢查 origin 授權。
- [x] Q3：是否限制校內網域？— 由政策決定並後端強制。

### Q1
**Prompt:** 只保留 Google 登入，列出 Event → Function → DOM Change。  
**AI 建議摘要:** 只改設定頁必要部分並重用登入函式。  
**我原本不知道什麼:** UI 與登入邏輯可以分開處理。  
**我驗證的方法:** 確認登入和登出仍沿用既有程式。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用小範圍 UI 修改。

### Q2
**Prompt:** 登入後錯誤消失，登出又出現 403，原因是什麼？  
**AI 建議摘要:** 重新載入按鈕時可能再次檢查 OAuth JavaScript origin。  
**我原本不知道什麼:** 隱藏按鈕不代表授權已修好。  
**我驗證的方法:** 比對 Client ID、瀏覽器 origin 和 Google Console 設定。  
**最後我採用 / 修改 / 拒絕了什麼:** 修正允許來源，不把 Client Secret 放前端。

### Q3
**Prompt:** 如果只供校內使用，是否限制 Google 帳號或網域？  
**AI 建議摘要:** 依政策採用網域限制或 allowlist，並由伺服器執行。  
**我原本不知道什麼:** 登入成功不代表使用者獲准使用每項功能。  
**我驗證的方法:** 先釐清允許對象，再檢查後端登入和授權條件。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用先定義 authorization policy。

## 4. Web Concept of the Week
AI 協助我區分 OAuth/OIDC、Authentication/Authorization 和 JWT/Session；簽章不等於加密。

## 5. Debugging Record
**Problem:** 登出後登入按鈕再次顯示並觸發 403。  
**Error / symptom:** Google OAuth origin 授權錯誤。  
**Root cause:** 瀏覽器 origin 未加入允許來源。  
**How I found it:** 核對 Client ID、顯示時機與 Google 設定。  
**Fix:** 修正 OAuth 允許來源。

## 6. Security Check
- [x] 確認 Token 不應暴露於程式碼、URL 或錯誤日誌
- [x] 要求後端檢查授權，不只依賴 UI
- [x] 檢視資料最小化

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 把 403 問題拆成 OAuth origin 和登入狀態。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 登入 UI 隱藏錯誤不等於修正設定。  
**如果下次自己做，我會：** 要 AI 先分辨 Authentication 與 Authorization，再測試登出。

---

# W10 Learning Log

## 1. 本週 Project Goal
請 AI 協助檢查 Cookie 命名、Fetch credentials、登出清理與 Cookie 屬性。

## 2. 本週完成
- [ ] 比較 Cookie / LocalStorage / SessionStorage
- [ ] 用 DevTools 觀察 Cookie 和 Request
- [ ] 說明 CSRF 與防護方式
- [ ] 驗證共用電腦登出

## 3. 問 AI 的三個重要問題
- [x] Q1：Cookie 名稱是否要改成 same-origin？— 兩者是不同概念。
- [x] Q2：Session 如何清除？— 後端刪除 Session 並清 Cookie，前端清暫存。
- [x] Q3：Cookie 有哪些部署屬性？— `HttpOnly`、`Secure`、`SameSite` 需依情境設定。

### Q1
**Prompt:** Cookie 名稱已更改，`credentials: "same-origin"` 是否也要改？  
**AI 建議摘要:** 不需要；Fetch credentials 控制瀏覽器如何帶憑證，Cookie 名稱由瀏覽器與伺服器配合。  
**我原本不知道什麼:** Cookie 名稱和 Fetch mode 是不同層次。  
**我驗證的方法:** 對照後端 Cookie 設定、讀取和清除。  
**最後我採用 / 修改 / 拒絕了什麼:** 保持單一 Cookie 名稱與同源 Fetch。

### Q2
**Prompt:** 登出時需清除哪些 Session 和暫存資料？  
**AI 建議摘要:** 後端清除 Session / Cookie，前端依登入狀態清理選課暫存。  
**我原本不知道什麼:** 登出不只是改畫面，還要處理伺服器和瀏覽器狀態。  
**我驗證的方法:** 測試登入、登出和選課資料讀取。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用一致 key 和明確清除流程。

### Q3
**Prompt:** 公開部署的 Session Cookie 要注意什麼？  
**AI 建議摘要:** 使用 `HttpOnly`、HTTPS 下的 `Secure` 和適當 `SameSite`；代理須正確傳遞 scheme。  
**我原本不知道什麼:** Cookie 屬性會影響瀏覽器是否及何時傳送憑證。  
**我驗證的方法:** DevTools Application 看屬性，Network 看請求 Cookie。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用適當 Cookie 屬性，部署後仍須驗證。

## 4. Web Concept of the Week
AI 協助我比較瀏覽器儲存位置及 Cookie 屬性，並指出 Cookie-based authentication 需考慮 CSRF。

## 5. Debugging Record
**Problem:** 登入與登出後 Cookie 或課程暫存不一致。  
**Error / symptom:** 課表資料遺失或登出仍殘留狀態。  
**Root cause:** key、登入狀態判斷和清除流程未統一。  
**How I found it:** 比對程式和 DevTools Application / Network。  
**Fix:** 統一 key，明確定義登入與登出清理行為。

## 6. Security Check
- [ ] 檢查正式環境 Cookie 的 `Secure`
- [ ] 評估 CSRF Token 或 Origin / Referer 防護
- [ ] 完整測試公用電腦登出

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 用實際瀏覽器面板對照 Cookie 與 Request。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不應混淆瀏覽器儲存方式及其讀取權限。  
**如果下次自己做，我會：** 要 AI 說明每個 Cookie 屬性的實際威脅模型。

---

# W11 Learning Log

## 1. 本週 Project Goal
請 AI 協助整理 CRUD 驗收、重構檢查和專案完整度。

## 2. 本週完成
- [x] 討論 Must / Should / Nice to Have
- [ ] 完成完整新增／查詢／修改／刪除 User Flow
- [ ] 完成 `.env.example` 和 Secret 管理
- [ ] 完成重構後的回歸測試

## 3. 問 AI 的三個重要問題
- [x] Q1：AI 改動要能回答哪些問題？— 變更檔案、API、依賴和 Secret。
- [x] Q2：長函式怎麼拆？— 依責任拆分並維持外部行為。
- [x] Q3：怎麼核對 80% 核心功能？— 以可操作流程與測試證據確認。

### Q1
**Prompt:** 改了哪些檔案和 function？API、dependency、Secret 與既有行為是否變動？  
**AI 建議摘要:** 逐項回報並查看 diff。  
**我原本不知道什麼:** 重構也可能改變 API 或資料流程。  
**我驗證的方法:** Git diff、語法/API/瀏覽器測試。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用提交前逐項驗收。

### Q2
**Prompt:** 協助拆分過長的計算、載入和渲染函式。  
**AI 建議摘要:** 按資料驗證、渲染、計算、儲存職責拆分。  
**我原本不知道什麼:** 同一函式混合多個責任會增加除錯成本。  
**我驗證的方法:** 檢查呼叫流程並跑既有測試。  
**最後我採用 / 修改 / 拒絕了什麼:** 只採用能降低複雜度且不改 API 的小型重構。

### Q3
**Prompt:** 依核心功能、User Flow、API、Secrets、Console 和 Demo 檢查完整度。  
**AI 建議摘要:** 逐項列出已驗證與待驗證部分，不以主觀百分比代替測試。  
**我原本不知道什麼:** CRUD 名稱存在不代表使用者能完成整條流程。  
**我驗證的方法:** 以隔離資料驗證公開 API、授權、讀寫、錯誤和瀏覽器操作。  
**最後我採用 / 修改 / 拒絕了什麼:** 採用可重現的測試證據，保留 Google OAuth 實際登入待驗證。

## 4. Web Concept of the Week
AI 協助我將功能拆成輸入 → 狀態 → API/儲存 → UI 更新，並用回歸測試確認小型重構沒有改變功能。

## 5. Debugging Record
**Problem:** 多個長函式同時處理資料和 UI。  
**Error / symptom:** 改動容易造成無關區域回歸。  
**Root cause:** 職責混雜。  
**How I found it:** 查看呼叫流程及 Git diff。  
**Fix:** 小步抽出函式並測試既有流程。

## 6. Security Check
- [ ] Secret 全面由正式環境設定管理
- [x] 以隔離資料測試未登入權限與 CRUD API；實際 Google OAuth 未完成
- [ ] 評估 API / 登入限流

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 將「完成度」拆成操作流程和可驗證結果。  
**AI 哪裡講錯、講不清楚或讓我誤判：** API 層替換資料成功不代表 UI 提供每種編輯操作；Google OAuth 模擬 Session 也不代表真實登入已驗證。  
**如果下次自己做，我會：** 請 AI 把 UI、API、認證和部署測試分開報告。

---

# W12 Learning Log

## 1. 本週 Project Goal
請 AI 依限定範圍進行公開部署安全檢查，分類嚴重度並提出最小處理方式。

## 2. 本週完成
- [x] 以程式碼證據完成靜態 Security Review
- [x] 檢查 HTTPS、Secrets、CORS、Auth、前端敏感資料和 Debug
- [ ] 使用正式公開 HTTPS URL 驗證登入、Cookie 和 User Flow
- [ ] 檢查完整 Git 歷史是否曾有 Secret

## 3. 問 AI 的三個重要問題
- [x] Q1：公開部署前有哪些 Critical / Important / Optional 風險？— 分類並提供最小修正。
- [x] Q2：`Secure` Cookie 為何取決於 request scheme？— 反向代理需傳遞並讓後端安全信任 HTTPS 狀態。
- [x] Q3：本機 DevTools 的 Secure 未勾選代表什麼？— `http://127.0.0.1` 的本機測試不等於正式 HTTPS 驗收。

### Q1
**Prompt:** 只檢查 HTTPS、Environment Variables / Secrets、CORS、Auth / Authorization、Frontend、Console / Debug 和公開部署風險，分類 Critical / Important / Optional。  
**AI 建議摘要:** 未確認 Critical；指出 HTTPS / Proxy、記憶體 Session、伺服器錯誤細節和預設 API 文件等風險。  
**我原本不知道什麼:** 程式碼安全和部署環境安全需要分開確認。  
**我驗證的方法:** 讀取 Security Review 證據；另外以瀏覽器模擬 API 500 確認前端錯誤提示。  
**最後我採用 / 修改 / 拒絕了什麼:** 要求只列出結果，未授權修改專案。

### Q2
**Prompt:** 解釋 Cookie 的 `Secure` 為何取決於後端看到的 scheme。  
**AI 建議摘要:** 反向代理處理 TLS 時，需強制 HTTPS 並安全轉送原始 scheme；只信任實際代理。  
**我原本不知道什麼:** 外部 HTTPS 到代理後，後端仍可能看到內部 HTTP。  
**我驗證的方法:** 檢查後端 `set_cookie` 條件，並理解部署 proxy 的角色。  
**最後我採用 / 修改 / 拒絕了什麼:** 記錄正式公開網址仍需部署後驗證。

### Q3
**Prompt:** 依 DevTools 截圖判斷 Cookie 屬性。  
**AI 建議摘要:** `HttpOnly` 已勾選、`SameSite=Lax`；本機 HTTP Cookie 的 `Secure` 未勾選符合目前程式條件。  
**我原本不知道什麼:** 本機 HTTP 的 Cookie 結果不能證明正式 HTTPS 的結果。  
**我驗證的方法:** 比對目前網址與 Cookie flags。  
**最後我採用 / 修改 / 拒絕了什麼:** 公開部署後再以正式 HTTPS 網址驗證，並避免分享 Cookie 值。

## 4. Web Concept of the Week
AI 協助我分清 HTTPS 傳輸保護、CORS 跨來源規則、Authentication 身分驗證和 Authorization 權限檢查。HTTPS 不會自動解決 XSS、弱授權或 Secret 暴露。

## 5. Debugging Record
**Problem:** 確認錯誤時是否有前端提示。  
**Error / symptom:** 課程 API 回應 HTTP 500。  
**Root cause:** Fetch 不會因 HTTP 500 自動視為網路拒絕；前端需檢查 response status。  
**How I found it:** 在本機瀏覽器測試時攔截 API 回應為 500。  
**Fix:** 確認頁面顯示可讀錯誤提示；正式環境仍需避免回傳底層例外細節。

## 6. Security Check
- [x] 靜態檢查未發現寬鬆 CORS、前端私密憑證或 console/debugger
- [x] 記錄 HTTPS Cookie、記憶體 Session、錯誤細節及預設 API docs 的風險
- [ ] 正式 HTTPS / Reverse Proxy、Git 歷史與公開 URL 尚未驗證

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 把已確認事實、部署條件和政策選擇分開，並提供最小修正。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 靜態檢查和 localhost 測試不能證明正式部署設定正確。  
**如果下次自己做，我會：** 保護登入 Cookie，不將其截圖公開；部署後檢查 HTTPS、Secure Cookie、Network 與權限。
