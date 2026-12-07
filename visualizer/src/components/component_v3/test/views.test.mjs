// Renders every component_v3 catalogue example and every edge case with the real React components (through
// Vite's SSR loader, so the JSX and the adopted views are the ones the website ships), and checks what the
// visual shows as text. Writes a report to results/views-report.json.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { VIEW_CATALOG } from '../catalog.js'
import { normalizeView } from '../normalize.js'
import { EDGE_CASES } from '../cases.js'

const root = fileURLToPath(new URL('../../../../', import.meta.url))
const here = path.dirname(fileURLToPath(import.meta.url))
const reportFile = path.join(here, '..', 'results', 'views-report.json')

const server = await createServer({ root, logLevel: 'silent', appType: 'custom', server: { middlewareMode: true, hmr: false } })
const { default: ViewRenderer } = await server.ssrLoadModule('/src/components/component_v3/ViewRenderer.jsx')
test.after(() => server.close())

const visibleText = html => html
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\s+/g, ' ')
  .trim()

function render(component, props, title) {
  return visibleText(renderToStaticMarkup(createElement(ViewRenderer, { component, title, props })))
}

const report = { generatedAt: new Date().toISOString(), examples: [], edgeCases: [] }

test('every catalogue example normalizes and draws its component', () => {
  for (const entry of VIEW_CATALOG) {
    const result = normalizeView(entry.name, entry.example)
    assert.equal(result.ok, true, `${entry.name} example refused: ${result.errors.join(' | ')}`)
    const shown = render(entry.name, entry.example, entry.name)
    assert.ok(!shown.includes('not drawn'), `${entry.name} example shows an error`)
    assert.ok(shown.length > entry.name.length, `${entry.name} draws no text`)
    report.examples.push({ view: entry.name, drawn: true, warnings: result.warnings, textLength: shown.length })
  }
})

for (const edge of EDGE_CASES) {
  test(`edge case: ${edge.view} — ${edge.label}`, () => {
    const result = normalizeView(edge.view, edge.input)
    const outcome = { view: edge.view, label: edge.label, expectedOk: edge.ok, ok: result.ok, errors: result.errors, warnings: result.warnings }
    assert.equal(result.ok, edge.ok, `${edge.view} (${edge.label}) ${result.ok ? 'drew' : 'was refused'} unexpectedly: ${result.errors.join(' | ')}`)

    let shown = ''
    if (result.ok) {
      shown = render(edge.view, edge.input, `${edge.view}: ${edge.label}`)
      assert.ok(!shown.includes('not drawn'), `${edge.view} (${edge.label}) rendered an error`)
    }
    // What the reader can see: the error text for a refused view, otherwise the rendered text and notes.
    const readable = result.ok ? `${shown} ${result.warnings.join(' ')}` : result.errors.join(' ')
    outcome.readable = readable.slice(0, 600)
    for (const word of edge.contains) {
      assert.ok(readable.includes(word), `${edge.view} (${edge.label}): expected "${word}" in what is shown: ${readable.slice(0, 300)}`)
    }
    for (const word of edge.warns ?? []) {
      assert.ok(result.warnings.some(w => w.includes(word)), `${edge.view} (${edge.label}): expected a note containing "${word}"`)
    }
    report.edgeCases.push(outcome)
  })
}

test.after(() => {
  fs.mkdirSync(path.dirname(reportFile), { recursive: true })
  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2))
})
