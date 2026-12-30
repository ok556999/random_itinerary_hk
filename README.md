# 隨機行程（`random_itinerary_hk`）

專為香港本地探索而設的免費 AI 網頁應用程式：設定 **香港 18 區（或隨機地區）**、**日期與行程時間**、**風格**、**隨機程度** 與 **驚喜元素**，由 **Cloudflare Workers AI（`@cf/openai/gpt-oss-120b`）** 按時間順序規劃順路行程，並附帶一鍵 **Google Maps 完整多站路線** 與 **站間港鐵／巴士導航**。

---

## 免費部署至 Cloudflare Pages（香港免 VPN・免信用卡）

本專案採用純原生 HTML / CSS / ES Module 與 Cloudflare Pages Functions，**無需 `npm install` 或繁複建置步驟**。

### 方法 A：透過 GitHub 自動部署（最推薦）
1. 將整個 `random_itinerary_hk` 專案上傳到 GitHub 儲存庫 `random_itinerary_hk`。
2. 登入 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，選擇 `random_itinerary_hk`。
3. 建置設定如下：
   - **Framework preset**：`None`
   - **Build command**：留空
   - **Build output directory**：`public`
4. 部署完成後，進入專案的 **Settings → Bindings → Add → Workers AI**：
   - **Variable name**：填入 `AI`
   - 儲存並按 **Retry deployment** 重新部署一次，即可免費啟用 `@cf/openai/gpt-oss-120b`！

### 方法 B：使用 Wrangler CLI 一鍵部署
```bash
npx wrangler pages deploy public --project-name=random-itinerary-hk
```
*(註：Cloudflare Pages 專案名稱規定只接受小寫字母、數字與連字號 `-`，不支援底線 `_`，因此 `wrangler.toml` 內保留 `random-itinerary-hk`。)*

---

## 本機預覽執行

```bash
node dev-server.mjs
```
預設開啟於 `http://localhost:8788`。
- 未設定 Cloudflare API Token 時，會自動以**本地示範模式**運行，方便測試介面、時間軸、盲盒揭曉與 Google Maps 路線連結。
- 如想於本機直接測試 Cloudflare Workers AI，可設定環境變數後啟動：
  ```bash
  CF_ACCOUNT_ID=你的AccountID CF_API_TOKEN=你的WorkersAIToken node dev-server.mjs
  ```

---

## 目錄結構
- `public/index.html`：主頁面與語意化結構
- `public/styles.css`：響應式介面與時間軸樣式
- `public/data/hkData.js`：香港 18 區清單、風格預設、隨機等級與本地示範行程引擎
- `public/app.js`：前端互動邏輯、單站鎖定重抽、驚喜盲盒、Google Maps 路線連結與 `localStorage` 收藏
- `functions/api/generate.js`：Cloudflare Pages Function（呼叫 `@cf/openai/gpt-oss-120b`）
- `wrangler.toml`：Cloudflare Pages 與 Workers AI 綁定設定
