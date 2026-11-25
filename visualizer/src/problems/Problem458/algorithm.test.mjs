import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count test rounds by stepping time forward, then enumerate every labelling
// of p pigs (one outcome per pig) and stop at the first p whose labellings cover all buckets.
function oracle(buckets, minutesToDie, minutesToTest) {
  let rounds = 0
  for (let time = minutesToDie; time <= minutesToTest; time += minutesToDie) rounds += 1
  const outcomes = rounds + 1 // survive, or die in round 1..rounds
  for (let pigs = 0; ; pigs++) {
    let labellings = [[]]
    for (let pig = 0; pig < pigs; pig++) {
      labellings = labellings.flatMap(prefix => Array.from({ length: outcomes }, (_, o) => [...prefix, o]))
    }
    if (labellings.length >= buckets) return pigs
  }
}

test('solver matches the labelling oracle over a grid of valid inputs', () => {
  for (let minutesToTest = 1; minutesToTest <= 12; minutesToTest++) {
    for (let minutesToDie = 1; minutesToDie <= minutesToTest; minutesToDie++) {
      for (let buckets = 1; buckets <= 60; buckets++) {
        const input = { buckets, minutesToDie, minutesToTest }
        assert.equal(buildTrace(input).result, oracle(buckets, minutesToDie, minutesToTest), JSON.stringify(input))
      }
    }
  }
})

test('authored presets match the oracle', () => {
  const presets = [[125, 12, 48], [1, 10, 30], [17, 15, 15], [64, 10, 30]]
  for (const [b, d, t] of presets) {
    assert.equal(buildTrace({ buckets: b, minutesToDie: d, minutesToTest: t }).result, oracle(b, d, t))
  }
})

test('parseInput enforces the official ranges', () => {
  assert.deepEqual(parseInput('125, 12, 48'), { buckets: 125, minutesToDie: 12, minutesToTest: 48 })
  assert.throws(() => parseInput('0 10 20'), /between 1 and 1000/)
  assert.throws(() => parseInput('5 0 20'), /at least 1/)
  assert.throws(() => parseInput('5 30 20'), /minutesToDie <= minutesToTest/)
  assert.throws(() => parseInput('5 10 101'), /<= 100/)
  assert.throws(() => parseInput('5 10'), /three integers/)
})

test('frames use known phases, existing pseudocode lines, and record the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ buckets: 125, minutesToDie: 12, minutesToTest: 48 }))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.result, 3)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ buckets: 125, minutesToDie: 12, minutesToTest: 48 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[125, 12, 48], [1, 10, 30], [17, 15, 15], [64, 10, 30], [1000, 1, 100], [2, 100, 100]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([poor_pigs(*c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach(([b, d, t], index) => assert.equal(results[index], oracle(b, d, t), `input=${b},${d},${t}`))
})
