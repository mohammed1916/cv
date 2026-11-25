import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solveLongestConsecutive, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for every pair of nodes, walk the unique tree path between them
// (parent pointers from a BFS) and check that the values step by +1 throughout or -1 throughout.
function oracle(tree) {
  const { nodes, root } = tree
  const n = nodes.length
  const adjacency = Array.from({ length: n }, () => [])
  const link = (a, b) => { adjacency[a].push(b); adjacency[b].push(a) }
  const stack = [root]
  while (stack.length) {
    const id = stack.pop()
    for (const child of [nodes[id].left, nodes[id].right]) {
      if (child !== null) { link(id, child); stack.push(child) }
    }
  }
  let best = 0
  for (let start = 0; start < n; start++) {
    const parent = new Array(n).fill(-2)
    parent[start] = -1
    const queue = [start]
    for (let q = 0; q < queue.length; q++) {
      for (const next of adjacency[queue[q]]) {
        if (parent[next] === -2) { parent[next] = queue[q]; queue.push(next) }
      }
    }
    for (let end = 0; end < n; end++) {
      const path = []
      for (let at = end; at !== -1; at = parent[at]) path.unshift(at)
      if (path.length > best && consecutive(path.map(id => nodes[id].val))) best = path.length
    }
  }
  return best
}

function consecutive(values) {
  if (values.length === 1) return true
  const step = values[1] - values[0]
  if (step !== 1 && step !== -1) return false
  return values.every((value, index) => index === 0 || value - values[index - 1] === step)
}

// Random trees with small values so consecutive runs are common.
function randomTree(size, seed) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
  const nodes = []
  const make = value => { nodes.push({ val: value, left: null, right: null }); return nodes.length - 1 }
  const root = make(1 + Math.floor(next() * 4))
  const open = [root]
  while (nodes.length < size && open.length) {
    const id = open.splice(Math.floor(next() * open.length), 1)[0]
    for (const side of ['left', 'right']) {
      if (nodes.length >= size || next() < 0.25) continue
      const child = make(1 + Math.floor(next() * 4))
      nodes[id][side] = child
      open.push(child)
    }
  }
  return { nodes, root }
}

const PRESETS = [
  '[5,4,6,3,8,7,2,2,null,null,null,null,8]',
  '[8,3,14,1,6,10,19]',
  '[4,4,4]',
  '[17]',
  '[1,2,3,4,null,null,5]',
  '[3,2,4,1,null,null,5]',
]

test('solver and trace match the all-pairs path oracle on presets and random trees', () => {
  for (const text of PRESETS) {
    const tree = parseInput(text)
    assert.equal(solveLongestConsecutive(tree), oracle(tree), `preset ${text}`)
    assert.equal(buildTrace(tree).result, oracle(tree), `trace ${text}`)
  }
  for (let size = 1; size <= 12; size++) {
    for (let seed = 1; seed <= 30; seed++) {
      const tree = randomTree(size, seed * 53 + size)
      assert.equal(solveLongestConsecutive(tree), oracle(tree), `size=${size} seed=${seed}`)
      assert.equal(buildTrace(tree).result, oracle(tree), `trace size=${size} seed=${seed}`)
    }
  }
})

test('a bent path through the root is found (child to ancestor to child)', () => {
  // 2 - 3 - 4 with 3 at the top: the path 2, 3, 4 bends at the root.
  assert.equal(solveLongestConsecutive(parseInput('[3,2,4]')), 3)
  // 1 - 2 - 3 going up then down with a falling arm on the other side.
  assert.equal(solveLongestConsecutive(parseInput('[2,3,1]')), 3)
})

test('parser reads level order with nulls and rejects bad input', () => {
  const tree = parseInput('[1,2,null,3]')
  assert.equal(tree.nodes.length, 3)
  assert.equal(tree.nodes[tree.root].val, 1)
  assert.throws(() => parseInput(''), /root value/)
  assert.throws(() => parseInput('[null]'), /root value/)
  assert.throws(() => parseInput('[1,1.5]'), /whole numbers/)
})

test('the trace is bounded by the labelled visual limit', () => {
  assert.throws(() => buildTrace(randomTree(VISUAL_LIMIT + 1, 9)), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(PRESETS[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const trees = [...PRESETS.map(parseInput), randomTree(9, 5), randomTree(11, 6)]
  // Serialise nodes as nested [val, left, right] so Python can rebuild them.
  const toNested = (tree, id) => id === null ? null : [tree.nodes[id].val, toNested(tree, tree.nodes[id].left), toNested(tree, tree.nodes[id].right)]
  const payload = trees.map(tree => toNested(tree, tree.root))
  const script = `${python}
import json, sys
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right
def build(item):
    if item is None:
        return None
    return TreeNode(item[0], build(item[1]), build(item[2]))
print(json.dumps([longest_consecutive(build(t)) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(payload)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  trees.forEach((tree, index) => assert.equal(results[index], oracle(tree), `index ${index}`))
})
