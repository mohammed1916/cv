import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/lcabst.js'

// Independent oracle: list the root-to-node path of each target, then return the deepest shared node.
// This does not walk down by BST ordering, so it is a different formulation from the solver.
function oracle(root, p, q) {
  const pathTo = value => {
    let index = root.indexOf(value)
    const path = []
    while (index >= 0) {
      path.push(index)
      index = index === 0 ? -1 : Math.floor((index - 1) / 2)
    }
    return path
  }
  const pathP = new Set(pathTo(p))
  const shared = pathTo(q).find(index => pathP.has(index))
  return root[shared]
}

// Deterministic pseudo-random generator so failures reproduce.
function makeRandom(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

// Build a level-order array from a BST insertion sequence (null marks holes).
function bstArray(values) {
  const nodes = new Map()
  const insert = (index, value) => {
    if (!nodes.has(index)) { nodes.set(index, value); return }
    if (value < nodes.get(index)) insert(2 * index + 1, value)
    else insert(2 * index + 2, value)
  }
  values.forEach(value => insert(0, value))
  const length = Math.max(...nodes.keys()) + 1
  return Array.from({ length }, (_, index) => (nodes.has(index) ? nodes.get(index) : null))
}

test('random binary search trees agree with the path-intersection oracle for every target pair', () => {
  const random = makeRandom(7)
  let checked = 0
  for (let trial = 0; trial < 150; trial++) {
    const pool = Array.from({ length: 30 }, (_, i) => i + 1)
    const count = 2 + Math.floor(random() * 8)
    const values = []
    while (values.length < count) {
      const pick = pool.splice(Math.floor(random() * pool.length), 1)[0]
      values.push(pick)
    }
    const root = bstArray(values)
    if (root.length > 15) continue
    for (const p of values) {
      for (const q of values) {
        if (p === q) continue
        const run = buildTrace(parseInput(JSON.stringify({ root, p, q })))
        assert.equal(run.result, oracle(root, p, q), `root=${JSON.stringify(root)} p=${p} q=${q}`)
        checked++
      }
    }
  }
  assert.ok(checked > 100, `checked ${checked} pairs`)
})

test('authored presets agree with the oracle and pass workspace validation', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const input = { root: example.arrInput ? JSON.parse(example.arrInput) : example.arr, p: example.p, q: example.q }
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.result, oracle(input.root, input.p, input.q), example.label)
  }
})

test('rejects invalid trees and targets', () => {
  assert.throws(() => parseInput('[1]'), /root array/)
  assert.throws(() => parseInput('{"root":[2,1,3],"p":2,"q":2}'), /different/)
  assert.throws(() => parseInput('{"root":[2,1,3],"p":2,"q":9}'), /not in the tree/)
  assert.throws(() => parseInput('{"root":[2,3,1],"p":2,"q":3}'), /binary search tree/)
  assert.throws(() => parseInput('{"root":[2,1,1],"p":2,"q":1}'), /unique/)
  assert.throws(() => parseInput('{"root":[2,null,3,4],"p":2,"q":3}'), /parent/)
  assert.throws(() => parseInput(JSON.stringify({ root: new Array(16).fill(null).map((_, i) => (i === 0 ? 1 : null)), p: 1, q: 2 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame is the split point', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"root":[4,2,6,1,3],"p":1,"q":3}')))
  assert.equal(run.result, 2)
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames[0].result, null)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"root":[4,2,6,1,3],"p":1,"q":6}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on a sample of random trees', () => {
  const random = makeRandom(11)
  const cases = []
  for (let trial = 0; trial < 40; trial++) {
    const pool = Array.from({ length: 20 }, (_, i) => i + 1)
    const values = []
    for (let k = 0; k < 6; k++) values.push(pool.splice(Math.floor(random() * pool.length), 1)[0])
    const root = bstArray(values)
    for (const p of values) for (const q of values) if (p !== q) cases.push({ root, p, q })
  }
  const script = `${python}
import json, sys
def build(arr):
    nodes = [None if v is None else TreeNode(v) for v in arr]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes): node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes): node.right = nodes[2 * i + 2]
    return nodes[0]
def find(root, value):
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None: continue
        if node.val == value: return node
        stack += [node.left, node.right]
cases = json.loads(sys.argv[1])
out = []
for c in cases:
    root = build(c["root"])
    out.append(lowest_common_ancestor(root, find(root, c["p"]), find(root, c["q"])).val)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.root, c.p, c.q), `case ${index}`))
})
