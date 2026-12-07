// LLM eval for component_v3. For each task: the local model (Ollama, gemma4:e2b) writes a short Python program
// that calls viz_view(...); the program runs in CPython; every call is normalized and rendered with the real
// components. A task passes only when the program runs, the component is called, the data is accepted (or
// refused, for edge tasks), and the rendered content shows the expected words.
//
// Usage: node src/components/component_v3/eval/run-llm.mjs [filter-substring]
// Writes results/llm-<timestamp>.json with every prompt, raw reply, extracted code, Python output and verdict.
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { TASKS } from './tasks.js'
import { normalizeView } from '../normalize.js'

const MODEL = process.env.VIEW_EVAL_MODEL || 'gemma4:e2b'
const OLLAMA = process.env.OLLAMA_URL || 'http://127.0.0.1:11434'
const here = path.dirname(fileURLToPath(import.meta.url))
const root = fileURLToPath(new URL('../../../../', import.meta.url))
// Comma-separated substrings of task ids, e.g. "main/IntervalView,edge/HeapView"; empty runs everything.
const filters = (process.argv[2] ?? '').split(',').map(f => f.trim()).filter(Boolean)

// The title may be given positionally or as title=..., so both forms work.
const PRELUDE = `import json as _json
_VIEWS = []
def viz_view(component, *args, **props):
    title = props.pop("title", args[0] if args else None)
    _VIEWS.append({"component": str(component), "title": title, "props": props})
`
const EPILOGUE = `
print("@@VIEWS@@" + _json.dumps(_VIEWS, default=str))
`

// Python literal for a JSON-like value, so the prompt shows Python (None, True, False).
const pyRepr = value => {
  if (value === null || value === undefined) return 'None'
  if (value === true) return 'True'
  if (value === false) return 'False'
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : 'float("inf")'
  if (typeof value === 'string') return JSON.stringify(value)
  if (Array.isArray(value)) return `[${value.map(pyRepr).join(', ')}]`
  return `{${Object.entries(value).map(([k, v]) => `${JSON.stringify(k)}: ${pyRepr(v)}`).join(', ')}}`
}

const systemPrompt = [
  'You write a short Python program that draws visuals for a student.',
  'Draw a visual by calling viz_view(component, title, **props), once per visual. viz_view is already defined: do not define or import it.',
  'Props are plain Python data: lists, dicts, numbers, strings, True, False and None. Use only the component and the props listed, with their names exactly as written.',
  'Reply with one Python code block and no other text.',
].join('\n')

function userPrompt(task) {
  if (task.kind === 'problem') return `Task: ${task.scenario}\n\nUse viz_view with the components named in the task. The available components are listed in the system message of a normal run; choose from GraphTraversalView, StackOperationView and IndexedSequence.`
  const e = task.entry
  const props = Object.entries(e.props).map(([k, t]) => `  ${k}${e.required.includes(k) ? ' (required)' : ''}: ${t}`).join('\n')
  return [
    `Task: ${task.kind === 'edge' ? `Draw ${task.component} with exactly this data, titled "${task.edge.label}": ${pyRepr(task.edge.input)}` : task.scenario}`,
    '',
    `Component: ${e.name}. ${e.summary}`,
    'Props:',
    props,
    `Example call: viz_view("${e.name}", "${e.name}", ${Object.entries(e.example).map(([k, v]) => `${k}=${pyRepr(v)}`).join(', ')})`,
  ].join('\n')
}

function extractCode(reply) {
  const fenced = reply.match(/```(?:python|py)?\s*\n([\s\S]*?)```/i)
  return (fenced ? fenced[1] : reply).trim()
}

async function ask(task) {
  const body = {
    model: MODEL, stream: false, think: false,
    options: { temperature: 0, num_ctx: 8192, num_predict: 1200 },
    messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt(task) }],
  }
  const response = await fetch(`${OLLAMA}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(600000) })
  if (!response.ok) throw new Error(`Ollama returned HTTP ${response.status}`)
  const data = await response.json()
  return data.message?.content ?? ''
}

function runPython(code) {
  const program = PRELUDE + code + EPILOGUE
  const run = spawnSync('python3', ['-I', '-'], { input: program, encoding: 'utf8', timeout: 15000, maxBuffer: 8 * 1024 * 1024 })
  const marker = run.stdout?.match(/@@VIEWS@@(.*)/)
  let views = null
  if (marker) { try { views = JSON.parse(marker[1]) } catch { views = null } }
  return {
    exitCode: run.status, timedOut: run.signal === 'SIGTERM',
    views, stderr: (run.stderr || '').slice(-1500),
    stdout: (run.stdout || '').replace(/@@VIEWS@@.*/, '').slice(-800),
  }
}

const visibleText = html => html.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\s+/g, ' ').trim()

async function main() {
  const server = await createServer({ root, logLevel: 'silent', appType: 'custom', server: { middlewareMode: true, hmr: false } })
  const { default: ViewRenderer } = await server.ssrLoadModule('/src/components/component_v3/ViewRenderer.jsx')
  const origError = console.error
  const silenced = console.error
  console.error = () => {} // React key warnings from the shared components are reported separately, not per call.

  const selected = TASKS.filter(t => filters.length === 0 || filters.some(f => t.id.includes(f)))
  const results = []
  for (const task of selected) {
    const started = Date.now()
    const record = { id: task.id, kind: task.kind, component: task.component, prompt: { system: systemPrompt, user: userPrompt(task) }, terms: task.terms }
    try {
      record.reply = await ask(task)
    } catch (error) {
      record.reply = ''
      record.error = `model call failed: ${error.message}`
    }
    record.code = extractCode(record.reply)
    const py = runPython(record.code)
    record.python = { exitCode: py.exitCode, timedOut: py.timedOut, stderr: py.stderr, stdout: py.stdout }
    const views = py.views ?? []
    record.views = views.map(v => {
      const result = normalizeView(v.component, v.props ?? {})
      let rendered = ''
      if (result.ok || result.errors.length) {
        try { rendered = visibleText(renderToStaticMarkup(createElement(ViewRenderer, { component: v.component, title: v.title, props: v.props ?? {} }))) } catch (e) { rendered = `render failed: ${e.message}` }
      }
      return { component: v.component, title: v.title, ok: result.ok, errors: result.errors, warnings: result.warnings, rendered: rendered.slice(0, 700) }
    })
    const mine = record.views.filter(v => v.component.toLowerCase() === task.component.toLowerCase())
    // Problem tasks draw several views; they use all of them. Term checks ignore letter case.
    const scope = task.kind === 'problem' ? record.views : mine
    const readable = scope.map(v => (v.ok ? `${v.rendered} ${v.warnings.join(' ')}` : v.errors.join(' '))).join(' ').toLowerCase()
    const checks = {
      ranWithoutError: py.exitCode === 0 && !py.timedOut,
      componentCalled: task.kind === 'problem' ? record.views.length > 0 : mine.length > 0,
      dataAccepted: task.kind === 'edge' ? mine.some(v => v.ok === task.edge.ok) : task.kind === 'problem' ? record.views.length > 0 && record.views.every(v => v.ok) : mine.some(v => v.ok),
      termsShown: task.terms.every(t => readable.includes(String(t).toLowerCase())),
    }
    record.checks = checks
    record.pass = Object.values(checks).every(Boolean)
    record.millis = Date.now() - started
    results.push(record)
    console.log(`${record.pass ? 'PASS' : 'FAIL'} ${task.id} ${Object.entries(checks).filter(([, v]) => !v).map(([k]) => k).join(',') || ''} (${record.millis} ms)`)
  }
  console.error = silenced
  await server.close()

  const passed = results.filter(r => r.pass).length
  const out = { model: MODEL, generatedAt: new Date().toISOString(), summary: { total: results.length, passed }, results }
  fs.mkdirSync(path.join(here, '..', 'results'), { recursive: true })
  const file = path.join(here, '..', 'results', `llm-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.writeFileSync(file, JSON.stringify(out, null, 2))
  console.log(`\n${passed}/${results.length} passed. Full record: ${file}`)
}

main().catch(error => { process.stderr.write(`${error.stack || error}\n`); process.exit(1) })
