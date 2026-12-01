#!/usr/bin/env node
// Builds public/pdf/resume.pdf from resume/resume.html with headless Chrome/Chromium.
// No npm dependencies: it only needs a Chrome, Chromium or Edge binary on the machine.
//   npm run resume                         (or: node resume/build.mjs)
//   CHROME_PATH=/path/to/chrome npm run resume

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = resolve(here, 'resume.html')
const output = resolve(here, '../public/pdf/resume.pdf')

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  const candidates = {
    darwin: [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ],
    win32: [
      `${process.env.PROGRAMFILES}\\Google\\Chrome\\Application\\chrome.exe`,
      `${process.env['PROGRAMFILES(X86)']}\\Google\\Chrome\\Application\\chrome.exe`,
      `${process.env['PROGRAMFILES(X86)']}\\Microsoft\\Edge\\Application\\msedge.exe`,
    ],
  }[process.platform] ?? []
  for (const path of candidates) if (path && existsSync(path)) return path
  for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) {
    const found = spawnSync('which', [name], { encoding: 'utf8' })
    if (found.status === 0 && found.stdout.trim()) return found.stdout.trim()
  }
  return null
}

const chrome = findChrome()
if (!chrome) {
  console.error('No Chrome/Chromium found. Set CHROME_PATH to its binary and run again.')
  process.exit(1)
}

mkdirSync(dirname(output), { recursive: true })
const result = spawnSync(chrome, [
  '--headless',
  '--no-sandbox',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--allow-file-access-from-files', // lets the page load the self-hosted fonts in app/assets/fonts
  '--virtual-time-budget=10000', // wait for fonts before printing
  `--print-to-pdf=${output}`,
  pathToFileURL(source).href,
], { stdio: ['ignore', 'inherit', 'pipe'], encoding: 'utf8' })

if (result.status !== 0 || !existsSync(output)) {
  console.error(result.stderr || `Chrome exited with status ${result.status}`)
  process.exit(1)
}
console.log(`Wrote ${output} (${Math.round(statSync(output).size / 1024)} KB)`)
