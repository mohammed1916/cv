import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: scan right to left, counting pending parent markers that cancel directories.
function oracle(path) {
  const parts = path.split('/')
  const kept = []
  let skipped = 0
  for (let i = parts.length - 1; i >= 0; i--) {
    const part = parts[i]
    if (part === '' || part === '.') continue
    if (part === '..') { skipped++; continue }
    if (skipped > 0) { skipped--; continue }
    kept.push(part)
  }
  return '/' + kept.reverse().join('/')
}

const SAMPLES = [
  '/', '/home', '/home/', '/../', '/home//foo/', '/a/./b/../../c/', '/a/../../b/../c//.//',
  '/a//b////c/d//././/..', '/...', '/a/.../b/.hidden/../c', '/a/b/c/../../../../d', '/.hidden', '/x/..y/z',
]

test('sample paths match the right-to-left oracle', () => {
  for (const path of SAMPLES) assert.equal(buildTrace(parseInput(path)).result, oracle(path), path)
})

test('deterministic random paths match the oracle', () => {
  let seed = 7
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  const pieces = ['a', 'bc', '.', '..', '', '..x', 'd_1']
  for (let trial = 0; trial < 300; trial++) {
    const count = next() % 12
    const path = '/' + Array.from({ length: count }, () => pieces[next() % pieces.length]).join('/')
    assert.equal(buildTrace(path).result, oracle(path), path)
  }
})

test('rejects relative paths and characters outside the assumed alphabet', () => {
  assert.throws(() => parseInput('a/b'), /start with "\/"/)
  assert.throws(() => parseInput('/a b'), /Use only/)
  assert.throws(() => parseInput('/' + 'a'.repeat(3000)), /at most 3000/)
})

test('frames use known phases and valid lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const path of ['/', '/a/../..', '/a//b/./c/..']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(path)))
    assert.equal(run.frames.at(-1).result, run.result)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput('/a/../b/./c')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps({p: simplify_path(p) for p in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(SAMPLES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  for (const path of SAMPLES) assert.equal(results[path], oracle(path), path)
})
