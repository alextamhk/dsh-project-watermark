/**
 * project-watermark — host 半。
 *
 * 這個插件真正的功能都在瀏覽器（client.js）：在對話區背景畫 project 名大字，
 * 切換 project 時閃一下。host 半只做兩件小事：
 *   1. 讓 package 成為 profile 的一個 loader entry（client bundle 才會被掃到）。
 *   2. 開發期的 debug 通道：POST /__wm/log 把瀏覽器端的觀察寫成檔案。
 *
 * debug 通道只在 WM_DEBUG=1 時開啟，正式使用不掛任何路由。
 */
import { appendFileSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

export const name = 'project-watermark'
export const inject = ['webServer']

const debugLog =
  process.env.WM_DEBUG_LOG || join(homedir(), '.dsh', 'project-watermark-debug.log')

/** 把一段文字追加到 debug log（單一檔案，方便 tail）。 */
function appendDebug(text) {
  try {
    mkdirSync(dirname(debugLog), { recursive: true })
    appendFileSync(debugLog, text + '\n', 'utf8')
  } catch {
    /* debug 失敗不影響 GUI */
  }
}

export function apply(ctx) {
  if (process.env.WM_DEBUG !== '1') return

  ctx.inject(['webServer'], (webCtx) => {
    const route = {
      kind: 'prefix',
      path: '/__wm',
      handler: async (req, res) => {
        res.setHeader('access-control-allow-origin', '*')
        res.setHeader('access-control-allow-methods', 'POST, GET, OPTIONS')
        res.setHeader('access-control-allow-headers', 'content-type')
        if (req.method === 'OPTIONS') {
          res.writeHead(204)
          res.end()
          return
        }
        const url = new URL(req.url ?? '/', 'http://localhost')
        if (req.method === 'GET' && url.pathname === '/__wm/health') {
          res.writeHead(200, { 'content-type': 'application/json' })
          res.end(JSON.stringify({ ok: true, log: debugLog }))
          return
        }
        if (req.method === 'POST' && url.pathname === '/__wm/log') {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          appendDebug(Buffer.concat(chunks).toString('utf8'))
          res.writeHead(204)
          res.end()
          return
        }
        res.writeHead(404)
        res.end()
      },
    }
    webCtx.effect(() => webCtx.webServer.register(route), 'project-watermark: /__wm debug')
  })
}
