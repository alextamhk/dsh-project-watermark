# AGENTS.md

給接手這個 repo 的 AI agent 的簡短須知。細節看 `README.md`。

## 這是什麼

DSH（DeepSeek Harness）Web GUI 外掛：在對話區背景用暗色大字顯示**目前 Project（Workspace）名稱**，
切換 Project 時閃一下（預設 3 秒淡回）。純前端，沒有後端邏輯。

## 檔案

| 檔案 | 角色 |
|---|---|
| `src/client/index.js` | 瀏覽器半邊原始碼，**功能都在這裡**，改這個 |
| `build.mjs` | esbuild 打包成 `__ModuleLoader__` bundle |
| `client.js` | 產物，**不要手改**，由 build 覆蓋 |
| `index.js` | Host 半邊：只宣告 loader entry；`WM_DEBUG=1` 時開 `/__wm/log` |
| `cordis.patch.yml` | 把插件插進 profile |
| `README.md` | 給人看的說明；動到設定欄位要同步更新設定表 |

## 開發流程

1. 改 `src/client/index.js`
2. `node build.mjs`（或 `npm run build`）→ 重新產生 `client.js`
3. `node --check client.js`
4. 瀏覽器 **Ctrl+Shift+R** 硬重新整理

改 `index.js`（Host 半邊）要多做 `dsh plugin --profile web remove` + `add`（或重啟 `dsh web`），
client 半邊不需要。

## 不要做

- 不要手改 `client.js`（改了下次 build 就消失），也不要只改它不 build。
- 不要 commit `node_modules/`。
- 不要把顏色、透明度、字級等**寫死在 paint 裡**；一律走 `settings`（都有 normalize/clamp）。

## 設計約定與地雷

1. 圖層是**純 DOM** 掛在 `document.body`，不進 React 樹；slot 元件只負責拿 `sessionId` / hooks 與觸發重繪。
2. **閃爍**（`paint()` 的 animate 分支）：
   - 幾何重繪（resize、掛載後那次 repaint）**不可以碰 opacity**，否則會在同一個 frame 把剛開始的閃爍蓋掉；
   - 開始閃爍前要 `void text.offsetWidth` 強制 reflow，否則 transition 不會觸發；
   - 用 timer 在 `flashMs` 後把 opacity 定案，避免 transition 被打斷。
3. 文字樣式是 `line-height:1` + `overflow:hidden`：`g/p/y` 下伸部會超出行框約 0.14em，
   靠 `padding-bottom:0.22em` 保留。**改字級、行高或 font-family 後要重新確認沒有裁字**。
4. 名稱解析順序要跟 DSH composer 的 workspace chip 一致：
   Workspace `title` → Session `cwd` basename → `''`（不顯示）。**不要**加「最近使用的 Workspace」猜測。
5. 設定存 `localStorage`，key 是 `hss.project-watermark.settings.v1`；每次讀寫都過 `normalize()`。
6. 背景層要 `pointer-events:none`、`user-select:none`、`z-index:0`，不能擋操作。
7. 顏色分深色／淺色兩組，由 `pickColor(settings)` 依 `<body data-ds-dark-theme>`（DSH ThemePresenter 掛的）
   決定；換主題時由 `MutationObserver` 觸發 `paint(..., animate=false)` 更新顏色，**不要**因此重新閃爍。

## 驗證

- 語法：`node --check client.js`
- 行為／視覺：用 headless Chrome + CDP（不需要 Playwright）把 `paint()` 抽出來跑，
  量 `getComputedStyle(text).opacity` 的逐 frame 變化（閃爍）與截圖（裁切）。
- 改完記得確認「切換 Project 會閃、閃完回到平常透明度、字沒有被裁」。

## 安裝與發布

```powershell
# 本機開發（link）
dsh plugin --profile web add "link:C:/Projects/dsh-project-watermark"
```

推送：直接 `git push`。origin 是 `git@github-alextamhk:alextamhk/dsh-project-watermark.git`
（本機預設的 `git@github.com` 金鑰是 alextamhkff，對這個 repo 會被拒）。

## Commit

繁中一句話標題：`project-watermark：<做了什麼>`；`client.js` 與 `src/client/index.js` 一起 commit。
