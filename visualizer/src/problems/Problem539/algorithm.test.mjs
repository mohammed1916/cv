import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/minimum-time-difference.js'

// Independent oracle: try every pair and take the circular distance, min(d, 1440 - d).
// It never sorts and never uses the wrap formula, so it does not share the solver's reasoning.
function oracle(times) {
  const toMinutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
  let best = Infinity
  for (let i = 0; i < times.length; i++) {
    for (let j = i + 1; j < times.length; j++) {
      const d = Math.abs(toMinutes(times[i]) - toMinutes(times[j]))
      best = Math.min(best, d, 1440 - d)
    }
  }
  return best
}

function makeRng(seed) {
  let x = seed
  return () => {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    return x / 0x7fffffff
  }
}

function randomTimes(rng, count) {
  return Array.from({ length: count }, () => {
    const minute = Math.floor(rng() * 1440)
    const hh = String(Math.floor(minute / 60)).padStart(2, '0')
    const mm = String(minute % 60).padStart(2, '0')
    return `${hh}:${mm}`
  })
}

test('the algorithm matches the all-pairs circular oracle on presets and random inputs', () => {
  const rng = makeRng(539)
  const cases = presets.map(preset => preset.timePoints)
  for (let k = 0; k < 500; k++) cases.push(randomTimes(rng, 2 + Math.floor(rng() * 9)))
  for (const times of cases) {
    const run = buildTrace(parseInput(JSON.stringify(times)))
    assert.equal(run.result, oracle(times), JSON.stringify(times))
  }
})

test('duplicates give zero, and the midnight wrap is found', () => {
  assert.equal(buildTrace(parseInput('["07:19","16:42","07:19"]')).result, 0)
  assert.equal(buildTrace(parseInput('["23:58","00:03"]')).result, 5)
  assert.equal(buildTrace(parseInput('["00:00","12:00"]')).result, 720)
})

test('rejects bad formats, counts and the visual limit with clear messages', () => {
  assert.throws(() => parseInput('["12:60","01:00"]'), /HH:MM/)
  assert.throws(() => parseInput('["24:00","01:00"]'), /HH:MM/)
  assert.throws(() => parseInput('["1:00","01:00"]'), /HH:MM/)
  assert.throws(() => parseInput('["10:00"]'), /at least two/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: VISUAL_LIMIT + 1 }, (_, k) => `${String(k % 24).padStart(2, '0')}:00`))), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the minutes are sorted only after the sort step', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.timePoints))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    const convert = run.frames.find(frame => frame.phase === 'convert')
    assert.equal(convert.sorted, false)
  }
})

test('Python solution agrees with the oracle on presets and random inputs', () => {
  const rng = makeRng(3)
  const cases = presets.map(preset => preset.timePoints)
  for (let k = 0; k < 80; k++) cases.push(randomTimes(rng, 2 + Math.floor(rng() * 9)))
  const script = `${python}
import json, sys
print(json.dumps([findMinDifference(times) for times in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((times, index) => assert.equal(results[index], oracle(times), JSON.stringify(times)))
})
