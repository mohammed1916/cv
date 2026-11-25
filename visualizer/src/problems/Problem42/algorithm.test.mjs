import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/trapping-rain-water.js'

// Independent oracle: prefix and suffix maxima. Water above i is min(maxLeft, maxRight) - height[i].
function oracle(height) {
  const n = height.length
  const maxLeft = []
  const maxRight = []
  let running = 0
  for (let i = 0; i < n; i++) maxLeft[i] = running = Math.max(running, height[i])
  running = 0
  for (let i = n - 1; i >= 0; i--) maxRight[i] = running = Math.max(running, height[i])
  let total = 0
  for (let i = 0; i < n; i++) total += Math.min(maxLeft[i], maxRight[i]) - height[i]
  return total
}

test('preset cases match the prefix/suffix oracle, and the per-bar water sums to the result', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(JSON.stringify(preset.height)))
    assert.equal(run.result, oracle(preset.height), preset.label)
    const last = run.frames.at(-1)
    assert.equal(last.filled.reduce((a, b) => a + b, 0), run.result, `${preset.label} per-bar water`)
  }
})

test('random arrays agree with the oracle', () => {
  let seed = 5
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  for (let trial = 0; trial < 200; trial++) {
    const size = 1 + Math.floor(next() * 12)
    const height = Array.from({ length: size }, () => Math.floor(next() * 6))
    const run = buildTrace(parseInput(JSON.stringify(height)))
    assert.equal(run.result, oracle(height), JSON.stringify(height))
  }
})

test('rejects inputs outside the official shape and range', () => {
  assert.throws(() => parseInput('[]'), /between 1 and 20000/)
  assert.throws(() => parseInput('[1,-2]'), /0 to 100000/)
  assert.throws(() => parseInput('x'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and record the final water', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.height))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).water, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[0,1,0,2]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and boundary arrays', () => {
  const inputs = [...presets.map(p => p.height), [0], [5], [3, 3], [0, 2, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([trap(list(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((height, index) => assert.equal(results[index], oracle(height), JSON.stringify(height)))
})
