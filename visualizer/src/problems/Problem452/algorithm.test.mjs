import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/minimum-number-of-arrows-to-burst-balloons.js'

// Independent oracle: the fewest points that touch every closed interval (a hitting set), found by
// trying every candidate subset of interval endpoints in increasing size. Endpoints are sufficient
// candidates for closed intervals, and this search never uses the greedy rule under test.
function coverable(candidates, size, intervals, from = 0, chosen = []) {
  if (chosen.length === size) {
    return intervals.every(([start, end]) => chosen.some(x => start <= x && x <= end))
  }
  for (let i = from; i < candidates.length; i++) {
    if (coverable(candidates, size, intervals, i + 1, [...chosen, candidates[i]])) return true
  }
  return false
}

function oracle(intervals) {
  if (intervals.length === 0) return 0
  const candidates = [...new Set(intervals.flat())]
  for (let size = 1; size <= candidates.length; size++) {
    if (coverable(candidates, size, intervals)) return size
  }
  throw new Error('endpoints always form a cover')
}

function lcg(seed) {
  let x = seed
  return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648
}

function randomIntervals(rand) {
  const count = 1 + Math.floor(rand() * 6)
  return Array.from({ length: count }, () => {
    const start = -8 + Math.floor(rand() * 15)
    const end = start + 1 + Math.floor(rand() * (8 - start))
    return [start, Math.max(end, start + 1)]
  })
}

test('presets and seeded random intervals match the hitting-set oracle', () => {
  const rand = lcg(452)
  const cases = [...presets.map(preset => preset.points)]
  for (let k = 0; k < 150; k++) cases.push(randomIntervals(rand))
  for (const intervals of cases) {
    assert.equal(buildTrace(intervals).result, oracle(intervals), JSON.stringify(intervals))
  }
})

test('text input parses bracket pairs and rejects malformed balloons', () => {
  assert.deepEqual(parseInput('[2,8] [5,11]'), [[2, 8], [5, 11]])
  assert.throws(() => parseInput('[3,3]'), /start < end/)
  assert.throws(() => parseInput('[1,4] banana'), /Write each balloon/)
  assert.throws(() => parseInput(''), /at least one balloon/)
})

test('frames pass the workspace contract and show arrows only up to their own frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const intervals of presets.map(preset => preset.points)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(intervals))
    assert.equal(run.frames[0].sorted, false)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.arrows >= previous, 'arrow count never decreases')
      previous = frame.arrows
      if (frame.phase === 'overlap') assert.ok(frame.group.includes(frame.current))
    }
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.arrows, run.result)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('[1,5] [5,9] [9,13] [2,4]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the hitting-set oracle', () => {
  const cases = [...presets.map(preset => preset.points), [[1, 2], [3, 4]], [[0, 10], [0, 1]]]
  const script = `${python}\nimport json, sys\nprint(json.dumps([find_min_arrow_shots(p) for p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((intervals, i) => assert.equal(results[i], oracle(intervals), JSON.stringify(intervals)))
})
