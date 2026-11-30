#!/usr/bin/env node
/**
 * 把 src/client/index.js 打包成 DSH 的 __ModuleLoader__ bundle（外殼沿用專案慣例）。
 */
import { build } from 'esbuild'
import { writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const outFile = join(here, 'client.js')
const pkg = JSON.parse(readFileSync(join(here, 'package.json'), 'utf8'))

const result = await build({
  entryPoints: [join(here, 'src', 'client', 'index.js')],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  external: ['react'],
  legalComments: 'none',
  write: false,
})

const body = result.outputFiles[0].text.trimEnd()

const header = [
  '/**',
  ' * @hss/project-watermark — browser face（由 build.mjs 產生，不要手改）。',
  ' * 來源：src/client/index.js',
  ' */',
  'window.__ModuleLoader__.load({',
  "  id: '" + pkg.name + "',",
  '  factory: function (require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  "    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });",
].join('\n')

const footer = [
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')

writeFileSync(outFile, header + '\n' + body + '\n' + footer)
console.log('client bundle -> ' + outFile + ' (' + (header.length + body.length + footer.length) + ' bytes)')
