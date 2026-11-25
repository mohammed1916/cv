import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/272.js'

// Independent oracle: rank every stored value by (distance, value) and keep the first k, sorted.
function oracle(values, target, k) {
  const stored = values.filter(value => value !== null)
  return [...stored]
    .sort((a, b) => Math.abs(a - target) - Math.abs(b - target) || a - b)
    .slice(0, k)
    .sort((a, b) => a - b)
}

const ascending = list => [...list].sort((a, b) => a - b)

function random(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Insert distinct values into a level-order array in BST order, leaving null for gaps.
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
    const [values, target, k] = example.input
    const run = buildTrace(parseInput(JSON.stringify(example.input)))
    assert.deepEqual(ascending(run.result), oracle(values, target, k), example.label)
  }
})

test('random binary search trees match the oracle for every k', () => {
  const next = random(272)
  for (let trial = 0; trial < 200; trial++) {
    const count = 1 + Math.floor(next() * 12)
    const numbers = [...new Set(Array.from({ length: count }, () => Math.floor(next() * 80)))]
    const values = levelOrderBst(numbers)
    const target = Math.round(next() * 1000 - 100) / 10
    const k = 1 + Math.floor(next() * numbers.length)
    const run = buildTrace(parseInput(JSON.stringify([values, target, k])))
    assert.equal(run.result.length, k)
    assert.deepEqual(ascending(run.result), oracle(values, target, k), `values=${JSON.stringify(values)} target=${target} k=${k}`)
  }
})

test('the in-order list is sorted and the whole tree is collected', () => {
  const run = buildTrace(parseInput('[[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41],13.4,5]'))
  assert.deepEqual(run.sorted, [...run.sorted].sort((a, b) => a - b))
  assert.equal(run.sorted.length, 13)
})

test('rejects bad k, malformed input and non-BST trees', () => {
  assert.throws(() => parseInput('[[5,3,7],4,0]'), /k must be/)
  assert.throws(() => parseInput('[[5,3,7],4,4]'), /k must be/)
  assert.throws(() => parseInput('[[5,3,7],4]'), /Enter JSON/)
  assert.throws(() => parseInput('[[1,null,null,2],0,1]'), /parent slot is empty/)
  assert.throws(() => parseInput('[[5,7,3],4,1]'), /binary search tree/)
})

test('frames name known phases and pseudocode lines, and the final frame has all picks', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example.input))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.picked, run.result.length)
    run.frames.forEach(frame => assert.ok(frame.picked <= run.result.length && frame.collected <= run.sorted.length))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[8,3,14,1,6],7,2]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random and boundary inputs', () => {
  const next = random(273)
  const cases = [[[8, 3, 14], 9, 3], [[17], 20, 1]]
  for (let trial = 0; trial < 60; trial++) {
    const numbers = [...new Set(Array.from({ length: 1 + Math.floor(next() * 10) }, () => Math.floor(next() * 60)))]
    const values = levelOrderBst(numbers)
    const k = 1 + Math.floor(next() * numbers.length)
    cases.push([values, Math.round(next() * 700 - 50) / 10, k])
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
print(json.dumps([closest_k_values(build(values), target, k) for values, target, k in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([values, target, k], index) => {
    assert.deepEqual(ascending(results[index]), oracle(values, target, k), `case ${index}`)
  })
})
