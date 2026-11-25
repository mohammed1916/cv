import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, binomial, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/combinations.js'

// Independent oracle: enumerate every bitmask over 1..n, keep those with k bits, sort lexicographically.
function oracle(n, k) {
  const groups = []
  for (let mask = 0; mask < 1 << n; mask++) {
    const group = []
    for (let bit = 0; bit < n; bit++) if (mask & (1 << bit)) group.push(bit + 1)
    if (group.length === k) groups.push(group)
  }
  return groups.sort((a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]
    return 0
  })
}

test('every valid (n, k) up to n = 7 matches the bitmask oracle', () => {
  for (let n = 1; n <= 7; n++) {
    for (let k = 1; k <= n; k++) {
      const run = buildTrace({ n, k })
      assert.deepEqual(run.result, oracle(n, k), `n=${n} k=${k}`)
    }
  }
})

test('authored presets trace and satisfy the frame contract', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ n: preset.n, k: preset.k }))))
    assert.deepEqual(run.result, oracle(preset.n, preset.k), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.result.length, binomial(preset.n, preset.k))
  }
})

test('frames never hold a group that is not yet complete', () => {
  const run = buildTrace({ n: 5, k: 3 })
  for (const frame of run.frames) {
    frame.res.forEach(group => assert.equal(group.length, 3))
    assert.ok(frame.path.length <= 3)
  }
})

test('rejects out-of-range and oversize input', () => {
  assert.throws(() => parseInput('{"n":0,"k":0}'), /1 <= n <= 20/)
  assert.throws(() => parseInput('{"n":3,"k":4}'), /1 <= k <= n/)
  assert.throws(() => parseInput('{"n":21,"k":2}'), /1 <= n <= 20/)
  assert.throws(() => parseInput('{"n":20,"k":10}'), /Visual limit/)
  assert.throws(() => parseInput('nope'), /Enter JSON/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ n: 4, k: 2 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[1, 1], [4, 2], [5, 3], [6, 1], [6, 6], [7, 4], ...presets.map(preset => [preset.n, preset.k])]
  const script = `${python}\nimport json,sys\nprint(json.dumps([combine(n, k) for n, k in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach(([n, k], index) => assert.deepEqual(results[index], oracle(n, k), `n=${n} k=${k}`))
})
