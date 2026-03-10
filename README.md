# Prayer Letters (Angular + SQL Server)

這個範例專案示範你要的架構：

- 前端用 **Angular**。
- 使用 Angular 的 **DI (Dependency Injection)** 注入 `PrayerLetterService`。
- 後端 API 連線到 **Windows Server 上的 SQL Server** 讀出 HTML。
- 前端透過 API 取得 HTML 後渲染成代禱信畫面。

## 架構

- `frontend/`: Angular 應用程式
- `backend/`: Node.js + Express + mssql API
- `db/init.sql`: SQL Server 建表與範例資料

> 注意：Angular 前端不應直接連 SQL Server，應透過後端 API，這樣安全且可控。

## 1) 建立 SQL 資料表

在 SQL Server 執行：

```sql
-- db/init.sql
```

## 2) 啟動後端 (Windows Server SQL)

```bash
cd backend
cp .env.example .env
# 修改 .env 的 SQL_SERVER / SQL_DATABASE / 帳密
npm install
npm run dev
```

API 會提供：

- `GET /api/prayer-letters/:year/:month`

## 3) 啟動 Angular 前端

```bash
cd frontend
npm install
npm start
```

前端預設呼叫 `http://localhost:3000/api`。

## Angular DI 重點

`PrayerLetterService` 使用 `@Injectable({ providedIn: 'root' })`，由 Angular DI 容器管理；
`AppComponent` 透過建構子注入 service 後呼叫 API：

- `frontend/src/app/services/prayer-letter.service.ts`
- `frontend/src/app/app.component.ts`

如果你想，我下一步可以直接幫你加上：

1. 月份清單由 API 回傳（哪些月份可點）。
2. 登入驗證（JWT）。
3. 後台上傳/編輯 HTML 代禱信。
4. 匯出 PDF 或列印版面。
