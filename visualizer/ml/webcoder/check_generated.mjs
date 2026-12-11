#!/usr/bin/env node
// Static checks for generated visualizers: syntax, a default export, imports that resolve to real
// library exports, props the shared components accept, dependencies, and use of the expected components.
// Usage: node ml/webcoder/check_generated.mjs <eval dir> [--prompts ml/webcoder/eval_prompts.jsonl]
// Writes <eval dir>/static.json and prints its summary.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import traverseModule from '@babel/traverse'
import { REPO, SRC, VIRTUAL_PROBLEM_DIR, parseModule, resolveImport, exportedNames, implementationOf, analyzeModule } from './lib/api.mjs'

const traverse = traverseModule.default ?? traverseModule
const HERE = path.dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8'))
const DEPENDENCIES = new Set([...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})])
const LIBRARY = [path.join(SRC, 'components') + path.sep, path.join(SRC, 'hooks') + path.sep]
const ALWAYS_OK_PROPS = new Set(['key', 'ref', 'children'])

const analysisCache = new Map()
const exportCache = new Map()
const analyze = file => {
  if (!file || !/\.(jsx?|mjs)$/.test(file)) return null
  if (!analysisCache.has(file)) analysisCache.set(file, analyzeModule(file))
  return analysisCache.get(file)
}
const packageName = spec => (spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0])

export function checkCase(caseDir, expected = [], keywords = []) {
  const file = path.join(caseDir, 'index.jsx')
  const result = {
    parse_ok: false, default_export: false, static_ok: false, imports: [], unresolved: [], missing_exports: [],
    bad_dependencies: [], shared_components: [], props_checked: 0, unknown_props: [], expected_used: false,
    keyword_coverage: 0, code_lines: 0,
  }
  const code = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : ''
  result.code_lines = code.split('\n').filter(line => line.trim()).length
  if (keywords.length) result.keyword_coverage = keywords.filter(k => code.toLowerCase().includes(k.toLowerCase())).length / keywords.length
  if (!code.trim()) { result.error = 'empty output'; return result }
  let ast
  try { ast = parseModule(code, { recover: false }) } catch (error) { result.error = `syntax: ${error.message}`; return result }
  result.parse_ok = true

  const asIf = path.join(VIRTUAL_PROBLEM_DIR, 'index.jsx')
  const bindings = new Map()
  for (const node of ast.program.body) {
    if (node.type === 'ExportDefaultDeclaration') result.default_export = true
    if (node.type === 'ExportNamedDeclaration' && node.specifiers?.some(s => (s.exported.name ?? s.exported.value) === 'default')) result.default_export = true
    // `export ... from 'x'` loads x too, so its source must resolve like an import's.
    const reexport = (node.type === 'ExportNamedDeclaration' || node.type === 'ExportAllDeclaration') && node.source
    if (node.type !== 'ImportDeclaration' && !reexport) continue
    const spec = node.source.value
    if (reexport) {
      result.imports.push(spec)
      const isPackage = !spec.startsWith('.') && !spec.startsWith('/')
      if (isPackage ? !DEPENDENCIES.has(packageName(spec)) : !(spec.startsWith('./') ? resolveImport(file, spec) : resolveImport(asIf, spec))) {
        (isPackage ? result.bad_dependencies : result.unresolved).push(spec)
      }
      continue
    }
    result.imports.push(spec)
    if (!spec.startsWith('.') && !spec.startsWith('/')) {
      if (!DEPENDENCIES.has(packageName(spec))) result.bad_dependencies.push(spec)
      continue
    }
    // ./x imports are sibling files the model wrote; ../ imports are read as if from src/problems/<Name>/.
    const resolved = spec.startsWith('./') ? resolveImport(file, spec) : resolveImport(asIf, spec)
    if (!resolved) { result.unresolved.push(spec); continue }
    if (!LIBRARY.some(root => resolved.startsWith(root)) || !/\.(jsx?|mjs)$/.test(resolved)) continue
    const names = exportedNames(resolved, exportCache)
    for (const s of node.specifiers) {
      const imported = s.type === 'ImportDefaultSpecifier' ? 'default' : s.type === 'ImportNamespaceSpecifier' ? '*' : (s.imported.name ?? s.imported.value)
      if (imported !== '*' && !names.has(imported)) { result.missing_exports.push(`${imported} from ${spec}`); continue }
      bindings.set(s.local.name, { file: resolved, imported })
      result.shared_components.push(imported === 'default' ? path.basename(resolved).replace(/\.(jsx?|mjs)$/, '') : imported)
    }
  }

  traverse(ast, {
    JSXOpeningElement(p) {
      const name = p.node.name.type === 'JSXIdentifier' ? p.node.name.name : null
      const binding = name && bindings.get(name)
      if (!binding || binding.imported === '*') return
      const entry = implementationOf(binding.file, binding.imported, analyze)?.entry
      if (!entry || entry.hasRest || !entry.props?.length) return
      for (const attribute of p.node.attributes) {
        if (attribute.type !== 'JSXAttribute') continue
        const prop = attribute.name.name?.name ?? attribute.name.name
        result.props_checked += 1
        if (!entry.props.includes(prop) && !ALWAYS_OK_PROPS.has(prop)) result.unknown_props.push(`${name}.${prop}`)
      }
    },
  })
  result.shared_components = [...new Set(result.shared_components)]
  result.expected_used = expected.some(name => result.shared_components.includes(name))
  result.static_ok = result.parse_ok && result.default_export && !result.unresolved.length && !result.missing_exports.length && !result.bad_dependencies.length
  return result
}

export function summarize(cases) {
  const list = Object.values(cases)
  const n = list.length || 1
  const share = key => Math.round((list.filter(c => c[key]).length / n) * 1000) / 10
  const checked = list.reduce((s, c) => s + c.props_checked, 0)
  const unknown = list.reduce((s, c) => s + c.unknown_props.length, 0)
  return {
    cases: list.length, parse_ok_pct: share('parse_ok'), default_export_pct: share('default_export'), static_ok_pct: share('static_ok'),
    uses_shared_pct: Math.round((list.filter(c => c.shared_components.length).length / n) * 1000) / 10,
    expected_component_pct: share('expected_used'),
    unresolved_imports: list.reduce((s, c) => s + c.unresolved.length, 0),
    missing_exports: list.reduce((s, c) => s + c.missing_exports.length, 0),
    bad_dependencies: list.reduce((s, c) => s + c.bad_dependencies.length, 0),
    props_checked: checked, unknown_prop_pct: checked ? Math.round((unknown / checked) * 1000) / 10 : null,
    keyword_coverage_pct: Math.round((list.reduce((s, c) => s + c.keyword_coverage, 0) / n) * 1000) / 10,
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2)
  const dir = path.resolve(argv[0] ?? '')
  const promptsFile = argv.includes('--prompts') ? argv[argv.indexOf('--prompts') + 1] : path.join(HERE, 'eval_prompts.jsonl')
  const prompts = new Map(fs.readFileSync(promptsFile, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line)).map(p => [p.name, p]))
  const cases = {}
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    const prompt = prompts.get(entry.name) ?? {}
    cases[entry.name] = checkCase(path.join(dir, entry.name), prompt.expected ?? [], prompt.keywords ?? [])
  }
  const report = { summary: summarize(cases), cases }
  fs.writeFileSync(path.join(dir, 'static.json'), JSON.stringify(report, null, 1))
  console.log(JSON.stringify(report.summary, null, 1))
}
