import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { parseInput, buildTrace, depthSum, code, python, pythonLineMap, phases, VISUAL_ELEMENTS, VISUAL_DEPTH } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const HAS_PYTHON = spawnSync('python3', ['--version']).status === 0

// Independent oracle: an explicit stack of (item, depth) pairs, with no recursion.
function oracle(list) {
  let total = 0
  const stack = list.map(item => [item, 1])
  while (stack.length > 0) {
    const [item, depth] = stack.pop()
    if (typeof item === 'number') total += item * depth
    else for (const child of item) stack.push([child, depth + 1])
  }
  return total
}

function randomList(seed, budget) {
  let s = seed
  const rand = m => { s = (s * 1103515245 + 12345) % 2147483648; return (s >>> 16) % m }
  const build = (remaining, depth) => {
    const out = []
    const size = rand(4)
    for (let k = 0; k < size && remaining.n > 0; k++) {
      remaining.n -= 1
      if (depth < 4 && rand(3) === 0) out.push(build(remaining, depth + 1))
      else out.push(rand(21) - 10)
    }
    return out
  }
  return build({ n: budget }, 1)
}

test('solver matches the explicit-stack oracle on generated lists', () => {
  for (let seed = 1; seed <= 500; seed++) {
    const list = randomList(seed, 1 + (seed % 25))
    assert.equal(depthSum(list), oracle(list), JSON.stringify(list))
  }
})

test('worked presets and edge cases match the oracle', () => {
  const cases = [
    [3, [7, [], [2, -4]], [], 5, [1, [6]]],
    [4, 8, 12],
    [[], [[]], []],
    [-3, [-5, [-7]]],
    [],
    [[[[1]]]],
  ]
  for (const list of cases) {
    assert.equal(depthSum(list), oracle(list), JSON.stringify(list))
    assert.equal(buildTrace(list).result, oracle(list), JSON.stringify(list))
  }
  assert.equal(depthSum([[[[1]]]]), 4)
})

test('trace result matches the oracle and running totals never decrease in the update frames', () => {
  const list = [3, [7, [], [2, -4]], [], 5, [1, [6]]]
  const run = buildTrace(list)
  assert.equal(run.result, oracle(list))
  assert.equal(run.frames.at(-1).total, run.result)
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('parseInput rejects non-lists, fractions and values above the visual limits', () => {
  assert.throws(() => parseInput('[1,'), /JSON/)
  assert.throws(() => parseInput('5'), /JSON list/)
  assert.throws(() => parseInput('[1.5]'), /whole number/)
  assert.throws(() => parseInput('["a"]'), /integer or a list/)
  assert.throws(() => parseInput(JSON.stringify(Array(VISUAL_ELEMENTS + 1).fill(1))), /Visual limit/)
  assert.throws(() => parseInput('[[[[[[[1]]]]]]]'), /depth/)
  assert.ok(VISUAL_DEPTH >= 6)
})

test('frames name known phases and existing lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[[1,1],2,[1,1]]')))
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle', { skip: !HAS_PYTHON }, () => {
  const inputs = [[3, [7, [], [2, -4]], [], 5, [1, [6]]], [4, 8, 12], [], [[]], [-3, [-5, [-7]]]]
  for (let seed = 600; seed < 680; seed++) inputs.push(randomList(seed, 1 + (seed % 20)))
  const script = `${python}\nimport json,sys\nprint(json.dumps([depth_sum(x) for x in json.loads(sys.argv[1])]))`
  const results = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' }))
  inputs.forEach((list, index) => assert.equal(results[index], oracle(list), JSON.stringify(list)))
})
