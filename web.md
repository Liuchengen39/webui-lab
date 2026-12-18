# Web Learning Log (W01–W12)

> 整理 W01–W12 每週紀錄中「我學到的 Web 概念、除錯、安全檢查與反思」。
> [https://github.com/Liuchengen39/webui-lab/commits](https://github.com/Liuchengen39/webui-lab/commits)
---

# W01 Learning Log

## 1. 本週 Project Goal
建立本機 Web 開發環境，了解 VS Code、Node.js/npm、Git 與 GitHub 的分工，並建立專題的版本控制與初始資料夾架構。

## 2. 本週完成
- [x] 確認 Node.js、npm、Git 可執行
- [x] 建立 `.gitignore` 並整理專案初始結構
- [x] 完成第一次 commit 並 push

## 3. 問 AI 的三個重要問題
- [x] Q1：為什麼要先建立 `.gitignore`？— 它主要過濾尚未追蹤的檔案，不能自動清除已進入 Git 歷史的資料。
- [x] Q2：LF / CRLF 警告是錯誤嗎？— 通常是換行格式提醒，輸入git config --global core.autocrlf true處理。
- [x] Q3：如何規劃初始專案架構？— 依 HTML、CSS、JavaScript、資料與文件職責分層。

## 4. Web Concept of the Week
VS Code 是編輯器，Node.js 可在瀏覽器以外執行 JavaScript，Git 記錄本機版本，GitHub 保存遠端 Repository。`.gitignore` 應在第一次加入檔案前設定；忽略規則不會移除已追蹤檔案，也不會清除已提交的 Secret。

## 5. Debugging Record
**Problem:** Windows 執行 `git add` 時出現 LF / CRLF 警告。  
**Error / symptom:** Git 提醒下次操作時工作目錄換行可能轉換。  
**Root cause:** Windows 與部分工具使用不同的換行格式。  
**How I found it:** 查看警告類型、`git status` 與 `core.autocrlf` 設定。  
**Fix:** 檢查 Git 的換行設定，並使用 git config --global core.autocrlf true。

## 6. Security Check
- [x] `.gitignore` 排除 `.env`、套件與快取目錄
- [x] Commit 前檢視變更，避免提交 Secret 或個資
- [x] 知道 Secret 若曾提交，單純新增忽略規則並不足夠

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 把 Git 暫存區、換行與忽略規則拆解成可理解的步驟。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 通用 `.gitignore` 可能混入不需要的規則，需要依專案精簡。  
**如果下次自己做，我會：** 先建立精簡的 `.gitignore`，再新增專案檔案；提交前檢查 `git status` 和 diff。

---

# W02 Learning Log

## 1. 本週 Project Goal
以語意化 HTML 建立頁面骨架，分離 CSS，並整理專案的目標使用者、核心功能、資料、API、安全與 MVP。

## 2. 本週完成
- [x] 使用 `<aside>`、`<main>`、`<header>`、`<section>` 與 `<form>` 組織頁面
- [x] 將 CSS 移出 HTML
- [x] 完成 Project Milestone

## 3. 問 AI 的三個重要問題
- [x] Q1：為什麼不全部使用 `<div>`？— 語意標籤能表達內容區域用途。
- [x] Q2：如何建立簡單的側欄與主內容？— 先用語意化骨架和少量 CSS。
- [x] Q3：為什麼將 CSS 與 HTML 分開？— 結構和外觀分離後更容易維護。

## 4. Web Concept of the Week
`<main>` 表示頁面的主要內容，`<nav>` 表示導覽，`<section>` 是有主題的內容區塊；`<div>` 和 `<span>` 則是沒有特定語意的容器。語意化結構能讓人、瀏覽器與輔助科技更容易理解頁面。HTML 描述結構，CSS 描述外觀。

## 5. Debugging Record
**Problem:** CSS 拆分後頁面沒有樣式。  
**Error / symptom:** Network 面板顯示 CSS 404。  
**Root cause:** `<link>` 的路徑與實際檔案位置不一致。  
**How I found it:** 用 Network 面板查看請求狀態，並比對檔案路徑。  
**Fix:** 修正相對路徑並重新載入頁面。

## 6. Security Check
- [x] HTML/CSS/JavaScript 是公開內容，不放 Secret
- [x] 使用虛構資料，避免把真實個資放進展示內容
- [x] Commit 前檢查差異

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 用實際頁面區塊說明語意標籤，而不只是背標籤名稱。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 一次生成太多區塊或功能會超出目前需求。  
**如果下次自己做，我會：** 先完成 Project Milestone 和 HTML 結構，再逐步加入 CSS。

---

# W03 Learning Log

## 1. 本週 Project Goal
理解瀏覽器、反向代理與應用伺服器的資料流，並處理子路徑部署及資源載入。

## 2. 本週完成
- [x] 啟動本機服務並測試連線
- [x] 依原週記確認區域網路／公開測試站載入
- [x] 檢查公開首頁與靜態資源

## 3. 問 AI 的三個重要問題
- [x] Q1：favicon 在子路徑下為何失效？— 網域根目錄絕對路徑可能指到錯誤位置。
- [x] Q2：HTML 可否放進 `html/`？— 可以，但頁面路由和資源路徑要同步調整。
- [x] Q3：為什麼線上頁面仍載入舊版？— 部署狀態與瀏覽器快取都要確認。

## 4. Web Concept of the Week
公開部署時，瀏覽器向 HTTPS 網址發 request，反向代理可負責 TLS termination 和轉送，再交給應用伺服器處理。子路徑部署會影響相對／絕對 URL；`0.0.0.0` 表示監聽所有網路介面，不代表服務因此安全。

## 5. Debugging Record
**Problem:** favicon 在公開子路徑下沒有顯示。  
**Error / symptom:** 網域根目錄的 favicon 請求回傳 404。  
**Root cause:** 頁面使用絕對路徑，忽略部署子路徑。  
**How I found it:** 對照瀏覽器實際請求 URL 和部署位置。  
**Fix:** 改用符合部署位置的相對路徑並重新部署。

## 6. Security Check
- [x] 了解公開監聽介面需配合防火牆限制
- [x] 確認反向代理與後端 HTTP 轉送只能在受控網路
- [x] 檢查公開檔案與 Repository 不應包含私密憑證

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 先確認部署位置與瀏覽器實際請求路徑，再修正資源 URL。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 本機修改不等於測試站已更新，快取也可能保留舊版。  
**如果下次自己做，我會：** 本機和部署後都用 Network 面板確認頁面與資源。

---

# W04 Learning Log

## 1. 本週 Project Goal
以 Mobile-first 方式建立可維護的 CSS 版面，搭配 variables、Flexbox、Grid 和 breakpoint 支援不同螢幕。

## 2. 本週完成
- [x] 使用 Grid / Flex 排列 Header、Sidebar 與 Main
- [x] 建立 CSS variables
- [x] 依週記檢查多種螢幕寬度與可讀性

## 3. 問 AI 的三個重要問題
- [x] Q1：如何整理專案目錄？— 依職責分類資源。
- [x] Q2：CSS variables、Flex 與 Grid 如何分工？— 變數管理共用值，Flex/Grid 控制版面。
- [x] Q3：Header、Sidebar、Main 用哪種版面技術？— Grid 做骨架，Flex 排內部項目。

## 4. Web Concept of the Week
Box model 決定元素實際佔用尺寸；`box-sizing: border-box` 讓指定寬度包含 padding 和 border。Flexbox 適合一維排列，Grid 適合二維骨架。Mobile-first 先處理窄螢幕，再透過 breakpoint 增加較寬螢幕的版面。

## 5. Debugging Record
**Problem:** 窄螢幕版面超出畫面或互相擠壓。  
**Error / symptom:** 出現水平捲動或元件重疊。  
**Root cause:** 固定尺寸、間距或 breakpoint 不符合容器寬度。  
**How I found it:** 使用 Device Toolbar 和 Computed / Box Model 檢查。  
**Fix:** 採用相對尺寸、`border-box` 與適當的 Grid/Flex 斷點。

## 6. Security Check
- [x] 靜態路由只公開必要的前端資源和公開資料
- [x] 不把個人資料寫在 CSS 或預設資料中
- [x] 外部資源使用 HTTPS，避免不必要的第三方腳本

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 說明 CSS variables、Grid 和 Flex 的不同用途。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不能只看桌機版，需先確保手機操作可用。  
**如果下次自己做，我會：** 先做手機骨架，再用 breakpoint 擴充平板與桌機。

---

# W05 Learning Log

## 1. 本週 Project Goal
理解 JavaScript 函式與執行順序，並用事件、狀態和 DOM 變化解釋互動功能。

## 2. 本週完成
- [x] 完整理解 `app.js` 的 function 分類與 top-down 流程
- [x] 完成一項互動功能
- [x] 能完整說明 Event → Function → DOM
- [x] 手動操作登入、登出、選單切換、課程搜尋、加入與移除選課，行為與修改前相同

## 3. 問 AI 的三個重要問題
- [x] Q1：設定頁只留 Google 登入如何處理？— 沿用既有登入邏輯。
- [x] Q2：`hidden` 元素為什麼仍顯示？— 作者 CSS 可能覆蓋瀏覽器預設樣式。
- [x] Q3：修改動畫後要測什麼？— 逐項驗證仍需運作的事件與互動。

## 4. Web Concept of the Week
使用者操作產生事件，事件監聽器呼叫函式；函式更新應用程式狀態或 DOM，CSS 再呈現 UI。沿著 Event → Function → State/DOM → UI 追查，能把互動問題拆成可驗證步驟。

## 5. Debugging Record
**Problem:** 未登入時 `account-session` 仍顯示。  
**Error / symptom:** HTML 有 `hidden`，畫面仍呈現區塊。  
**Root cause:** `.account-session` 的 `display` 規則覆蓋了預設隱藏行為。  
**How I found it:** 在 Elements 檢查 computed style。  
**Fix:** 對 `[hidden]` 明確設定 `display: none`。

## 6. Security Check
- [x] 用 Git diff 檢查變更範圍，並手動操作相關功能
- [x] 顯示資料時使用 `textContent` / `createElement`
- [x] 確認按鍵、點擊及表單輸入依預期處理

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 用 Event → Function → DOM 拆解互動，並優先沿用既有函式。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 移除動畫時不能只憑猜測，需檢查事件處理是否也被移除。  
**如果下次自己做，我會：** 先找元素和事件監聽器，再測試正常與失敗情境。

---

# W06 Learning Log

## 1. 本週 Project Goal
使用 Fetch API 呼叫服務，理解 HTTP 回應、JSON、OAuth 與除錯流程。

## 2. 本週完成
- [x] 完整記錄 Fetch 成功與失敗分支
- [x] 完成或記錄 Google OAuth 登入／登出進度
- [x] 記錄 HTTP、OAuth 或 CORS 除錯案例

## 3. 問 AI 的三個重要問題
- [x] Q1：新增課程為何沒出現在課表？— 比對不同頁面的 storage key 和資料格式。
- [x] Q2：課表為何需要刷新？— 部署版本或快取可能仍使用舊 JavaScript。
- [x] Q3：課程時間解析如何共用？— 抽出共同模組並統一格式。

## 4. Web Concept of the Week
`fetch()` 發出 HTTP request，伺服器回應 status、headers 和 body，前端再解析 JSON 更新 UI。404/500 不一定讓 Fetch Promise reject，因此要檢查 `response.ok`。CORS 是瀏覽器的跨來源存取限制，應和一般網路錯誤分開診斷。

## 5. Debugging Record
**Problem:** 新增課程後課表沒有資料。  
**Error / symptom:** 選課頁有資料，課表頁讀不到或要刷新。  
**Root cause:** 頁面使用不同 storage key；部署後瀏覽器亦可能保留舊版 JS。  
**How I found it:** 對照各頁面讀寫 key，並檢查部署版本。  
**Fix:** 統一 storage key、更新資源版本並在部署後重測。

## 6. Security Check
- [x] 確認 Client Secret、API Key、私人 Token 不放在前端
- [x] 確認 Fetch 憑證設定符合同源／跨來源需求
- [x] 確認只顯示有權限取得的資料，並分辨 401 與 403

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 先確認資料保存位置、版本和 HTTP 請求，再定位問題層次。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不能只看畫面，需使用 Network 與 Application 面板。  
**如果下次自己做，我會：** 依序檢查 URL、method、headers、body 和 response。

---

# W07 Learning Log

## 1. 本週 Project Goal
串起事件、API、JSON 與畫面更新，並確認資料載入的成功和失敗狀態。

## 2. 本週完成
- [x] 確認 loading、成功與失敗狀態

## 3. 問 AI 的三個重要問題
- [x] Q1：小型專案的共用外框怎麼處理？— 頁面少時先保持靜態 HTML。
- [x] Q2：選課後重複更新如何整理？— 抽出 `renderSelectionState()`。
- [x] Q3：課程時間要如何共用？— 由共同模組解析。

## 4. Web Concept of the Week
資料流為 Event → Function → `fetch()` → HTTP/API → JSON → DOM。後端提供資料，前端負責安全呈現；依結果提供 loading、成功或錯誤狀態。

## 5. Debugging Record
**Problem:** 總覽和課表各自解析課程時間。  
**Error / symptom:** 修改格式規則時，兩頁容易出現不一致。  
**Root cause:** 解析邏輯重複。  
**How I found it:** 比對總覽與課表的 parser。  
**Fix:** 抽成共用 `course-time.js`，保留原本呈現方式。

## 6. Security Check
- [x] 未登入和無權限錯誤分別回應 401 / 403
- [x] API 只回傳 UI 所需資料
- [x] 使用安全 DOM API 顯示 API 字串

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 先確認資料契約和重複邏輯，再決定是否重構。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 看起來合理的改動仍需實際測試。  
**如果下次自己做，我會：** 先確認資料契約與端點，再實作和測試單一功能。

---

# W08 Learning Log

## 1. 本週 Project Goal
練習表單事件、前端驗證與安全輸出，並理解伺服器仍須驗證資料。

## 2. 本週完成
- [x] 建立表單
- [x] 加入欄位驗證與錯誤提示
- [x] 檢查 `innerHTML` 風險
- [x] 測試正常與不合法輸入

## 3. 問 AI 的三個重要問題
- [x] Q1：AI 修改後要檢查什麼？— 檔案、函式、介面、依賴、Secret 和功能影響。
- [x] Q2：前端是否暴露個資或 Token？— 檢查端點資料和 OAuth 設定。
- [x] Q3：如何降低 XSS 風險？— 優先使用安全 DOM API。

## 4. Web Concept of the Week
`preventDefault()` 可暫停表單預設提交，讓前端先檢查必填、格式和範圍；但前端驗證可被繞過，伺服器必須重新驗證。顯示不受信任資料時使用 `textContent` 和 `createElement`，避免把字串當 HTML 執行。

## 5. Debugging Record
**Problem:** 不受信任字串若以 HTML 插入，可能造成 XSS。  
**Error / symptom:** `innerHTML` 會解析字串中的標記，而不是單純顯示文字。  
**Root cause:** 將輸入或 API 資料直接併入 HTML。  
**How I found it:** 檢查資料渲染路徑。  
**Fix:** 使用安全 DOM API，並在伺服器驗證輸入。

## 6. Security Check
- [x] 直接送 HTTP request 測試後端驗證：負學分資料回 `422`，未登入請求回 `401`
- [x] 未發現執行程式使用 `innerHTML`；使用 `textContent` / `createElement` 呈現資料
- [x] 本專案使用 Google OAuth，不接收或儲存使用者密碼；正式部署仍須使用 HTTPS

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 區分改善使用體驗的前端驗證與伺服器端安全驗證。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不應把前端驗證當成安全邊界。  
**如果下次自己做，我會：** 先定義欄位規則，再測試繞過前端的情況。

---

# W09 Learning Log

## 1. 本週 Project Goal
理解 OAuth / OIDC、登入狀態、Token、Session 與個資蒐集原則。

## 2. 本週完成
- [x] 說明 Google 登入涉及 OAuth 2.0 / OIDC
- [x] 比較 Token / JWT 與 Session
- [x] 檢查資料蒐集欄位
- [x] 確認登入與登出流程可測試

## 3. 問 AI 的三個重要問題
- [x] Q1：設定頁只保留 Google 登入要如何修改？— 分開處理頁面與登入邏輯。
- [x] Q2：登出後為何又出現 OAuth 403？— 檢查 OAuth 授權來源。
- [x] Q3：是否限制校內網域？— 依產品政策決定並在後端執行。

## 4. Web Concept of the Week
Authentication 回答「你是誰」，Authorization 回答「你能做什麼」。OAuth 2.0 用於授權流程，OIDC 在其上提供身分驗證資訊。JWT 的簽章可驗證完整性，但 JWT payload 通常不是加密資料；Session 則由伺服器保存狀態並由瀏覽器帶回識別 Cookie。

## 5. Debugging Record
**Problem:** 登出後 Google 登入按鈕再次顯示並觸發 403。  
**Error / symptom:** OAuth JavaScript 來源授權錯誤。  
**Root cause:** 實際瀏覽器 origin 未加入 OAuth Client 的授權來源。  
**How I found it:** 比對登入按鈕顯示時機、Client ID 和 OAuth 設定。  
**Fix:** 加入正確的 origin，不將 Client Secret 放入前端。

## 6. Security Check
- [x] 不將 Token 放在公開程式碼、URL 或錯誤日誌
- [x] 後端保護使用者資料，不只依賴前端隱藏
- [x] 蒐集與功能相關的最少資料

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 把登入問題拆成身份驗證、授權、OAuth 設定與瀏覽器錯誤。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 隱藏登入按鈕不代表 OAuth 設定已修好。  
**如果下次自己做，我會：** 先畫 OAuth 流程，再分清登入與授權並測試登出。

---

# W10 Learning Log

## 1. 本週 Project Goal
比較 Cookie、LocalStorage、SessionStorage，理解 Session ID、Cookie 屬性與 CSRF。

## 2. 本週完成
- [x] 比較三種瀏覽器儲存方式
- [x] 用 DevTools 查看 Cookie 和 Request
- [x] 說明 CSRF 與防護方式
- [x] 確認共用電腦的登出行為

## 3. 問 AI 的三個重要問題
- [x] Q1：Cookie 名稱和 Fetch credentials 是同一件事嗎？— 不是，瀏覽器會依設定自動帶符合條件的 Cookie。
- [x] Q2：登入 Session 如何保存及清除？— 後端讀取、設定和登出應使用一致的 Cookie 設定。
- [x] Q3：共用電腦登出要清除什麼？— 登出 API 與前端暫存清除規則要一致。

## 4. Web Concept of the Week
HTTP 本身無狀態。Session 模式由伺服器保存登入狀態，瀏覽器以 Cookie 帶回 Session ID。`HttpOnly` 限制 JavaScript 讀取 Cookie；`Secure` 要求透過 HTTPS 傳送；`SameSite` 控制跨站請求附帶 Cookie 的情形。LocalStorage / SessionStorage 可被頁面 JavaScript 讀取，不適合保存高敏感認證資料。

## 5. Debugging Record
**Problem:** 登入／登出後 Cookie 與課程暫存資料不同步。  
**Error / symptom:** 課表讀不到資料，或登出後仍留有不應保留的狀態。  
**Root cause:** Cookie 名稱、storage key 與登入狀態流程未統一。  
**How I found it:** 對照 DevTools Application / Network 與程式中的 key。  
**Fix:** 統一 key、設定 Cookie 屬性並明確定義登出清除流程。

## 6. Security Check
- [x] 確認 Cookie 的 `HttpOnly`、`Secure`、`SameSite`
- [x] 依部署情境評估 CSRF Token 或 Origin / Referer 檢查
- [x] 測試共用電腦的登出與狀態清理

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 用 DevTools 分別觀察 Cookie 屬性和 Fetch 是否帶憑證。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不應混淆 Cookie、LocalStorage 與 SessionStorage 的風險。  
**如果下次自己做，我會：** 先比較儲存位置，再檢查 Cookie 和登出流程。

---

# W11 Learning Log

## 1. 本週 Project Goal
整合前端、API 與資料儲存，檢視 CRUD 使用流程、Secrets 和小型重構。

## 2. 本週完成
- [x] 將功能分為 Must / Should / Nice to Have
- [x] 主要新增／查詢／修改／刪除流程完整可操作
- [x] Secrets 移到環境變數並提供 `.env`
- [x] 拆分長函式後，手動操作載入課程、篩選、加入課程、檢視課表與學分進度；用 Git diff 確認 API 路徑與回傳格式沒變

## 3. 問 AI 的三個重要問題
- [x] Q1：AI 修改後要檢查哪些面向？— 檔案、函式、API、依賴、Secret 和回歸影響。
- [x] Q2：長函式如何拆分？— 依驗證、渲染、計算和儲存職責整理。
- [x] Q3：如何判斷核心功能完成度？— 以使用流程和測試證據逐項確認。

## 4. Web Concept of the Week
瀏覽器透過 HTTP 呼叫 API；後端驗證輸入和權限後讀寫資料並回應，前端再依結果更新 UI。重構應整理內部職責，同時以既有成功與失敗流程確認行為沒有改變。

## 5. Debugging Record
**Problem:** 長函式同時處理資料、驗證、計算和畫面。  
**Error / symptom:** 修改一項功能可能影響篩選、進度或課表。  
**Root cause:** 職責耦合。  
**How I found it:** 比對資料載入、渲染與計算流程。  
**Fix:** 小步拆分並回歸測試，避免不必要地改變 API 契約。

## 6. Security Check
- [x] 確認 Secret 僅由受控環境提供
- [x] 後端驗證輸入並確認使用者有權操作資料
- [x] 評估公開 API 與登入端點的 Rate Limiting

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 先列出改動和影響，再檢查 API contract 與既有功能。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 不應為了拆函式而改變原有介面。  
**如果下次自己做，我會：** 先完成一條端到端流程並測失敗案例，再進行小型重構。

---

# W12 Learning Log

## 1. 本週 Project Goal
在部署前檢視 HTTPS、Secrets、CORS、登入授權、前端敏感資料、除錯資訊與公開服務風險。

## 2. 本週完成
- [x] 完成程式碼層級的部署前 Security Review
- [x] 檢查 HTTPS、Secrets、CORS、Authentication / Authorization
- [x] 在 https://demo.wke.csie.ncnu.edu.tw/s115321012/ 驗證 Google 登入、瀏覽與選課操作
- [x] 完整檢查 Git 歷史是否曾包含 Secret

## 3. 問 AI 的三個重要問題
- [x] Q1：公開部署前有哪些 Critical / Important / Optional 風險？— 依證據和部署條件分類。
- [x] Q2：HTTPS、Cookie 與 Reverse Proxy 如何配合？— 外部 HTTPS 和後端感知的 scheme 都要確認。
- [x] Q3：如何解讀 DevTools Cookie？— 本機 HTTP 的 Secure 未勾選不等於已驗證正式 HTTPS。

## 4. Web Concept of the Week
HTTPS 是 HTTP over TLS，保護傳輸中的機密性與完整性並驗證伺服器。反向代理若負責 TLS termination，必須正確且可信地傳遞原始 scheme，後端才會替 Session Cookie 設定 `Secure`。HTTPS 不會自動修正 XSS、錯誤授權或 Secret 管理問題。

## 5. Debugging Record
**Problem:** 本機 DevTools 顯示 Session Cookie 的 Secure 未勾選。  
**Error / symptom:** 本機頁面使用 `http://127.0.0.1`。  
**Root cause:** 後端只在請求 scheme 為 HTTPS 時設定 `Secure`。  
**How I found it:** 對照 Cookie 屬性與後端 `set_cookie` 設定。  
**Fix:** 本機 HTTP 情境屬預期結果；正式部署需強制 HTTPS，並在正式網址重新驗證，不把本機結果當作部署驗收。

## 6. Security Check
- [x] 程式碼層級檢查 CORS、前端 Secret、Console / Debug、登入與資料存取
- [x] 確認無 Critical 問題；記錄 HTTPS、記憶體 Session、錯誤細節與 API 文件等部署風險
- [x] 已檢查完整 Git 歷史，未發現 Client Secret（僅有公開的 Client ID）

## 7. Reflection（反思）
**這週 AI 最有幫助的地方：** 把程式碼已確認事項與需在實際部署環境驗證的條件分開。  
**AI 哪裡講錯、講不清楚或讓我誤判：** 靜態檢查不能證明公開端點已使用 HTTPS，也不能取代部署後驗收。  
**如果下次自己做，我會：** 先完成程式碼檢查，再部署至 HTTPS 測試站，檢查 Cookie、Network、錯誤回應與權限。
