# 穿搭日記 outfit-diary

手機優先的 PWA：每天記錄穿搭，Q 版角色會穿上同一套（衣櫃 7 件上衣 × 3 件下身 × 6 種髮型，或上傳 ChatGPT 依照片生成的角色圖）。
儲存方式跟 beauty-log 一樣：資料存在這個 repo 的 `data` 分支（`data/log.json` + `images/days/`），程式碼在 `main`。

- 網址：https://kaojia.github.io/outfit-diary/
- 純靜態網頁，不需要 npm build，push 到 main 就會自動部署。

## 第一次設定（在 iMac 的「終端機」執行）

```bash
cd ~/Documents/3_個人開發/outfit-diary
git init -b main
git add .
git commit -m "穿搭日記：衣櫃、髮型、日曆、統計、GitHub 儲存"
gh repo create kaojia/outfit-diary --public --source=. --push
```

開啟 GitHub Pages：repo → **Settings → Pages → Build and deployment → Source 選「GitHub Actions」**。

## Token

可以直接沿用 beauty-log 的 fine-grained token：GitHub → Settings → Developer settings → Fine-grained tokens → 點那把 token → **Edit** →
Repository access 多勾 `kaojia/outfit-diary`（Permissions → Contents 維持 Read and write）→ Update。

## 手機上

1. Safari 打開 https://kaojia.github.io/outfit-diary/
2. 右上角 ⚙︎ → 貼上 Token → 「連線」→ 第一次按「建立 data 分支」
3. 分享 →「加入主畫面」

## 每天用法

- **衣櫃**：換裝 → 選上衣、下身、髮型 → 儲存穿搭
- **照片**：ChatGPT 專案「穿搭角色」傳照片生成 → App 按「📷 上傳角色圖」→ 儲存（純色背景會自動去掉）

## 新增衣服

告訴 Claude 要加哪件；素色、款式相同的可以用換色免費做，新款式要在 Mac 上用 `~/Documents/穿搭角色/` 的腳本生成。
