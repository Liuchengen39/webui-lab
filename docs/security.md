# 安全性與部署注意事項

此文件描述目前程式的安全邊界及公開部署前仍需處理的事項，不代表已完成正式的滲透測試或部署安全驗證。

## HTTPS 與 Cookie

- 公開部署應在入口代理或託管平台強制 HTTPS。
- session cookie 設有 `HttpOnly` 與 `SameSite=Lax`；`Secure` 依後端收到的請求 scheme 設定。使用反向代理時，需正確設定並信任 HTTPS forwarded headers，並確認正式環境的 cookie 確實帶有 `Secure`。
- 本機 `http://127.0.0.1` 的 cookie 沒有 `Secure` 是預期結果，不能當作正式環境的驗收。
- 已部署於 `https://demo.wke.csie.ncnu.edu.tw/s115321012/` 測試 Google 登入、瀏覽與選課操作。

## 認證與資料

- 後端會驗證 Google ID token，並以 cookie session 識別使用者。
- 目前只要求 Google 帳號已驗證電子郵件，沒有校內網域限制或 allowlist，任何 Google 帳號都能登入；若僅供校內使用，需在後端加入檢查。
- 目前沒有 API 或登入端點的 rate limiting，公開部署前應評估限流。
- 目前 session 儲存在 Python process 的記憶體；多 worker 或多副本部署前，需改用共享且有到期管理的 session 儲存方式。
- 使用者選課資料寫入 `user_data/`。該目錄已列入 `.gitignore`，不可放進公開靜態目錄或提交至 Git；正式環境也須規劃持久化、存取權限與備份。
- `data/` 中的課程 JSON 會透過靜態路由提供，應只放可公開的課程資訊。

## Secrets 與設定

- `.env` 被 `.gitignore` 忽略，不在 repo 中；`server.py` 可從專案根目錄載入簡單的 `KEY=VALUE` 設定，目前只使用 `GOOGLE_CLIENT_ID`。部署時請自行建立 `.env`，例如 `GOOGLE_CLIENT_ID=你的-client-id`。
- Google Client ID 是前端初始化登入所需的公開識別碼，不等同 Client Secret。任何真正的私密憑證都應使用部署平台的 Secret 管理功能，且不得提交或傳送至前端。
- 已檢查 Git 歷史，未發現 Client Secret。

## 網路與錯誤回應

- 前端與 API 目前同源提供，沒有設定寬鬆的 CORS allow-all 規則。若日後分離網域，應明確限制允許的來源，不要使用萬用來源搭配憑證。
- 部分後端錯誤回應可能包含底層例外文字（目前尚未修正）。公開部署前應檢視並避免把檔案路徑或內部錯誤細節回傳給使用者。
- 靜態路由只應掛載前端資產目錄與公開資料目錄；不要將整個專案根目錄掛成靜態目錄，以免暴露 `.env`、原始碼或使用者資料。