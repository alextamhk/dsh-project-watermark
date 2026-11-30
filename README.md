# dsh-project-watermark

DeepSeek Harness（DSH）Web GUI 外掛：在對話區背景用暗色大字顯示**目前 Project（Workspace）名稱**，
像 wallpaper 一樣固定在背景、不擋操作；**切換 Project 時閃一下**（預設 3 秒淡回），
避免一時沒注意而在錯的 Project 裡下指令。

## 效果

- 位置：對話區（中欄）背景、水平置中、垂直偏上（「高度」% 之外還可用「Y 位移」px 微調），
  `position: fixed`，不隨捲動移動。
- 樣式：粗體、`clamp(40px, 9vw, 200px)`，平常 5% 透明度。
- 顏色：深色模式預設白（`#ffffff`）、淺色模式預設黑（`#000000`），
  依 GUI 主題自動切換（偵測 `<body data-ds-dark-theme>`），換主題即時重繪。
- 閃爍：名稱變更時先亮到 16%，再用 3 秒淡回 5%。
- 不干擾：`pointer-events: none`、`user-select: none`，點擊與選取完全穿透。
- 名稱解析順序與 DSH composer 的 workspace chip **完全相同**：
  1. 目前 Session 所屬 Workspace 的 `title`
  2. 否則（未分組 Session）用 Session `cwd` 的最後一段目錄名
  3. 都沒有 → 不顯示

## 安裝

```powershell
# 本機開發（link）
dsh plugin --profile web add "link:C:/Projects/dsh-project-watermark"

# 或從 Git
dsh plugin --profile web add github:alextamhk/dsh-project-watermark
```

安裝後：

1. Host 端 bundle 由 `patchReload: live` 熱套用，**不需要重啟 `dsh web`**。
2. 瀏覽器需要**硬重新整理（Ctrl+Shift+R）**，client bundle 才會載入。

驗證：

```powershell
dsh plugin --profile web list
dsh --profile web --dump-config | Select-String 'project-watermark'
```

## 設定

`設定 → 通用` 最下面多一列「**Project 背景浮水印**」：

| 控制項 | 範圍 | 預設 |
|---|---|---|
| 顯示 | 開／關 | 開 |
| 深色模式顏色 | 系統選色器（`#rrggbb`） | `#ffffff` |
| 淺色模式顏色 | 系統選色器（`#rrggbb`） | `#000000` |
| 平常透明度 | 0–30% | 5% |
| 閃爍亮度 | 2–50% | 16% |
| 字級 | 3–16vw | 9vw |
| 高度 | 4–50% | 20% |
| Y 位移 | -400–400 px（正值往下） | 0 |
| 閃爍時間 | 0.3–6 秒 | 3 秒 |

設定存在瀏覽器 `localStorage`（`hss.project-watermark.settings.v1`），**每人每瀏覽器一份**，
不寫入 profile、不需要重啟。

> 之後接 HSS（Harness-Self-Sys）多人版時，這一層會換成 Host 的「每人一份偏好」
> （`/__hss/prefs`），讓同一個人在不同裝置看到一致的設定。

## 架構

| 檔案 | 角色 |
|---|---|
| `index.js` | Host 半邊。只宣告 Loader entry；開發期可開 `WM_DEBUG=1` 掛 `POST /__wm/log` debug 通道。 |
| `src/client/index.js` | 瀏覽器半邊原始碼（React + 純 DOM 圖層）。 |
| `client.js` | 由 `build.mjs` 產生的 `__ModuleLoader__` bundle；**不要手改**。 |
| `cordis.patch.yml` | 把 `project-watermark` 插入 profile。 |

瀏覽器半邊掛兩個 slot：

- `conversation.input.overlay`（session scope，list）：拿 `sessionId`／`useSessions`／`useWorkspaces`，
  算出名稱後**用純 DOM 把背景層掛到 `document.body`**——不動 composer 版面、不需要 react-dom，
  也避開 composer 祖先的 transform／overflow。
- `settings.general.item`（root scope，list）：設定頁「通用」的加成式列。

### 為什麼圖層要自己清

HMR 會重新執行 client module，但舊 module 掛在 `document.body` 的 DOM 不會自動消失。
所以 `apply()` 與 dispose 都會呼叫 `removeLayers()`，確保任何時刻只有一層背景——
否則切換 Project 時會看到兩個不同位置的字疊在一起。

## 開發

```powershell
node build.mjs      # 產生 client.js
node --check client.js
```

改 `src/client/index.js` 後重跑 `build.mjs`，瀏覽器硬重整即可；沒有其他建置步驟。
改 `index.js`（Host 半邊）需要 `dsh plugin remove` + `add` 讓 patch 重新套用。

## 移除

```powershell
dsh plugin --profile web remove "dsh-project-watermark"
```

## 授權

MIT
