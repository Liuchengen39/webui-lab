# 系統架構

## 元件

- **前端頁面**：`html/` 中的 `index.html`、`timetable.html` 與 `settings.html`，搭配根目錄的 `css/` 和 `js/`。
- **靜態資源**：`assets/` 放置圖示及圖片；`data/` 放置課程清單與學分設定。
- **API 與頁面服務**：`server.py` 使用 FastAPI 提供 API、明確的頁面路由，以及 `/css`、`/js`、`/assets`、`/data` 靜態資源路徑。
- **資料更新工具**：`selenium/` 的腳本從校方課程網站擷取資料並輸出至 `data/`。
- **個人資料**：登入後的選課 JSON 儲存在 `user_data/`；此目錄不應由靜態檔案路由公開。

## 主要資料流

1. 瀏覽器載入頁面與前端靜態資源。
2. 前端向 `/api/courses/*` 取得課程，並向 `/api/auth/*`、`/api/user/courses` 執行登入及個人選課操作。
3. FastAPI 從 `data/` 載入公開課程資料，並將登入使用者的選課資料讀寫至 `user_data/`。
4. Google Identity Services 提供登入憑證；後端驗證憑證後建立登入 session cookie。

## 主要 API

| 方法 | 路徑 | 用途 |
|---|---|---|
| GET | `/api/auth/config` | 取得前端登入所需的 Google Client ID |
| POST | `/api/auth/google` | 驗證 Google 登入憑證並建立 session |
| GET | `/api/auth/me` | 取得目前登入狀態 |
| POST | `/api/auth/logout` | 登出並清除 session cookie |
| GET / PUT | `/api/user/courses` | 讀取或保存登入者的選課資料 |
| GET | `/api/courses/cs`、`physical`、`common`、`general` | 取得課程分類資料 |

頁面與資源由同一個 FastAPI 服務提供，因此前端 API 使用同源請求。路由和資料檔案位置需保持一致；若調整資料夾，請同步更新 `server.py`、爬取腳本與頁面資源路徑。
