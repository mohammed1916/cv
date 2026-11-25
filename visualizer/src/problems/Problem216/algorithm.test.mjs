import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: test all 512 subsets of {1..9} by bitmask, then sort lexicographically.
function oracle(k, n) {
  const found = []
  for (let mask = 0; mask < 512; mask++) {
    const digits = []
    for (let d = 1; d <= 9; d++) if (mask & (1 << (d - 1))) digits.push(d)
    if (digits.length === k && digits.reduce((sum, d) => sum + d, 0) === n) found.push(digits)
  }
  return found.sort((a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]
    return 0
  })
}

const ALL = []
for (let k = 2; k <= 9; k++) for (let n = 1; n <= 60; n++) ALL.push({ k, n })

test('every official (k, n) pair matches the bitmask oracle', () => {
  for (const { k, n } of ALL) {
    const run = buildTrace(parseInput(JSON.stringify({ k, n })))
    assert.deepEqual(run.result, oracle(k, n), `k=${k} n=${n}`)
  }
})

test('parseInput enforces the official ranges', () => {
  assert.throws(() => parseInput('{"k":1,"n":5}'), /k must/)
  assert.throws(() => parseInput('{"k":10,"n":5}'), /k must/)
  assert.throws(() => parseInput('{"k":3,"n":0}'), /n must/)
  assert.throws(() => parseInput('{"k":3,"n":61}'), /n must/)
  assert.deepEqual(parseInput('{"k":4,"n":24}'), { k: 4, n: 24 })
})

test('frames name known phases and existing pseudocode lines; the last frame holds the results', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { k, n } of [{ k: 3, n: 7 }, { k: 4, n: 24 }, { k: 9, n: 45 }, { k: 2, n: 60 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ k, n }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ k: 3, n: 9 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([combination_sum3(c["k"], c["n"]) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(ALL)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), ALL.map(({ k, n }) => oracle(k, n)))
})
