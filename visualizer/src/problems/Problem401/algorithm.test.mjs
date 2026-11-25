import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every subset of the 10 LEDs (4 hour LEDs, 6 minute LEDs).
// A subset with exactly n lit LEDs gives hour = sum of hour weights, minute = sum of minute weights.
const HOUR_WEIGHTS = [8, 4, 2, 1]
const MINUTE_WEIGHTS = [32, 16, 8, 4, 2, 1]
function oracle(n) {
  const found = new Set()
  for (let mask = 0; mask < 1 << 10; mask++) {
    let lit = 0
    let hour = 0
    let minute = 0
    for (let bit = 0; bit < 10; bit++) {
      if (((mask >> bit) & 1) === 0) continue
      lit += 1
      if (bit < 4) hour += HOUR_WEIGHTS[bit]
      else minute += MINUTE_WEIGHTS[bit - 4]
    }
    if (lit === n && hour < 12 && minute < 60) found.add([hour, minute])
  }
  return [...found].sort(([h1, m1], [h2, m2]) => h1 - h2 || m1 - m2).map(([h, m]) => `${h}:${String(m).padStart(2, '0')}`)
}

test('every turnedOn value from 0 to 10 matches the LED-subset oracle', () => {
  for (let n = 0; n <= 10; n++) assert.deepEqual(buildTrace(n).result, oracle(n), `n=${n}`)
})

test('known presets: no lights gives 0:00; 9 and 10 LEDs have no valid times', () => {
  assert.deepEqual(buildTrace(0).result, ['0:00'])
  assert.deepEqual(buildTrace(9).result, [])
  assert.deepEqual(buildTrace(10).result, [])
})

test('frames name known phases and existing pseudocode lines, and the final frame keeps the full result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 3, 9]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).times, run.result)
    assert.equal(run.frames.at(-1).checked, 720)
  }
})

test('rejects inputs outside the official constraint', () => {
  assert.throws(() => parseInput('11'), /between 0 and 10/)
  assert.throws(() => parseInput('-1'), /whole number/)
})

test('Python solution agrees with the oracle for every turnedOn value', () => {
  const script = `${python}\nimport json\nprint(json.dumps({n: read_binary_watch(n) for n in range(11)}))`
  let out
  try {
    out = JSON.parse(execFileSync('python3', ['-c', script], { encoding: 'utf8' }))
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  for (let n = 0; n <= 10; n++) assert.deepEqual(out[String(n)], oracle(n), `n=${n}`)
})
