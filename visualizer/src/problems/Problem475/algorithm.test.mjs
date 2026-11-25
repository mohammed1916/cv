import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try each integer radius from 0 upward and return the first one for which
// every house has a heater within that distance.
function oracle({ houses, heaters }) {
  const top = Math.max(...houses, ...heaters)
  for (let r = 0; r <= top; r++) {
    if (houses.every(x => heaters.some(y => Math.abs(x - y) <= r))) return r
  }
  return top
}

// Deterministic pseudo-random cases, unsorted, with repeated positions allowed.
function cases(count) {
  let seed = 5
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
  return Array.from({ length: count }, () => {
    const houseCount = 1 + Math.floor(next() * 8)
    const heaterCount = 1 + Math.floor(next() * 5)
    return {
      houses: Array.from({ length: houseCount }, () => 1 + Math.floor(next() * 30)),
      heaters: Array.from({ length: heaterCount }, () => 1 + Math.floor(next() * 30)),
    }
  })
}

test('trace answer matches the radius-search oracle on generated cases', () => {
  for (const data of cases(300)) {
    assert.equal(buildTrace(data).result, oracle(data), JSON.stringify(data))
  }
})

test('authored presets match the oracle', () => {
  const presets = [
    { houses: [1, 3, 7, 10, 14, 18, 23, 29], heaters: [4, 15, 26] },
    { houses: [2, 6, 10, 14], heaters: [8] },
    { houses: [3, 7, 11], heaters: [3, 7, 11] },
    { houses: [2, 5, 8], heaters: [17] },
  ]
  for (const data of presets) assert.equal(buildTrace(data).result, oracle(data))
})

test('rejects invalid input and visual limits', () => {
  assert.throws(() => parseInput('[1,2]'), /object|non-empty/)
  assert.throws(() => parseInput('{"houses":[],"heaters":[1]}'), /non-empty/)
  assert.throws(() => parseInput('{"houses":[0],"heaters":[1]}'), /positive integer/)
  assert.throws(() => parseInput(JSON.stringify({ houses: Array.from({ length: 13 }, (_, i) => i + 1), heaters: [1] })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const data of [{ houses: [1, 3, 7], heaters: [4] }, { houses: [5, 2], heaters: [9, 1, 3] }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(data))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).radius, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ houses: [1, 4, 9], heaters: [2, 8] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = cases(80)
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_radius(c['houses'], c['heaters']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((data, index) => assert.equal(results[index], oracle(data), JSON.stringify(data)))
})
