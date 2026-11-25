import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import presets from '../../config/examples/local--364.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: flatten with an explicit stack, recording each integer's depth.
// maxDepth is taken over integers only; the weight is maxDepth - depth + 1.
function oracle(list) {
  const found = []
  const stack = list.map(item => [item, 1])
  while (stack.length) {
    const [item, depth] = stack.pop()
    if (Array.isArray(item)) for (const child of item) stack.push([child, depth + 1])
    else found.push([item, depth])
  }
  if (found.length === 0) return 0
  const deepest = Math.max(...found.map(([, depth]) => depth))
  return found.reduce((sum, [value, depth]) => sum + value * (deepest - depth + 1), 0)
}

function seeded(seed) {
  let s = seed
  return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff }
}

function randomList(rand, depth) {
  const size = Math.floor(rand() * 4)
  return Array.from({ length: size }, () => (depth < 4 && rand() < 0.4
    ? randomList(rand, depth + 1)
    : Math.floor(rand() * 21) - 10))
}

test('the spec example [1,[4,[6]]] gives 17', () => {
  assert.equal(buildTrace(parseInput('[1,[4,[6]]]')).result, 17)
})

test('presets match the flat oracle, and the final frame equals the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const text = JSON.stringify(preset.list)
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.result, oracle(preset.list), preset.label)
    assert.equal(run.frames.at(-1).total, run.result)
  }
})

test('empty nested lists do not add depth to the weights', () => {
  assert.equal(buildTrace(parseInput('[[],[[]],[]]')).result, 0)
  assert.equal(buildTrace(parseInput('[3,[[],[7]]]')).result, oracle([3, [[], [7]]]))
  // 3 sits at depth 1 and 7 at depth 3 (the empty list at depth 2 adds nothing), so maxDepth is 3.
  assert.equal(buildTrace(parseInput('[3,[[],[7]]]')).result, 3 * 3 + 7 * 1)
})

test('random nested lists agree with the oracle', () => {
  const rand = seeded(5)
  for (let trial = 0; trial < 200; trial++) {
    const list = randomList(rand, 1)
    assert.equal(buildTrace(parseInput(JSON.stringify(list))).result, oracle(list), JSON.stringify(list))
  }
})

test('frames name known phases and existing lines; contributions only accumulate', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(presets[0].list))))
  const contributionCounts = run.frames.map(frame => frame.contributions.length)
  for (let i = 1; i < contributionCounts.length; i++) assert.ok(contributionCounts[i] >= contributionCounts[i - 1])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,[2,[3]]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects non-list input and non-integer leaves', () => {
  assert.throws(() => parseInput('5'), /JSON array/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('["a"]'), /integer/)
})

test('Python solution agrees with the oracle on presets and random lists', () => {
  const rand = seeded(9)
  const lists = presets.map(p => p.list)
  for (let trial = 0; trial < 80; trial++) lists.push(randomList(rand, 1))
  const script = `${python}
import json, sys
print(json.dumps([depthSumInverse(l) for l in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(lists)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(output), lists.map(oracle))
})
