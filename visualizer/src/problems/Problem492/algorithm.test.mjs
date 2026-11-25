import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every width W from 1 to area, keep the pairs with L * W = area and L >= W,
// and pick the pair with the smallest L - W. No square-root start and no downward scan.
function oracle(area) {
  let best = null
  for (let width = 1; width <= area; width++) {
    if (area % width !== 0) continue
    const length = area / width
    if (length < width) continue
    if (best === null || length - width < best[0] - best[1]) best = [length, width]
  }
  return best
}

test('every area from 1 to 1000 matches the brute-force oracle', () => {
  for (let area = 1; area <= 1000; area++) {
    assert.deepEqual(buildTrace(area).result, oracle(area), `area=${area}`)
  }
})

test('named cases from the authored presets and boundaries match the oracle', () => {
  for (const area of [432, 361, 97, 1, 34, 9973, 9999991]) {
    assert.deepEqual(buildTrace(area).result, oracle(area), `area=${area}`)
  }
})

test('rejects non-numbers and values outside 1 to 10^7', () => {
  assert.throws(() => parseInput('0'), /1 to 10\^7/)
  assert.throws(() => parseInput('10000001'), /1 to 10\^7/)
  assert.throws(() => parseInput('-4'), /whole number/)
  assert.throws(() => parseInput('4.5'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
})

test('frames name known phases and existing pseudocode lines, and the last frame is the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const area of [432, 361, 97, 1]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(area))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual([last.length, last.width], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(432).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on every area from 1 to 300 and sampled large areas', () => {
  const areas = []
  for (let area = 1; area <= 300; area++) areas.push(area)
  areas.push(9999991, 9973, 10000000, 3603600)
  const script = `${python}\nimport json,sys\nprint(json.dumps([construct_rectangle(a) for a in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(areas)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  areas.forEach((area, index) => assert.deepEqual(results[index], oracle(area), `area=${area}`))
})
