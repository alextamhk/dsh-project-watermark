/**
 * @hss/project-watermark — browser face（由 build.mjs 產生，不要手改）。
 * 來源：src/client/index.js
 */
window.__ModuleLoader__.load({
  id: 'dsh-project-watermark',
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.js
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var React = __toESM(require("react"), 1);
var h = React.createElement;
var PACKAGE_ID = "project-watermark";
var LOCALE_NS = PACKAGE_ID;
var SETTINGS_SLOT = "settings.general.item";
var OVERLAY_SLOT = "conversation.input.overlay";
var SETTINGS_ROW_ORDER = 60;
var STORAGE_KEY = "hss.project-watermark.settings.v1";
var SETTINGS_EVENT = "hss-project-watermark-settings";
var DEFAULTS = {
  enabled: true,
  colorDark: "#ffffff",
  colorLight: "#000000",
  opacity: 0.05,
  flashOpacity: 0.5,
  fontSizeVw: 6,
  topVh: 20,
  yOffset: 345,
  flashMs: 3e3
};
var zh = {
  "settings.title": "Project \u80CC\u666F\u6D6E\u6C34\u5370",
  "settings.description": "\u5728\u5C0D\u8A71\u5340\u80CC\u666F\u7528\u6697\u8272\u5927\u5B57\u986F\u793A\u76EE\u524D Project\uFF08Workspace\uFF09\u540D\u7A31\uFF1B\u5207\u63DB Project \u6642\u6703\u9583\u4E00\u4E0B\u518D\u6DE1\u56DE\u3002\u6DF1\u8272\uFF0F\u6DFA\u8272\u6A21\u5F0F\u7684\u984F\u8272\u5206\u958B\u8A2D\u5B9A\uFF0C\u6703\u8DDF\u8457 GUI \u4E3B\u984C\u81EA\u52D5\u5207\u63DB\uFF1B\u900F\u660E\u5EA6\u3001\u5B57\u7D1A\u8207\u4F4D\u7F6E\u90FD\u53EF\u8ABF\u6574\u3002",
  "settings.toggle": "\u986F\u793A",
  "settings.colorDark": "\u6DF1\u8272\u6A21\u5F0F",
  "settings.colorLight": "\u6DFA\u8272\u6A21\u5F0F",
  "settings.opacity": "\u5E73\u5E38\u900F\u660E\u5EA6",
  "settings.flashOpacity": "\u9583\u720D\u4EAE\u5EA6",
  "settings.fontSize": "\u5B57\u7D1A",
  "settings.top": "\u9AD8\u5EA6",
  "settings.yOffset": "Y \u4F4D\u79FB",
  "settings.flashMs": "\u9583\u720D\u6642\u9593"
};
var en = {
  "settings.title": "Project background watermark",
  "settings.description": "Shows the current Project (Workspace) name as a large dim watermark behind the conversation, and flashes once when the Project changes. Dark and light mode colours are set separately and follow the GUI theme automatically.",
  "settings.toggle": "Show",
  "settings.colorDark": "Dark mode",
  "settings.colorLight": "Light mode",
  "settings.opacity": "Idle opacity",
  "settings.flashOpacity": "Flash opacity",
  "settings.fontSize": "Size",
  "settings.top": "Height",
  "settings.yOffset": "Y offset",
  "settings.flashMs": "Flash duration"
};
var STYLE_TEXT = [
  ".pwm-row{border-bottom:.5px solid var(--dsw-alias-border-l2);justify-content:space-between;align-items:center;gap:24px;padding:16px 0;display:flex}",
  ".pwm-rowText{min-width:0}",
  ".pwm-rowTitle{font-size:14px;line-height:20px}",
  ".pwm-rowDescription{color:var(--dsw-alias-label-secondary);margin-top:4px;font-size:12px;line-height:18px}",
  ".pwm-rowControl{align-items:center;justify-content:flex-end;gap:12px;flex:0 1 auto;flex-wrap:wrap;min-width:0;display:flex}",
  ".pwm-field{align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap;display:flex}",
  ".pwm-range{width:88px;accent-color:var(--dsw-alias-state-business-primary)}",
  ".pwm-picker{box-sizing:border-box;width:26px;height:26px;padding:2px;border:.5px solid var(--dsw-alias-border-l3);border-radius:8px;background:transparent;cursor:pointer;-webkit-appearance:none;appearance:none}",
  ".pwm-picker::-webkit-color-swatch-wrapper{padding:0}",
  ".pwm-picker::-webkit-color-swatch{border:none;border-radius:5px}",
  ".pwm-toggle{flex:none;width:16px;height:16px;margin:0;accent-color:var(--dsw-alias-state-business-primary);cursor:pointer}",
  ".pwm-toggleLabel{align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer;display:flex}"
].join("");
function clamp(value, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
var HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
function hexOr(value, fallback) {
  return typeof value === "string" && HEX_COLOR.test(value) ? value : fallback;
}
function normalize(raw) {
  const source = raw && typeof raw === "object" ? raw : {};
  const legacy = hexOr(source.color, null);
  const legacyForLight = legacy !== null && legacy.toLowerCase() !== "#ffffff" ? legacy : null;
  return {
    enabled: source.enabled !== false,
    colorDark: hexOr(source.colorDark, legacy ?? DEFAULTS.colorDark),
    colorLight: hexOr(source.colorLight, legacyForLight ?? DEFAULTS.colorLight),
    opacity: clamp(source.opacity ?? DEFAULTS.opacity, 0, 0.5),
    flashOpacity: clamp(source.flashOpacity ?? DEFAULTS.flashOpacity, 0, 0.6),
    fontSizeVw: clamp(source.fontSizeVw ?? DEFAULTS.fontSizeVw, 3, 18),
    topVh: clamp(source.topVh ?? DEFAULTS.topVh, 2, 60),
    yOffset: clamp(source.yOffset ?? DEFAULTS.yOffset, -400, 400),
    flashMs: clamp(source.flashMs ?? DEFAULTS.flashMs, 300, 1e4)
  };
}
var DARK_THEME_ATTRIBUTE = "data-ds-dark-theme";
function isDarkTheme() {
  if (typeof document === "undefined") return false;
  const body = document.body;
  if (body && body.hasAttribute(DARK_THEME_ATTRIBUTE)) return true;
  const root = document.documentElement;
  const scheme = root && root.style ? root.style.colorScheme : "";
  if (scheme === "dark") return true;
  if (scheme === "light") return false;
  return typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)").matches : false;
}
function pickColor(settings) {
  return isDarkTheme() ? settings.colorDark : settings.colorLight;
}
function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return normalize(raw ? JSON.parse(raw) : void 0);
  } catch {
    return normalize(void 0);
  }
}
function writeStored(next) {
  const normalized = normalize(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  } catch {
  }
  window.dispatchEvent(new CustomEvent(SETTINGS_EVENT, { detail: normalized }));
  return normalized;
}
function useLocalSettings() {
  const [settings, setSettings] = React.useState(readStored);
  React.useEffect(() => {
    const onChange = (event) => setSettings(normalize(event.detail));
    window.addEventListener(SETTINGS_EVENT, onChange);
    return () => window.removeEventListener(SETTINGS_EVENT, onChange);
  }, []);
  const update = React.useCallback((patch) => {
    writeStored({ ...readStored(), ...patch });
  }, []);
  return [settings, update];
}
function basename(path) {
  if (typeof path !== "string" || path === "") return "";
  const normalized = path.replace(/[\\/]+$/u, "");
  const cut = Math.max(normalized.lastIndexOf("/"), normalized.lastIndexOf("\\"));
  return cut === -1 ? normalized : normalized.slice(cut + 1);
}
function resolveWorkspaceName(sessionId, sessions, workspaces) {
  if (typeof sessionId !== "string" || sessionId === "") return "";
  const items = workspaces && Array.isArray(workspaces.items) ? workspaces.items : [];
  const owner = items.find((item) => item && Array.isArray(item.sessionIds) && item.sessionIds.indexOf(sessionId) !== -1);
  if (owner && typeof owner.title === "string" && owner.title !== "") return owner.title;
  const row = sessions && sessions.byId ? sessions.byId[sessionId] : void 0;
  return basename(row ? row.cwd : void 0);
}
var layerState = {
  layer: null,
  text: null,
  name: "",
  settings: null,
  flashUntil: 0,
  flashTimer: 0
};
var LAYER_ID = "hss-project-watermark-layer";
var FLASH_TAIL_MS = 120;
function now() {
  return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
}
function clearFlash() {
  layerState.flashUntil = 0;
  if (layerState.flashTimer !== 0) {
    window.clearTimeout(layerState.flashTimer);
    layerState.flashTimer = 0;
  }
}
function removeLayers() {
  clearFlash();
  for (const node of document.querySelectorAll("[data-wm-layer]")) node.remove();
  layerState.layer = null;
  layerState.text = null;
}
function ensureLayer() {
  if (layerState.layer && layerState.layer.isConnected) return layerState;
  removeLayers();
  const layer = document.createElement("div");
  layer.id = LAYER_ID;
  layer.setAttribute("data-wm-layer", "");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = [
    "position:fixed",
    "left:0",
    "top:0",
    "width:0",
    "height:0",
    "overflow:hidden",
    "pointer-events:none",
    "user-select:none",
    "z-index:0",
    "contain:layout paint"
  ].join(";");
  const text = document.createElement("div");
  text.setAttribute("data-wm-text", "");
  text.style.cssText = [
    "position:absolute",
    "left:0",
    "right:0",
    "text-align:center",
    "white-space:nowrap",
    "overflow:hidden",
    "text-overflow:ellipsis",
    "user-select:none",
    "will-change:opacity",
    'font-family:system-ui,"Segoe UI","Microsoft JhengHei",sans-serif',
    "font-weight:700",
    "letter-spacing:0.02em",
    "line-height:1",
    // line-height:1 的行框只有 1em 高，而 Segoe UI 的 g/p/y 下伸部會超出行框約 0.14em；
    // 沒有這段 padding 時 overflow:hidden 會把字的尾巴切平（不是被對話區裁掉）。
    "padding-bottom:0.22em"
  ].join(";");
  layer.appendChild(text);
  document.body.appendChild(layer);
  layerState.layer = layer;
  layerState.text = text;
  return layerState;
}
function conversationRect(anchor) {
  const host = anchor && anchor.closest && anchor.closest("[data-conversation-content]") || document.querySelector("[data-conversation-content]");
  if (host) {
    const box = host.getBoundingClientRect();
    if (box.width > 0 && box.height > 0) return box;
  }
  return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
}
function settle(text, opacity) {
  text.style.transition = "none";
  text.style.opacity = String(opacity);
}
function paint(anchor, name, settings, animate) {
  const layer = ensureLayer();
  if (!settings.enabled || name === "") {
    clearFlash();
    layer.layer.style.display = "none";
    return;
  }
  const box = conversationRect(anchor);
  layer.layer.style.display = "";
  layer.layer.style.left = box.left + "px";
  layer.layer.style.top = box.top + "px";
  layer.layer.style.width = box.width + "px";
  layer.layer.style.height = box.height + "px";
  const text = layer.text;
  if (text.textContent !== name) text.textContent = name;
  text.style.top = Math.round(box.height * settings.topVh / 100 + settings.yOffset) + "px";
  text.style.fontSize = "clamp(40px, " + settings.fontSizeVw + "vw, 200px)";
  text.style.color = pickColor(settings);
  text.style.maxWidth = Math.round(box.width * 0.94) + "px";
  text.style.margin = "0 auto";
  const changed = layerState.name !== name;
  layerState.name = name;
  layerState.settings = settings;
  const flashing = layerState.flashUntil > now();
  if (!animate) {
    if (!flashing) settle(text, settings.opacity);
    return;
  }
  if (!changed) {
    if (!flashing) settle(text, settings.opacity);
    return;
  }
  clearFlash();
  layerState.flashUntil = now() + settings.flashMs;
  settle(text, settings.flashOpacity);
  void text.offsetWidth;
  window.requestAnimationFrame(() => {
    if (layerState.text !== text) return;
    text.style.transition = "opacity " + settings.flashMs + "ms cubic-bezier(0.22, 1, 0.36, 1)";
    text.style.opacity = String(settings.opacity);
  });
  layerState.flashTimer = window.setTimeout(() => {
    layerState.flashTimer = 0;
    layerState.flashUntil = 0;
    if (layerState.text !== text) return;
    const latest = layerState.settings || settings;
    if (!latest.enabled) return;
    settle(text, latest.opacity);
  }, settings.flashMs + FLASH_TAIL_MS);
}
function WatermarkOverlay(props) {
  const [settings] = useLocalSettings();
  const sessions = props.useSessions((state) => state);
  const workspaces = props.useWorkspaces((state) => state);
  const name = resolveWorkspaceName(props.sessionId, sessions, workspaces);
  const anchorRef = React.useRef(null);
  React.useEffect(() => {
    paint(anchorRef.current, name, settings, true);
  }, [name, settings]);
  const latest = React.useRef({ name, settings });
  latest.current = { name, settings };
  React.useEffect(() => {
    let frameHandle = 0;
    const repaint = () => {
      if (frameHandle !== 0) return;
      frameHandle = window.requestAnimationFrame(() => {
        frameHandle = 0;
        paint(anchorRef.current, latest.current.name, latest.current.settings, false);
      });
    };
    window.addEventListener("resize", repaint);
    const target = anchorRef.current && anchorRef.current.closest ? anchorRef.current.closest("[data-conversation-content]") : null;
    const observer = target ? new ResizeObserver(repaint) : null;
    if (observer && target) observer.observe(target);
    const themeObserver = new MutationObserver(repaint);
    themeObserver.observe(document.body, { attributes: true, attributeFilter: [DARK_THEME_ATTRIBUTE] });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-ds-theme-source", "style"] });
    const schemeMedia = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    if (schemeMedia) schemeMedia.addEventListener("change", repaint);
    void repaint();
    return () => {
      if (frameHandle !== 0) window.cancelAnimationFrame(frameHandle);
      window.removeEventListener("resize", repaint);
      if (observer) observer.disconnect();
      themeObserver.disconnect();
      if (schemeMedia) schemeMedia.removeEventListener("change", repaint);
    };
  }, []);
  return h("span", { ref: anchorRef, "data-wm-anchor": "", style: { display: "none" } });
}
function WatermarkSettingsRow(props) {
  const t = props.t;
  const [settings, update] = useLocalSettings();
  const field = (label, control) => h("label", { className: "pwm-field" }, h("span", null, label), control);
  const colorPicker = (key) => h("input", {
    className: "pwm-picker",
    type: "color",
    value: settings[key],
    onChange: (event) => update({ [key]: event.target.value }),
    "aria-label": t("settings." + key)
  });
  const offsetLabel = (value) => (value > 0 ? "+" : "") + Math.round(value) + "px";
  const range = (key, min, max, step, format) => h("input", {
    className: "pwm-range",
    type: "range",
    min,
    max,
    step,
    value: settings[key],
    onChange: (event) => update({ [key]: Number(event.target.value) }),
    "aria-label": t("settings." + key),
    title: format(settings[key])
  });
  return h(
    "div",
    { className: "pwm-row", "data-project-watermark": "" },
    h(
      "div",
      { className: "pwm-rowText" },
      h("div", { className: "pwm-rowTitle" }, t("settings.title")),
      h("div", { className: "pwm-rowDescription" }, t("settings.description"))
    ),
    h(
      "div",
      { className: "pwm-rowControl" },
      field(t("settings.colorDark"), colorPicker("colorDark")),
      field(t("settings.colorLight"), colorPicker("colorLight")),
      field(t("settings.opacity") + " " + Math.round(settings.opacity * 100) + "%", range("opacity", 0, 0.3, 5e-3, (v) => String(Math.round(v * 100)) + "%")),
      field(t("settings.flashOpacity") + " " + Math.round(settings.flashOpacity * 100) + "%", range("flashOpacity", 0.02, 0.5, 5e-3, (v) => String(Math.round(v * 100)) + "%")),
      field(t("settings.fontSize") + " " + Math.round(settings.fontSizeVw) + "vw", range("fontSizeVw", 3, 16, 0.5, (v) => String(v) + "vw")),
      field(t("settings.top") + " " + Math.round(settings.topVh) + "%", range("topVh", 4, 50, 1, (v) => String(v) + "%")),
      field(t("settings.yOffset") + " " + offsetLabel(settings.yOffset), range("yOffset", -400, 400, 5, offsetLabel)),
      field(t("settings.flashMs") + " " + (settings.flashMs / 1e3).toFixed(1) + "s", range("flashMs", 300, 6e3, 100, (v) => String(v / 1e3) + "s")),
      h(
        "label",
        { className: "pwm-toggleLabel" },
        h("input", {
          className: "pwm-toggle",
          type: "checkbox",
          checked: settings.enabled,
          onChange: (event) => update({ enabled: event.target.checked })
        }),
        t("settings.toggle")
      )
    )
  );
}
var inject = ["slots", "locale"];
function apply(ctx) {
  removeLayers();
  ctx.effect(() => () => removeLayers(), PACKAGE_ID + ": layer cleanup");
  ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh, en }), PACKAGE_ID + ": dictionaries");
  ctx.effect(() => {
    const style = document.createElement("style");
    style.dataset.plugin = PACKAGE_ID;
    style.dataset.pluginCss = PACKAGE_ID + "/styles";
    style.textContent = STYLE_TEXT;
    document.head.append(style);
    return () => style.remove();
  }, PACKAGE_ID + ": styles");
  ctx.slots.inject(
    OVERLAY_SLOT,
    () => ctx.slots.register({ name: OVERLAY_SLOT, id: PACKAGE_ID, order: 0 }, WatermarkOverlay)
  );
  ctx.slots.inject(
    SETTINGS_SLOT,
    () => ctx.slots.register({ name: SETTINGS_SLOT, id: PACKAGE_ID, order: SETTINGS_ROW_ORDER, locale: LOCALE_NS }, WatermarkSettingsRow)
  );
}
    return module.exports;
  },
});
