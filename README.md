# 暨南大學排課與學分管理系統

這是以 FastAPI 與原生 HTML、CSS、JavaScript 建置的課程規劃網站，提供課程瀏覽、選課、衝堂提示、課表及學分進度檢視。

## 專案結構

```text
.
├─ README.md
├─ html/
│  ├─ index.html
│  ├─ settings.html
│  └─ timetable.html
├─ css/
├─ js/
├─ assets/
│  ├─ images/
│  └─ icons/
├─ data/
├─ docs/
├─ selenium/
├─ user_data/                 # 執行時產生，不提交
├─ server.py
├─ .github/
└─ .gitignore
```

`server.py` 提供 API 與頁面服務；`html/` 存放頁面；`data/` 是公開課程資料；`selenium/` 中的工具可用來更新課程資料。使用者選課資料寫入 `user_data/`，不應提交至版本控制。

## 本機啟動

請在已安裝 FastAPI、Uvicorn 與 Google Auth 套件的 Python 環境中，於專案根目錄執行：

```powershell
python -m uvicorn server:app --reload --port 7777
```

然後開啟 <http://localhost:7777/>。登入功能需在 Google Identity Services 設定中授權對應的網站來源。

## 專案文件

- [專案提案](docs/proposal.md)
- [系統架構](docs/architecture.md)
- [安全性與部署注意事項](docs/security.md)
- [期末成果報告](docs/final-report.md)
