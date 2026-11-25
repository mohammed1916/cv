import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, layoutTree, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: treat the tree as an undirected graph and take the longest shortest path
// between any two nodes (in edges), found by a breadth-first search from every node.
function oracle(root) {
  if (!root) return 0
  const adjacency = new Map()
  const link = (a, b) => {
    if (!adjacency.has(a)) adjacency.set(a, [])
    adjacency.get(a).push(b)
  }
  const nodes = []
  const stack = [root]
  while (stack.length) {
    const node = stack.pop()
    nodes.push(node)
    for (const child of [node.left, node.right]) {
      if (child) {
        link(node, child)
        link(child, node)
        stack.push(child)
      }
    }
  }
  let best = 0
  for (const start of nodes) {
    const dist = new Map([[start, 0]])
    const queue = [start]
    while (queue.length) {
      const current = queue.shift()
      for (const next of adjacency.get(current) ?? []) {
        if (!dist.has(next)) {
          dist.set(next, dist.get(current) + 1)
          queue.push(next)
        }
      }
    }
    best = Math.max(best, ...dist.values())
  }
  return best
}

// Level-order serialisation with nulls, trailing nulls trimmed.
function serialize(root) {
  const out = []
  const queue = [root]
  while (queue.length) {
    const node = queue.shift()
    if (!node) {
      out.push(null)
      continue
    }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

// Random binary tree with n nodes: each new node attaches to a random node with a free child slot.
function randomTree(random, n) {
  const nodes = [{ val: Math.floor(random() * 201) - 100, left: null, right: null }]
  for (let i = 1; i < n; i++) {
    let parent
    do {
      parent = nodes[Math.floor(random() * nodes.length)]
    } while (parent.left && parent.right)
    const node = { val: Math.floor(random() * 201) - 100, left: null, right: null }
    if (!parent.left && !parent.right) {
      if (random() < 0.5) parent.left = node
      else parent.right = node
    } else if (!parent.left) {
      parent.left = node
    } else {
      parent.right = node
    }
    nodes.push(node)
  }
  return nodes[0]
}

const PRESETS = [
  [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41],
  [18, 7, 29, null, 12, 24, null, 10, null, null, 26],
  [19, 14, null, 9, null, 4],
  [23],
]

test('the presets match the graph-distance oracle and the trace result', () => {
  for (const values of PRESETS) {
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.equal(run.result, oracle(oracleFromValues(values)))
  }
})

// Rebuild the linked tree from level order by the same rule the solver uses, independently of algorithm.js.
function oracleFromValues(values) {
  if (values.length === 0 || values[0] === null) return null
  const root = { val: values[0], left: null, right: null }
  const queue = [root]
  let i = 1
  while (queue.length && i < values.length) {
    const node = queue.shift()
    if (i < values.length && values[i] !== null) {
      node.left = { val: values[i], left: null, right: null }
      queue.push(node.left)
    }
    i++
    if (i < values.length && values[i] !== null) {
      node.right = { val: values[i], left: null, right: null }
      queue.push(node.right)
    }
    i++
  }
  return root
}

test('seeded random trees up to 31 nodes match the oracle after a serialise and parse round trip', () => {
  const random = seeded(543)
  for (let trial = 0; trial < 200; trial++) {
    const n = 1 + Math.floor(random() * 31)
    const root = randomTree(random, n)
    const values = serialize(root)
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.equal(run.result, oracle(root), `trial ${trial} ${JSON.stringify(values)}`)
  }
})

test('rejects malformed input, official violations and the visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[null,1]'), /root cannot be null/)
  assert.throws(() => parseInput('[101]'), /-100 to 100/)
  assert.throws(() => parseInput('[1.5]'), /-100 to 100/)
  assert.throws(() => parseInput(JSON.stringify(Array(32).fill(1))), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the diameter', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [...PRESETS, [], [1, 2]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(values))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best, run.result)
  }
})

test('layout covers every node once, with in-order positions inside the canvas', () => {
  for (const values of PRESETS) {
    const nodes = layoutTree(values)
    assert.equal(nodes.length, values.filter(v => v !== null).length)
    for (const node of nodes) assert.ok(node.x > 0 && node.x < 1)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3,4,5]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const random = seeded(9)
  const roots = [...PRESETS.map(oracleFromValues)]
  for (let i = 0; i < 25; i++) roots.push(randomTree(random, 1 + Math.floor(random() * 20)))
  const inputs = [...PRESETS, ...roots.slice(PRESETS.length).map(serialize)]
  const script = `import json, sys
from collections import deque
${python}

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(vals):
    if not vals or vals[0] is None:
        return None
    root = TreeNode(vals[0])
    queue = deque([root])
    i = 1
    while queue and i < len(vals):
        node = queue.popleft()
        if i < len(vals) and vals[i] is not None:
            node.left = TreeNode(vals[i])
            queue.append(node.left)
        i += 1
        if i < len(vals) and vals[i] is not None:
            node.right = TreeNode(vals[i])
            queue.append(node.right)
        i += 1
    return root

print(json.dumps([Solution().diameterOfBinaryTree(build(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  const expected = [...PRESETS.map(values => oracle(oracleFromValues(values))), ...roots.slice(PRESETS.length).map(oracle)]
  expected.forEach((value, index) => assert.equal(results[index], value, `case ${index}`))
})
