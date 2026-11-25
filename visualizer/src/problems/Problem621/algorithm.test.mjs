import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: exhaustive search over schedules. Each slot either runs an available
// task or idles; a task that ran at slot t is available again at slot t + n + 1.
// Exponential, so it is used only on small cases.
function canFinish(remaining, cooldown, n, budget, memo) {
  if (remaining.every(c => c === 0)) return true
  if (budget === 0) return false
  const key = `${remaining}|${cooldown}|${budget}`
  if (memo.has(key)) return memo.get(key)
  const next = cooldown.map(c => Math.max(0, c - 1))
  let ok = false
  for (let i = 0; i < remaining.length && !ok; i++) {
    if (remaining[i] > 0 && cooldown[i] === 0) {
      const r = [...remaining]
      r[i] -= 1
      const c = [...next]
      c[i] = n
      ok = canFinish(r, c, n, budget - 1, memo)
    }
  }
  if (!ok) ok = canFinish(remaining, next, n, budget - 1, memo)
  memo.set(key, ok)
  return ok
}

function oracle({ tasks, n }) {
  const letters = [...new Set(tasks)].sort()
  const counts = letters.map(l => tasks.filter(t => t === l).length)
  const zeros = letters.map(() => 0)
  for (let T = tasks.length; ; T++) {
    if (canFinish(counts, zeros, n, T, new Map())) return T
  }
}

// Deterministic small cases: a few letters, short lists, cooldown 0 to 3.
function smallCases(count, seedStart) {
  let seed = seedStart
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const out = []
  for (let c = 0; c < count; c++) {
    const length = 1 + Math.floor(next() * 7)
    const tasks = Array.from({ length }, () => 'ABC'[Math.floor(next() * 3)])
    out.push({ tasks, n: Math.floor(next() * 4) })
  }
  return out
}

const fixed = [
  { tasks: 'AAAAABBBBCCDD'.split(''), n: 3 },
  { tasks: 'AAAABBBCC'.split(''), n: 0 },
  { tasks: ['Q', 'Q', 'Q', 'Q', 'Q'], n: 2 },
  { tasks: 'AABBCCDDEEFF'.split(''), n: 2 },
  { tasks: ['A'], n: 5 },
  { tasks: 'AAABBB'.split(''), n: 2 },
]

test('formula matches exhaustive search on small inputs', () => {
  for (const input of [...fixed.filter(c => c.tasks.length <= 7), ...smallCases(120, 4242)]) {
    const parsed = parseInput(JSON.stringify(input))
    assert.equal(buildTrace(parsed).result, oracle(parsed), JSON.stringify(input))
  }
})

test('formula matches the exhaustive oracle at the largest small size used', () => {
  const input = { tasks: 'AAAABBBCCD'.split(''), n: 2 }
  assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input))
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of fixed) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(fixed[0]))).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects invalid input', () => {
  assert.throws(() => parseInput('{"tasks":["a"],"n":1}'), /uppercase letter/)
  assert.throws(() => parseInput('{"tasks":["A"],"n":-1}'), /0 to 100/)
  assert.throws(() => parseInput('{"tasks":[],"n":1}'), /1 to 10000/)
})

test('Python solution agrees with the formula and the oracle', () => {
  const cases = [...fixed, ...smallCases(40, 99)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([least_interval(c['tasks'], c['n']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.equal(results[i], buildTrace(parseInput(JSON.stringify(c))).result, JSON.stringify(c)))
})
