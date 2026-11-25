import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/270.js'

// Independent oracle: scan every stored value and keep the best by (distance, value).
function oracle(values, target) {
  const stored = values.filter(value => value !== null)
  return stored.reduce((best, value) => {
    const better = Math.abs(value - target) < Math.abs(best - target)
      || (Math.abs(value - target) === Math.abs(best - target) && value < best)
    return better ? value : best
  })
}

// Seeded generator so random trees are reproducible.
function random(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Insert values into a level-order array (BST order), leaving null for gaps.
function levelOrderBst(numbers) {
  const values = []
  for (const value of numbers) {
    let index = 0
    while (index < values.length && values[index] !== null) index = value < values[index] ? 2 * index + 1 : 2 * index + 2
    while (values.length <= index) values.push(null)
    values[index] = value
  }
  while (values.length > 1 && values.at(-1) === null) values.pop()
  return values
}

test('authored presets match the oracle', () => {
  for (const example of authoredExamples) {
    const [values, target] = example.input
    const run = buildTrace(parseInput(JSON.stringify(example.input)))
    assert.equal(run.result, oracle(values, target), example.label)
  }
})

test('random binary search trees match the oracle', () => {
  const next = random(270)
  for (let trial = 0; trial < 300; trial++) {
    const size = 1 + Math.floor(next() * 15)
    const numbers = Array.from({ length: size }, () => Math.floor(next() * 100))
    const values = levelOrderBst(numbers)
    const target = Math.round(next() * 1200 - 100) / 10
    const run = buildTrace(parseInput(JSON.stringify([values, target])))
    assert.equal(run.result, oracle(values, target), `values=${JSON.stringify(values)} target=${target}`)
  }
})

test('ties choose the smaller value (rule not yet verified against the official page)', () => {
  assert.equal(buildTrace(parseInput('[[10,5,15],12]')).result, 10)
  assert.equal(buildTrace(parseInput('[[10,5,15],12.5]')).result, 10)
})

test('rejects malformed input and non-BST trees', () => {
  assert.throws(() => parseInput('[[], 1]'), /root/)
  assert.throws(() => parseInput('[[null, 1], 2]'), /root slot/)
  assert.throws(() => parseInput('[[1,null,null,2],0]'), /parent slot is empty/)
  assert.throws(() => parseInput('[[5,7,3],1]'), /binary search tree/)
  assert.throws(() => parseInput('[[5],"x"]'), /finite number/)
  assert.throws(() => parseInput('[5]'), /Enter JSON/)
})

test('frames name known phases and pseudocode lines, and the final frame is complete', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example.input))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.closest, run.result)
    run.frames.forEach(frame => {
      assert.ok(frame.path.length <= run.input.values.length, 'path fits the tree')
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[18,7,29,3],13]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random and boundary trees', () => {
  const next = random(271)
  const cases = [[[17], 20], [[8, 3, 14], 9]]
  for (let trial = 0; trial < 60; trial++) {
    const numbers = Array.from({ length: 1 + Math.floor(next() * 12) }, () => Math.floor(next() * 60))
    const values = levelOrderBst(numbers)
    cases.push([values, Math.round(next() * 600 - 50) / 10])
  }
  const script = `${python}
import json, sys
def build(values):
    if not values or values[0] is None:
        return None
    nodes = [TreeNode(v) if v is not None else None for v in values]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes): node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes): node.right = nodes[2 * i + 2]
    return nodes[0]
cases = json.loads(sys.argv[1])
print(json.dumps([closest_value(build(values), target) for values, target in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([values, target], index) => {
    assert.equal(results[index], oracle(values, target), `case ${index}`)
  })
})
