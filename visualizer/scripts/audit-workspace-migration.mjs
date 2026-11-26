// Lists problem folders whose index.jsx does not reach the shared AlgorithmWorkspace shell
// through its relative import graph. Usage: node scripts/audit-workspace-migration.mjs [--write]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const problemsDir = path.join(root, 'src/problems')
const SHELL = /components\/shared\/(AlgorithmWorkspace|AlgorithmStoryWorkspace)\.jsx$/

function resolveImport(from, spec) {
  if (!spec.startsWith('.')) return null
  const base = path.resolve(path.dirname(from), spec)
  for (const candidate of [base, `${base}.jsx`, `${base}.js`, path.join(base, 'index.jsx'), path.join(base, 'index.js')]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate
  }
  return null
}

function reachesShell(file, seen = new Set()) {
  if (seen.has(file)) return false
  seen.add(file)
  if (SHELL.test(file)) return true
  if (!/\.(jsx?|tsx?)$/.test(file)) return false
  const source = fs.readFileSync(file, 'utf8')
  for (const match of source.matchAll(/(?:import[^'"]*?from\s*|import\s*|export\s+[^'"]*?from\s*)['"]([^'"]+)['"]/g)) {
    const next = resolveImport(file, match[1])
    if (next && reachesShell(next, seen)) return true
  }
  return false
}

const notShared = []
let shared = 0
for (const name of fs.readdirSync(problemsDir).sort()) {
  const index = path.join(problemsDir, name, 'index.jsx')
  if (!fs.existsSync(index)) continue
  if (reachesShell(index)) shared++
  else notShared.push(name)
}
console.log(JSON.stringify({ shared, notShared: notShared.length }))
if (process.argv.includes('--write')) {
  fs.writeFileSync(path.join(root, 'docs/workspace-migration/queue.txt'), notShared.join('\n') + '\n')
}
else if (notShared.length) console.log(notShared.slice(0, 40).join('\n'))
