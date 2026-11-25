import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the k-th smallest of a BST is the k-th entry of the sorted value list.
function oracle(values, k) {
  return [...values].sort((a, b) => a - b)[k - 1]
}

// Deterministic generator so failures reproduce.
function generator(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Insert distinct values into a BST, then serialise it level-order with null gaps.
function toLevelOrder(values) {
  const root = { val: values[0], left: null, right: null }
  for (const value of values.slice(1)) {
    let node = root
    for (;;) {
      const side = value < node.val ? 'left' : 'right'
      if (node[side] === null) { node[side] = { val: value, left: null, right: null }; break }
      node = node[side]
    }
  }
  const levels = []
  const queue = [root]
  while (queue.length > 0) {
    const node = queue.shift()
    if (node === null) { levels.push(null); continue }
    levels.push(node.val)
    queue.push(node.left, node.right)
  }
  while (levels.at(-1) === null) levels.pop()
  return levels
}

function randomDistinct(random, count) {
  const pool = new Set()
  while (pool.size < count) pool.add(Math.floor(random() * 500))
  return [...pool]
}

test('solver returns the k-th smallest for every k on random binary search trees', () => {
  const random = generator(230)
  for (let trial = 0; trial < 120; trial++) {
    const values = randomDistinct(random, 1 + Math.floor(random() * 14))
    const levels = toLevelOrder(values)
    for (let k = 1; k <= values.length; k++) {
      const run = buildTrace(parseInput(JSON.stringify({ root: levels, k })))
      assert.equal(run.result, oracle(values, k), `levels=${JSON.stringify(levels)} k=${k}`)
    }
  }
})

test('rejects malformed trees, non-BST values and out-of-range k', () => {
  assert.throws(() => parseInput('[1]'), /root/)
  assert.throws(() => parseInput('{"root":[null],"k":1}'), /root value cannot be null/)
  assert.throws(() => parseInput('{"root":[2,3,1],"k":1}'), /binary search tree/)
  assert.throws(() => parseInput('{"root":[2,1],"k":3}'), /between 1 and/)
  assert.throws(() => parseInput('{"root":[2,1],"k":0}'), /between 1 and/)
})

test('frames name known phases and existing pseudocode lines; visited order is ascending', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const cases = [
    { root: [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41], k: 8 },
    { root: [2, null, 5, null, 9, null, 14], k: 3 },
    { root: [17], k: 1 },
  ]
  for (const input of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    const values = run.frames.at(-1).visited.map(id => run.tree.nodes.find(node => node.id === id).val)
    assert.deepEqual(values, [...values].sort((a, b) => a - b))
    assert.equal(run.result, oracle(run.tree.nodes.map(node => node.val), input.k))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"root":[2,1,3],"k":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random trees', () => {
  const random = generator(91)
  const cases = []
  for (let trial = 0; trial < 40; trial++) {
    const values = randomDistinct(random, 1 + Math.floor(random() * 12))
    const levels = toLevelOrder(values)
    const k = 1 + Math.floor(random() * values.length)
    cases.push({ levels, k, expected: oracle(values, k) })
  }
  const driver = `
import json, sys
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
def build(levels):
    if not levels or levels[0] is None:
        return None
    nodes = [TreeNode(v) if v is not None else None for v in levels]
    queue = [nodes[0]]
    nxt = 1
    for node in queue:
        if nxt < len(nodes) and nodes[nxt] is not None:
            node.left = nodes[nxt]
            queue.append(nodes[nxt])
        nxt += 1
        if nxt < len(nodes) and nodes[nxt] is not None:
            node.right = nodes[nxt]
            queue.append(nodes[nxt])
        nxt += 1
    return nodes[0]
cases = json.loads(sys.argv[1])
print(json.dumps([kth_smallest(build(c["levels"]), c["k"]) for c in cases]))
`
  let out
  try {
    out = execFileSync('python3', ['-c', `${python}\n${driver}`, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((item, index) => assert.equal(results[index], item.expected, JSON.stringify(item)))
})
