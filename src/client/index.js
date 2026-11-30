/**
 * project-watermark — browser 半。
 *
 * 在對話區背景畫「目前 project 名」的超大字：暗色、置中偏上，像 wallpaper；
 * 切換 project（= 目前 session 所屬的 Workspace 改變）時閃一下，預設 3 秒淡回。
 *
 * 名稱解析順序與 DSH composer 的 workspace chip 完全一致（也和 harness-workspace-title 一致）：
 *   1. 目前 Session 所屬 Workspace 的 title
 *   2. 否則（未分組 Session）用 Session cwd 的最後一段目錄名
 *   3. 都沒有 → 不顯示
 *
 * 為什麼掛在 conversation.input.overlay：這是 Session scope 的 slot，元件拿得到
 * sessionId / useSessions / useWorkspaces；背景層用純 DOM 掛到 document.body，
 * 不影響 composer 版面，也不需要 react-dom。
 */
import * as React from 'react'

const h = React.createElement

const PACKAGE_ID = 'project-watermark'
const LOCALE_NS = PACKAGE_ID
const SETTINGS_SLOT = 'settings.general.item'
const OVERLAY_SLOT = 'conversation.input.overlay'
const SETTINGS_ROW_ORDER = 60

const STORAGE_KEY = 'hss.project-watermark.settings.v1'
const SETTINGS_EVENT = 'hss-project-watermark-settings'

const DEFAULTS = {
  enabled: true,
  colorDark: '#ffffff',
  colorLight: '#000000',
  opacity: 0.05,
  flashOpacity: 0.5,
  fontSizeVw: 6,
  topVh: 20,
  yOffset: 345,
  flashMs: 3000,
}

const zh = {
  'settings.title': 'Project 背景浮水印',
  'settings.description': '在對話區背景用暗色大字顯示目前 Project（Workspace）名稱；切換 Project 時會閃一下再淡回。深色／淺色模式的顏色分開設定，會跟著 GUI 主題自動切換；透明度、字級與位置都可調整。',
  'settings.toggle': '顯示',
  'settings.colorDark': '深色模式',
  'settings.colorLight': '淺色模式',
  'settings.opacity': '平常透明度',
  'settings.flashOpacity': '閃爍亮度',
  'settings.fontSize': '字級',
  'settings.top': '高度',
  'settings.yOffset': 'Y 位移',
  'settings.flashMs': '閃爍時間',
}

const en = {
  'settings.title': 'Project background watermark',
  'settings.description': 'Shows the current Project (Workspace) name as a large dim watermark behind the conversation, and flashes once when the Project changes. Dark and light mode colours are set separately and follow the GUI theme automatically.',
  'settings.toggle': 'Show',
  'settings.colorDark': 'Dark mode',
  'settings.colorLight': 'Light mode',
  'settings.opacity': 'Idle opacity',
  'settings.flashOpacity': 'Flash opacity',
  'settings.fontSize': 'Size',
  'settings.top': 'Height',
  'settings.yOffset': 'Y offset',
  'settings.flashMs': 'Flash duration',
}

const STYLE_TEXT = [
  '.pwm-row{border-bottom:.5px solid var(--dsw-alias-border-l2);justify-content:space-between;align-items:center;gap:24px;padding:16px 0;display:flex}',
  '.pwm-rowText{min-width:0}',
  '.pwm-rowTitle{font-size:14px;line-height:20px}',
  '.pwm-rowDescription{color:var(--dsw-alias-label-secondary);margin-top:4px;font-size:12px;line-height:18px}',
  '.pwm-rowControl{align-items:center;justify-content:flex-end;gap:12px;flex:0 1 auto;flex-wrap:wrap;min-width:0;display:flex}',
  '.pwm-field{align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap;display:flex}',
  '.pwm-range{width:88px;accent-color:var(--dsw-alias-state-business-primary)}',
  '.pwm-picker{box-sizing:border-box;width:26px;height:26px;padding:2px;border:.5px solid var(--dsw-alias-border-l3);border-radius:8px;background:transparent;cursor:pointer;-webkit-appearance:none;appearance:none}',
  '.pwm-picker::-webkit-color-swatch-wrapper{padding:0}',
  '.pwm-picker::-webkit-color-swatch{border:none;border-radius:5px}',
  '.pwm-toggle{flex:none;width:16px;height:16px;margin:0;accent-color:var(--dsw-alias-state-business-primary);cursor:pointer}',
  '.pwm-toggleLabel{align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer;display:flex}',
].join('')

function clamp(value, min, max) {
  const n = Number(value)
  if (!Number.isFinite(n)) return min
  return Math.min(max, Math.max(min, n))
}

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/

function hexOr(value, fallback) {
  return typeof value === 'string' && HEX_COLOR.test(value) ? value : fallback
}

function normalize(raw) {
  const source = raw && typeof raw === 'object' ? raw : {}
  // 舊版只有一個 color：自訂顏色兩邊都沿用；舊預設白在淺色模式改用黑，不然白字看不見。
  const legacy = hexOr(source.color, null)
  const legacyForLight = legacy !== null && legacy.toLowerCase() !== '#ffffff' ? legacy : null
  return {
    enabled: source.enabled !== false,
    colorDark: hexOr(source.colorDark, legacy ?? DEFAULTS.colorDark),
    colorLight: hexOr(source.colorLight, legacyForLight ?? DEFAULTS.colorLight),
    opacity: clamp(source.opacity ?? DEFAULTS.opacity, 0, 0.5),
    flashOpacity: clamp(source.flashOpacity ?? DEFAULTS.flashOpacity, 0, 0.6),
    fontSizeVw: clamp(source.fontSizeVw ?? DEFAULTS.fontSizeVw, 3, 18),
    topVh: clamp(source.topVh ?? DEFAULTS.topVh, 2, 60),
    yOffset: clamp(source.yOffset ?? DEFAULTS.yOffset, -400, 400),
    flashMs: clamp(source.flashMs ?? DEFAULTS.flashMs, 300, 10000),
  }
}

const DARK_THEME_ATTRIBUTE = 'data-ds-dark-theme'

/**
 * GUI 目前是不是深色主題。
 * DSH 的 ThemePresenter 在 <body> 掛 data-ds-dark-theme，並在 <html> 設 color-scheme；
 * 兩者都拿不到時才退回系統偏好。
 */
function isDarkTheme() {
  if (typeof document === 'undefined') return false
  const body = document.body
  if (body && body.hasAttribute(DARK_THEME_ATTRIBUTE)) return true
  const root = document.documentElement
  const scheme = root && root.style ? root.style.colorScheme : ''
  if (scheme === 'dark') return true
  if (scheme === 'light') return false
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false
}

/** 依目前主題挑深色／淺色模式的顏色。 */
function pickColor(settings) {
  return isDarkTheme() ? settings.colorDark : settings.colorLight
}

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return normalize(raw ? JSON.parse(raw) : undefined)
  } catch {
    return normalize(undefined)
  }
}

function writeStored(next) {
  const normalized = normalize(next)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
  } catch {
    /* private mode：不影響本次顯示 */
  }
  window.dispatchEvent(new CustomEvent(SETTINGS_EVENT, { detail: normalized }))
  return normalized
}

function useLocalSettings() {
  const [settings, setSettings] = React.useState(readStored)
  React.useEffect(() => {
    const onChange = (event) => setSettings(normalize(event.detail))
    window.addEventListener(SETTINGS_EVENT, onChange)
    return () => window.removeEventListener(SETTINGS_EVENT, onChange)
  }, [])
  const update = React.useCallback((patch) => {
    writeStored({ ...readStored(), ...patch })
  }, [])
  return [settings, update]
}

function basename(path) {
  if (typeof path !== 'string' || path === '') return ''
  const normalized = path.replace(/[\\/]+$/u, '')
  const cut = Math.max(normalized.lastIndexOf('/'), normalized.lastIndexOf('\\'))
  return cut === -1 ? normalized : normalized.slice(cut + 1)
}

/** 與 DSH composer workspace chip 相同的解析順序。 */
function resolveWorkspaceName(sessionId, sessions, workspaces) {
  if (typeof sessionId !== 'string' || sessionId === '') return ''
  const items = workspaces && Array.isArray(workspaces.items) ? workspaces.items : []
  const owner = items.find((item) => item && Array.isArray(item.sessionIds) && item.sessionIds.indexOf(sessionId) !== -1)
  if (owner && typeof owner.title === 'string' && owner.title !== '') return owner.title
  const row = sessions && sessions.byId ? sessions.byId[sessionId] : undefined
  return basename(row ? row.cwd : undefined)
}

/* ------------------------------------------------------------------ *
 * 背景層：純 DOM，掛在 document.body，不經 React。
 * ------------------------------------------------------------------ */

const layerState = {
  layer: null,
  text: null,
  name: '',
  settings: null,
  flashUntil: 0,
  flashTimer: 0,
}

const LAYER_ID = 'hss-project-watermark-layer'
/** 閃爍動畫結束後多留一點時間，等 transitionend 真的跑完再定案。 */
const FLASH_TAIL_MS = 120

function now() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now()
}

/** 停掉進行中的閃爍（換名字、關閉、HMR 都用得到）。 */
function clearFlash() {
  layerState.flashUntil = 0
  if (layerState.flashTimer !== 0) {
    window.clearTimeout(layerState.flashTimer)
    layerState.flashTimer = 0
  }
}

/** 收掉所有殘留的背景層（含舊 module 實例、HMR 重載留下的）。 */
function removeLayers() {
  clearFlash()
  for (const node of document.querySelectorAll('[data-wm-layer]')) node.remove()
  layerState.layer = null
  layerState.text = null
}

function ensureLayer() {
  if (layerState.layer && layerState.layer.isConnected) return layerState
  // 不能沿用舊 module 留下的層：那份 layerState 已隨舊實例失效，留著就是重疊。
  removeLayers()
  const layer = document.createElement('div')
  layer.id = LAYER_ID
  layer.setAttribute('data-wm-layer', '')
  layer.setAttribute('aria-hidden', 'true')
  layer.style.cssText = [
    'position:fixed',
    'left:0',
    'top:0',
    'width:0',
    'height:0',
    'overflow:hidden',
    'pointer-events:none',
    'user-select:none',
    'z-index:0',
    'contain:layout paint',
  ].join(';')
  const text = document.createElement('div')
  text.setAttribute('data-wm-text', '')
  text.style.cssText = [
    'position:absolute',
    'left:0',
    'right:0',
    'text-align:center',
    'white-space:nowrap',
    'overflow:hidden',
    'text-overflow:ellipsis',
    'user-select:none',
    'will-change:opacity',
    'font-family:system-ui,"Segoe UI","Microsoft JhengHei",sans-serif',
    'font-weight:700',
    'letter-spacing:0.02em',
    'line-height:1',
    // line-height:1 的行框只有 1em 高，而 Segoe UI 的 g/p/y 下伸部會超出行框約 0.14em；
    // 沒有這段 padding 時 overflow:hidden 會把字的尾巴切平（不是被對話區裁掉）。
    'padding-bottom:0.22em',
  ].join(';')
  layer.appendChild(text)
  document.body.appendChild(layer)
  layerState.layer = layer
  layerState.text = text
  return layerState
}

function conversationRect(anchor) {
  const host = (anchor && anchor.closest && anchor.closest('[data-conversation-content]'))
    || document.querySelector('[data-conversation-content]')
  if (host) {
    const box = host.getBoundingClientRect()
    if (box.width > 0 && box.height > 0) return box
  }
  return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
}

/** 立即設定 opacity（不跑 transition）。 */
function settle(text, opacity) {
  text.style.transition = 'none'
  text.style.opacity = String(opacity)
}

function paint(anchor, name, settings, animate) {
  const layer = ensureLayer()
  if (!settings.enabled || name === '') {
    clearFlash()
    layer.layer.style.display = 'none'
    return
  }
  const box = conversationRect(anchor)
  layer.layer.style.display = ''
  layer.layer.style.left = box.left + 'px'
  layer.layer.style.top = box.top + 'px'
  layer.layer.style.width = box.width + 'px'
  layer.layer.style.height = box.height + 'px'

  const text = layer.text
  if (text.textContent !== name) text.textContent = name
  text.style.top = Math.round((box.height * settings.topVh) / 100 + settings.yOffset) + 'px'
  text.style.fontSize = 'clamp(40px, ' + settings.fontSizeVw + 'vw, 200px)'
  text.style.color = pickColor(settings)
  text.style.maxWidth = Math.round(box.width * 0.94) + 'px'
  text.style.margin = '0 auto'

  const changed = layerState.name !== name
  layerState.name = name
  layerState.settings = settings

  const flashing = layerState.flashUntil > now()

  // 純幾何重繪（resize、掛載後的 repaint）：只調位置，不要打斷進行中的閃爍。
  // 這裡原本會把 opacity 直接寫回平常值，導致「掛載那一輪的閃爍」在同一個
  // frame 內被蓋掉——切換 Project 常常是整個 overlay 重新掛載，所以看起來就是
  // 「完全沒有閃」。
  if (!animate) {
    if (!flashing) settle(text, settings.opacity)
    return
  }

  // 名稱沒變（只是改了設定）：不閃，直接套用新的平常透明度。
  if (!changed) {
    if (!flashing) settle(text, settings.opacity)
    return
  }

  // 名稱改變：先亮到 flashOpacity，再花 flashMs 淡回 opacity。
  clearFlash()
  layerState.flashUntil = now() + settings.flashMs
  settle(text, settings.flashOpacity)
  // 強制一次樣式計算，讓「亮」的狀態真的被算出來。少了這一步，同一 frame 內
  // 立刻改成目標值時瀏覽器只會看到 opacity 沒變，transition 根本不會觸發。
  void text.offsetWidth
  window.requestAnimationFrame(() => {
    if (layerState.text !== text) return
    text.style.transition = 'opacity ' + settings.flashMs + 'ms cubic-bezier(0.22, 1, 0.36, 1)'
    text.style.opacity = String(settings.opacity)
  })
  // 保險：transition 若被 resize / 重新掛載 / 分頁切換打斷，時間到仍要回到平常值。
  layerState.flashTimer = window.setTimeout(() => {
    layerState.flashTimer = 0
    layerState.flashUntil = 0
    if (layerState.text !== text) return
    const latest = layerState.settings || settings
    if (!latest.enabled) return
    settle(text, latest.opacity)
  }, settings.flashMs + FLASH_TAIL_MS)
}

/* ------------------------------------------------------------------ *
 * Slot 元件。
 * ------------------------------------------------------------------ */

function WatermarkOverlay(props) {
  const [settings] = useLocalSettings()
  const sessions = props.useSessions((state) => state)
  const workspaces = props.useWorkspaces((state) => state)
  const name = resolveWorkspaceName(props.sessionId, sessions, workspaces)
  const anchorRef = React.useRef(null)

  React.useEffect(() => {
    paint(anchorRef.current, name, settings, true)
  }, [name, settings])

  const latest = React.useRef({ name, settings })
  latest.current = { name, settings }

  React.useEffect(() => {
    let frameHandle = 0
    const repaint = () => {
      if (frameHandle !== 0) return
      frameHandle = window.requestAnimationFrame(() => {
        frameHandle = 0
        paint(anchorRef.current, latest.current.name, latest.current.settings, false)
      })
    }
    window.addEventListener('resize', repaint)
    const target = anchorRef.current && anchorRef.current.closest
      ? anchorRef.current.closest('[data-conversation-content]')
      : null
    const observer = target ? new ResizeObserver(repaint) : null
    if (observer && target) observer.observe(target)
    // 換主題時 DSH 會切 <body data-ds-dark-theme>（並改 <html> 的 color-scheme）：
    // 這裡只重繪顏色，不重新閃爍。
    const themeObserver = new MutationObserver(repaint)
    themeObserver.observe(document.body, { attributes: true, attributeFilter: [DARK_THEME_ATTRIBUTE] })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ds-theme-source', 'style'] })
    const schemeMedia = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null
    if (schemeMedia) schemeMedia.addEventListener('change', repaint)
    void repaint()
    return () => {
      if (frameHandle !== 0) window.cancelAnimationFrame(frameHandle)
      window.removeEventListener('resize', repaint)
      if (observer) observer.disconnect()
      themeObserver.disconnect()
      if (schemeMedia) schemeMedia.removeEventListener('change', repaint)
    }
  }, [])

  return h('span', { ref: anchorRef, 'data-wm-anchor': '', style: { display: 'none' } })
}

let debugSent = false
function debugOnce(info) {
  if (debugSent) return
  debugSent = true
  window.setTimeout(() => {
    try {
      const workspaces = info.workspaces && Array.isArray(info.workspaces.items)
        ? info.workspaces.items.map((item) => ({ id: item && item.workspaceId, title: item && item.title, path: item && item.path, n: item && Array.isArray(item.sessionIds) ? item.sessionIds.length : null }))
        : null
      const row = info.sessions && info.sessions.byId ? info.sessions.byId[info.sessionId] : null
      const payload = {
        at: new Date().toISOString(),
        href: window.location.href,
        sessionId: info.sessionId,
        resolved: info.name,
        sessionCwd: row ? row.cwd : null,
        workspaces,
        stdProps: Object.keys(info.props || {}),
      }
      void fetch('/__wm/log', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(payload) }).catch(() => {})
    } catch (error) {
      void fetch('/__wm/log', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ error: String(error) }) }).catch(() => {})
    }
  }, 1500)
}

function WatermarkSettingsRow(props) {
  const t = props.t
  const [settings, update] = useLocalSettings()

  const field = (label, control) =>
    h('label', { className: 'pwm-field' }, h('span', null, label), control)
  const colorPicker = (key) =>
    h('input', {
      className: 'pwm-picker',
      type: 'color',
      value: settings[key],
      onChange: (event) => update({ [key]: event.target.value }),
      'aria-label': t('settings.' + key),
    })
  /** 帶正負號的 px 標籤：0px / +25px / -25px。 */
  const offsetLabel = (value) => (value > 0 ? '+' : '') + Math.round(value) + 'px'
  const range = (key, min, max, step, format) =>
    h('input', {
      className: 'pwm-range',
      type: 'range',
      min,
      max,
      step,
      value: settings[key],
      onChange: (event) => update({ [key]: Number(event.target.value) }),
      'aria-label': t('settings.' + key),
      title: format(settings[key]),
    })

  return h(
    'div',
    { className: 'pwm-row', 'data-project-watermark': '' },
    h(
      'div',
      { className: 'pwm-rowText' },
      h('div', { className: 'pwm-rowTitle' }, t('settings.title')),
      h('div', { className: 'pwm-rowDescription' }, t('settings.description')),
    ),
    h(
      'div',
      { className: 'pwm-rowControl' },
      field(t('settings.colorDark'), colorPicker('colorDark')),
      field(t('settings.colorLight'), colorPicker('colorLight')),
      field(t('settings.opacity') + ' ' + Math.round(settings.opacity * 100) + '%', range('opacity', 0, 0.3, 0.005, (v) => String(Math.round(v * 100)) + '%')),
      field(t('settings.flashOpacity') + ' ' + Math.round(settings.flashOpacity * 100) + '%', range('flashOpacity', 0.02, 0.5, 0.005, (v) => String(Math.round(v * 100)) + '%')),
      field(t('settings.fontSize') + ' ' + Math.round(settings.fontSizeVw) + 'vw', range('fontSizeVw', 3, 16, 0.5, (v) => String(v) + 'vw')),
      field(t('settings.top') + ' ' + Math.round(settings.topVh) + '%', range('topVh', 4, 50, 1, (v) => String(v) + '%')),
      field(t('settings.yOffset') + ' ' + offsetLabel(settings.yOffset), range('yOffset', -400, 400, 5, offsetLabel)),
      field(t('settings.flashMs') + ' ' + (settings.flashMs / 1000).toFixed(1) + 's', range('flashMs', 300, 6000, 100, (v) => String(v / 1000) + 's')),
      h(
        'label',
        { className: 'pwm-toggleLabel' },
        h('input', {
          className: 'pwm-toggle',
          type: 'checkbox',
          checked: settings.enabled,
          onChange: (event) => update({ enabled: event.target.checked }),
        }),
        t('settings.toggle'),
      ),
    ),
  )
}

export const inject = ['slots', 'locale']

export function apply(ctx) {
  // HMR 會重新執行這個 module，舊實例掛在 body 的背景層不會自己消失。
  removeLayers()
  ctx.effect(() => () => removeLayers(), PACKAGE_ID + ': layer cleanup')

  ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh, en }), PACKAGE_ID + ': dictionaries')
  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = PACKAGE_ID
    style.dataset.pluginCss = PACKAGE_ID + '/styles'
    style.textContent = STYLE_TEXT
    document.head.append(style)
    return () => style.remove()
  }, PACKAGE_ID + ': styles')

  ctx.slots.inject(OVERLAY_SLOT, () =>
    ctx.slots.register({ name: OVERLAY_SLOT, id: PACKAGE_ID, order: 0 }, WatermarkOverlay),
  )
  ctx.slots.inject(SETTINGS_SLOT, () =>
    ctx.slots.register({ name: SETTINGS_SLOT, id: PACKAGE_ID, order: SETTINGS_ROW_ORDER, locale: LOCALE_NS }, WatermarkSettingsRow),
  )
}
