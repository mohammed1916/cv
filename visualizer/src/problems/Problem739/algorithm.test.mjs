import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each day, scan forward for the first strictly warmer day (quadratic, no stack).
function oracle(temps) {
  return temps.map((t, i) => {
    for (let k = i + 1; k < temps.length; k++) if (temps[k] > t) return k - i
    return 0
  })
}

function makeTemps(seed, length) {
  let state = seed >>> 0
  const next = limit => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state % limit }
  return Array.from({ length }, () => 30 + next(71))
}

test('answers match the quadratic oracle on fixed and generated arrays', () => {
  const fixed = [
    [73, 74, 75, 71, 69, 72, 76, 73],
    [30],
    [30, 40, 50, 60],
    [100, 100, 100],
    [81, 78, 74, 70],
  ]
  for (const temps of fixed) assert.deepEqual(buildTrace(parseInput(JSON.stringify(temps))).result, oracle(temps))
  for (let seed = 1; seed <= 120; seed++) {
    const temps = makeTemps(seed, 1 + (seed % 25))
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(temps))).result, oracle(temps), `seed=${seed}`)
  }
})

test('rejects input outside the official constraints and the labelled visual limit', () => {
  assert.throws(() => parseInput('[]'), /between 1 and 100000/)
  assert.throws(() => parseInput('[29]'), /30 to 100/)
  assert.throws(() => parseInput('[101]'), /30 to 100/)
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput(JSON.stringify(Array(201).fill(50))), /visual limit/)
})

test('frames name known phases and pseudocode lines, and the final frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([73, 74, 75, 71, 69, 72, 76, 73]))
  assert.deepEqual(run.frames.at(-1).res, [1, 1, 4, 2, 1, 1, 0, 0])
  assert.equal(run.frames.at(-1).phase, 'done')
  // Snapshots are independent: the first frame still has no resolved days.
  assert.ok(run.frames[0].res.every(value => value === 0))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([30, 40, 35]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and generated arrays', () => {
  const cases = [
    [73, 74, 75, 71, 69, 72, 76, 73],
    [30, 40, 50, 60],
    [81, 78, 74, 70],
    ...Array.from({ length: 40 }, (_, k) => makeTemps(300 + k, 1 + (k % 30))),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([daily_temperatures(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((temps, index) => assert.deepEqual(results[index], oracle(temps), `case ${index}`))
})

test('every authored preset parses, builds, and matches the oracle', async () => {
  const { default: presets } = await import('../../config/examples/daily-temperatures.js')
  for (const preset of presets) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(preset.temps))).result, oracle(preset.temps), preset.label)
  }
})
