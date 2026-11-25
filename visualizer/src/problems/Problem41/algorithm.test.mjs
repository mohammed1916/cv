import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/first-missing-positive.js'

// Independent oracle: collect the values into a set and scan upward from 1.
function oracle(values) {
  const present = new Set(values)
  let candidate = 1
  while (present.has(candidate)) candidate++
  return candidate
}

test('preset cases match the set-scan oracle', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(JSON.stringify(preset.nums)))
    assert.equal(run.result, oracle(preset.nums), preset.label)
  }
})

test('random small arrays agree with the oracle and the input is not mutated', () => {
  let seed = 11
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  for (let trial = 0; trial < 200; trial++) {
    const size = 1 + Math.floor(next() * 9)
    const values = Array.from({ length: size }, () => Math.floor(next() * 13) - 3)
    const before = JSON.stringify(values)
    const run = buildTrace(parseInput(before))
    assert.equal(run.result, oracle(values), before)
    assert.equal(JSON.stringify(run.input), before)
  }
})

test('rejects inputs outside the official shape and range', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[]'), /between 1 and 100000/)
  assert.throws(() => parseInput('[2147483648]'), /32-bit/)
})

test('frames name known phases and existing pseudocode lines, and record each answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.nums))))
    const last = run.frames.at(-1)
    assert.equal(last.answer, run.result)
    assert.ok(['found', 'done'].includes(last.phase))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[3,4,-1,1]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and boundary arrays', () => {
  const inputs = [...presets.map(p => p.nums), [1], [2], [0], [1, 1], [2, 1]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([first_missing_positive(list(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => assert.equal(results[index], oracle(values), JSON.stringify(values)))
})
