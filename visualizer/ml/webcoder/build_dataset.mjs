#!/usr/bin/env node
// Builds the WebCoder-100M training data from the shared visualizer library only.
// Reads src/components/shared and the src/components / src/hooks files it imports. Nothing under
// src/problems is read: files that import problem code or carry per-problem data are excluded.
// Writes ml/webcoder/data/{corpus.jsonl, sft_train.jsonl, sft_val.jsonl, api.json, manifest.json}.
// Usage: node ml/webcoder/build_dataset.mjs [--no-notes] [--exclude A,B] [--val-fraction 0.08] [--seed 1234] [--out DIR]
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { REPO, SRC, analyzeModule, resolveImport, importPathFromProblem, implementationOf } from './lib/api.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const argv = process.argv.slice(2)
const option = (name, fallback) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : fallback }
const OUT = path.resolve(option('--out', path.join(HERE, 'data')))
const USE_NOTES = !argv.includes('--no-notes')
const VAL_FRACTION = Number(option('--val-fraction', '0.08'))
const SEED = Number(option('--seed', '1234'))

const rel = file => path.relative(REPO, file).split(path.sep).join('/')
const SHARED = path.join(SRC, 'components', 'shared')
const ALLOWED = [path.join(SRC, 'components') + path.sep, path.join(SRC, 'hooks') + path.sep]
const TEXT = /\.(jsx?|mjs|css|md)$/
const CODE = /\.(jsx?|mjs)$/
const isTest = file => /\.test\.m?jsx?$/.test(file)

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name.startsWith('.')) continue // macOS ._ metadata copies and dotfiles
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (TEXT.test(entry.name)) out.push(full)
  }
  return out
}

// 1. The shared library plus every src/components or src/hooks file it imports, transitively.
const IMPORT_RE = /(?:import|export)\s[^'"`]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g
const seen = new Set()
const outside = new Map()
const queue = walk(SHARED)
while (queue.length) {
  const file = queue.shift()
  if (seen.has(file)) continue
  seen.add(file)
  if (!CODE.test(file)) continue
  for (const match of fs.readFileSync(file, 'utf8').matchAll(IMPORT_RE)) {
    const spec = match[1] || match[2] || match[3]
    if (!spec.startsWith('.')) continue
    const target = resolveImport(file, spec)
    if (!target || seen.has(target) || outside.has(rel(target))) continue
    if (target.startsWith(path.join(SRC, 'problems') + path.sep)) outside.set(rel(target), 'src/problems is never read')
    else if (!ALLOWED.some(root => target.startsWith(root))) outside.set(rel(target), 'app code outside src/components and src/hooks')
    else if (!TEXT.test(target)) outside.set(rel(target), 'not a source file')
    else queue.push(target)
  }
}

// 2. Keep problem content out: problem imports, per-problem tables and single-problem stories.
// --exclude A,B drops more modules by base name (for example views that only one problem uses).
const SINGLE_PROBLEM = /^(Pascal|pascal|NextPointers|nextPointer|reconstructTree|Reconstruction|SortedTree)/
const EXTRA_EXCLUDES = new Set(String(option('--exclude', '')).split(',').map(s => s.trim()).filter(Boolean))
function exclusion(file, text) {
  if (EXTRA_EXCLUDES.has(path.basename(file).replace(/\.[^.]+$/, ''))) return 'excluded with --exclude'
  if (/(\.\.\/)+problems\//.test(text)) return 'imports code from src/problems'
  const numericKeys = (text.match(/^\s*['"]?\d{1,4}['"]?\s*:\s*[[{'"`]/gm) || []).length
  if (numericKeys >= 5) return `catalogue data keyed by problem number (${numericKeys} keys)`
  if ((text.match(/\bProblem\d{1,4}\b/g) || []).length >= 3) return 'refers to specific catalogue problems'
  if (SINGLE_PROBLEM.test(path.basename(file))) return 'story built for specific catalogue problems'
  return null
}
// Docs keep only paragraphs that describe the components rather than particular problems.
const filterDoc = text => text.split(/\n\s*\n/)
  .filter(p => !/\bProblems?\s+\d|leetcode\.com|Official statements|https?:\/\/|\bexamples?:\s*\d/i.test(p))
  .join('\n\n').trim()

const included = []
const excluded = []
for (const file of [...seen].sort()) {
  const text = fs.readFileSync(file, 'utf8')
  const reason = file.endsWith('.md') ? (filterDoc(text) ? null : 'no component paragraphs') : exclusion(file, text)
  if (reason) excluded.push({ path: rel(file), reason })
  else included.push(file)
}

// 3. Raw corpus for causal language modelling: every kept file with a path header.
const kindOf = file => (file.endsWith('.md') ? 'doc' : file.endsWith('.css') ? 'css' : isTest(file) ? 'test' : 'code')
const header = file => (file.endsWith('.css') ? `/* File: ${rel(file)} */\n` : file.endsWith('.md') ? `<!-- File: ${rel(file)} -->\n` : `// File: ${rel(file)}\n`)
const body = file => { const text = fs.readFileSync(file, 'utf8'); return file.endsWith('.md') ? `${filterDoc(text)}\n` : text }
const corpus = included.map(file => ({ path: rel(file), kind: kindOf(file), text: header(file) + body(file) }))

// 4. API analysis.
const analysisCache = new Map()
const analyze = file => {
  if (!file || !CODE.test(file) || !fs.existsSync(file)) return null
  if (!analysisCache.has(file)) analysisCache.set(file, analyzeModule(file))
  return analysisCache.get(file)
}
const codeFiles = included.filter(file => CODE.test(file) && !isTest(file))

// shared/X.jsx that only re-exports component_v2/…/X.jsx: problems import the shared path.
const shimFor = new Map()
for (const file of codeFiles.filter(f => f.startsWith(SHARED))) {
  const mod = analyze(file)
  if (!mod.exports.some(e => e.name === 'default' && e.kind === 'reexport')) continue
  const impl = implementationOf(file, 'default', analyze)
  if (impl && impl.file !== file && !shimFor.has(impl.file)) shimFor.set(impl.file, file)
}
const publicPathOf = file => importPathFromProblem(shimFor.get(file) ?? file)

const sentences = (text, max = 260) => {
  if (!text) return ''
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const stop = cut.lastIndexOf('. ')
  return stop > 60 ? cut.slice(0, stop + 1) : `${cut.trimEnd()}…`
}
// Purposes come from the barrel's comments, then the file's opening comment.
const purposeOf = new Map()
const barrel = analyze(path.join(SHARED, 'index.js'))
for (const entry of barrel?.exports ?? []) {
  if (!entry.reexport?.resolved || !entry.comment || /Usage:/.test(entry.comment)) continue
  const impl = implementationOf(entry.reexport.resolved, entry.reexport.imported, analyze)
  for (const f of [entry.reexport.resolved, impl?.file]) if (f && !purposeOf.has(f)) purposeOf.set(f, sentences(entry.comment))
}
const SHIM_NOTE = /compatibility entry/i
const topPurpose = file => { const top = analyze(file)?.topComment; return top && !SHIM_NOTE.test(top) ? sentences(top) : '' }
const modulePurpose = file => purposeOf.get(file) || purposeOf.get(shimFor.get(file)) || topPurpose(file) || topPurpose(shimFor.get(file)) || ''

const roleOf = entry => {
  if ((entry.kind === 'function' || entry.kind === 'class') && /^[A-Z]/.test(entry.displayName)) return 'component'
  if (entry.kind === 'function' && /^use[A-Z]/.test(entry.displayName)) return 'hook'
  if (entry.kind === 'function') return 'function'
  return 'value'
}

const api = { modules: {}, shims: {} }
for (const [impl, shim] of shimFor) api.shims[rel(shim)] = rel(impl)
for (const file of codeFiles) {
  const mod = analyze(file)
  if (mod.exports.length === 0 || mod.exports.every(e => e.kind === 'reexport')) continue
  api.modules[rel(file)] = {
    publicPath: publicPathOf(file),
    viaShim: shimFor.has(file) ? rel(shimFor.get(file)) : null,
    purpose: modulePurpose(file),
    definitionFields: mod.definitionFields,
    exports: mod.exports.filter(e => e.kind !== 'reexport').map(e => ({
      name: e.name, displayName: e.displayName, role: roleOf(e), props: e.props, defaults: e.defaults,
      hasRest: e.hasRest, params: e.params, purpose: sentences(e.comment) || modulePurpose(file),
    })),
  }
}

// Real JSX usages inside the library, keyed by the implementing module and export.
const dedent = text => {
  const lines = text.split('\n')
  const indents = lines.slice(1).filter(l => l.trim()).map(l => l.match(/^\s*/)[0].length)
  const cut = indents.length ? Math.min(...indents) : 0
  return [lines[0], ...lines.slice(1).map(l => l.slice(Math.min(cut, l.match(/^\s*/)[0].length)))].join('\n')
}
const usages = new Map()
for (const file of included.filter(f => CODE.test(f))) {
  for (const usage of analyze(file).jsxUsages) {
    if (!usage.resolved || !included.includes(usage.resolved)) continue
    const impl = implementationOf(usage.resolved, usage.imported, analyze)
    if (!impl) continue
    const key = `${rel(impl.file)}|${impl.entry.name}`
    if (!usages.has(key)) usages.set(key, [])
    usages.get(key).push({ from: rel(file), ...usage, text: dedent(usage.text) })
  }
}

// 5. Instruction pairs.
function mulberry32(seed) {
  let a = seed
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const rand = mulberry32(SEED)
const pick = list => list[Math.floor(rand() * list.length)]
const importLine = (local, imported, from) => (imported === 'default' ? `import ${local} from '${from}'`
  : imported === local ? `import { ${local} } from '${from}'` : `import { ${imported} as ${local} } from '${from}'`)

const sft = []
const push = (kind, group, prompt, response) => sft.push({ kind, group, prompt, response })

for (const [modRel, mod] of Object.entries(api.modules)) {
  const file = path.join(REPO, modRel)
  for (const e of mod.exports) {
    if (e.role === 'value' || e.displayName.startsWith('_')) continue
    const lines = [`${e.displayName}${e.purpose ? ` — ${e.purpose}` : ''}`, importLine(e.displayName, e.name, mod.publicPath)]
    if (e.role === 'component') {
      const props = e.props.map(p => (e.defaults[p] ? `${p} = ${e.defaults[p]}` : p))
      if (e.hasRest) props.push('...rest')
      lines.push(`Props: ${props.length ? props.join(', ') : 'none'}`)
      if (e.props.includes('definition') && mod.definitionFields.length) lines.push(`Reads definition fields: ${mod.definitionFields.join(', ')}`)
      const found = (usages.get(`${modRel}|${e.name}`) ?? []).filter(u => u.props.length && u.text.length <= 900).sort((a, b) => a.text.length - b.text.length)[0]
      const shown = e.props.filter(p => p !== 'children').slice(0, 6)
      lines.push('Example:', found ? found.text : `<${e.displayName}${shown.map(p => ` ${p}={${p}}`).join('')} />`)
    } else {
      lines.push(`Signature: ${e.displayName}(${e.params.join(', ')})`)
    }
    const response = lines.join('\n')
    const noun = e.role === 'component' ? 'component' : e.role === 'hook' ? 'hook' : 'helper'
    push('api_card', modRel, pick([
      `How do I use ${e.displayName} from the shared visualizer components?`,
      `Show the import line and ${e.role === 'component' ? 'props' : 'signature'} of the shared ${noun} ${e.displayName}.`,
    ]), response)
    if (e.purpose) push('api_card', modRel, `Which shared ${noun} should I use for this: ${e.purpose}`, response)
  }
}

for (const file of included) {
  if (isTest(file) || file.endsWith('.md')) continue
  const purpose = CODE.test(file) ? modulePurpose(file) : ''
  push('implement_file', rel(file), `Write ${rel(file)}${purpose ? ` — ${purpose}` : ''}.`, header(file) + body(file))
}

for (const [key, list] of usages) {
  const [modRel, exportName] = key.split('|')
  const mod = api.modules[modRel]
  const e = mod?.exports.find(x => x.name === exportName)
  if (!e || e.role !== 'component') continue
  const distinct = new Map()
  for (const usage of list) {
    const signature = [...usage.props].sort().join(',')
    if (!distinct.has(signature) && usage.text.length <= 1500) distinct.set(signature, usage)
  }
  for (const usage of [...distinct.values()].slice(0, 3)) {
    const props = usage.props.filter(p => p !== '...spread')
    push('jsx_usage', modRel,
      `Render ${e.displayName} (import it from '${mod.publicPath}')${props.length ? ` with ${props.join(', ')}` : ''}.`,
      `${importLine(usage.local, usage.imported, mod.publicPath)}\n\n${usage.text}`)
  }
}

for (const file of included.filter(f => f.endsWith('.md'))) {
  for (const paragraph of filterDoc(fs.readFileSync(file, 'utf8')).split(/\n\s*\n/)) {
    const name = paragraph.match(/`([A-Za-z][\w.]*)`/)?.[1]
    if (name && paragraph.length > 80) push('doc', 'doc', `How is ${name.replace(/\.jsx?$/, '')} meant to be used in a visualizer?`, paragraph.trim())
  }
}

const notes = USE_NOTES ? JSON.parse(fs.readFileSync(path.join(HERE, 'api_notes.json'), 'utf8')) : []
for (const note of notes) {
  const response = note.responseFile ? `${note.header ? `${note.header}\n` : ''}${fs.readFileSync(path.join(HERE, note.responseFile), 'utf8')}` : note.response
  for (const prompt of note.prompts) push('note', 'notes', prompt, response.trimEnd())
}

// 6. Split by module so a module's cards and file never straddle train and validation.
const inVal = group => {
  if (group === 'notes' || group === 'doc') return false
  const h = crypto.createHash('sha1').update(`${SEED}:${group}`).digest()
  return h.readUInt32BE(0) / 0xffffffff < VAL_FRACTION
}
const train = []
const val = []
sft.forEach((example, index) => (inVal(example.group) ? val : train).push({ id: `${example.kind}-${index}`, ...example }))

fs.mkdirSync(OUT, { recursive: true })
const writeJsonl = (name, rows) => fs.writeFileSync(path.join(OUT, name), rows.map(r => JSON.stringify(r)).join('\n') + '\n')
writeJsonl('corpus.jsonl', corpus)
writeJsonl('sft_train.jsonl', train)
writeJsonl('sft_val.jsonl', val)
fs.writeFileSync(path.join(OUT, 'api.json'), JSON.stringify(api, null, 1))

let gitHead = null
let gitDirty = null
try {
  gitHead = execSync('git rev-parse HEAD', { cwd: REPO, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  gitDirty = execSync('git status --porcelain -- src/components src/hooks', { cwd: REPO, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().length > 0
} catch { /* not a git checkout */ }
const count = (rows, key) => rows.reduce((acc, r) => ({ ...acc, [r[key]]: (acc[r[key]] ?? 0) + 1 }), {})
const manifest = {
  source: 'src/components/shared plus the src/components and src/hooks files it imports',
  git_head: gitHead, git_dirty_components: gitDirty, seed: SEED, val_fraction: VAL_FRACTION, notes: USE_NOTES,
  counts: {
    files_reached: seen.size, included: included.length, excluded: excluded.length, outside: outside.size,
    corpus_by_kind: count(corpus, 'kind'), corpus_bytes: corpus.reduce((n, d) => n + Buffer.byteLength(d.text), 0),
    api_modules: Object.keys(api.modules).length, sft_train: train.length, sft_val: val.length,
    sft_train_by_kind: count(train, 'kind'), sft_val_by_kind: count(val, 'kind'),
  },
  included: included.map(file => ({ path: rel(file), bytes: fs.statSync(file).size, sha256: crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 16) })),
  excluded,
  outside: [...outside].map(([p, reason]) => ({ path: p, reason })).sort((a, b) => a.path.localeCompare(b.path)),
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1))
console.log(JSON.stringify(manifest.counts, null, 1))
console.log('excluded:')
for (const e of excluded) console.log(`  ${e.path}: ${e.reason}`)
