import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, buildTree, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: from every node, walk every downward path and count sums equal to the target.
function oracle(levels, target) {
  const root = buildTree(levels)
  let total = 0
  const downward = (node, sum) => {
    if (!node) return
    if (sum + node.val === target) total++
    downward(node.left, sum + node.val)
    downward(node.right, sum + node.val)
  }
  const visitAll = node => {
    if (!node) return
    downward(node, 0)
    visitAll(node.left)
    visitAll(node.right)
  }
  visitAll(root)
  return total
}

const CASES = [
  { tree: [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], target: 8 },
  { tree: [6, 3, -2, 1, 5, 4, 7, 2, null, -1, 3], target: 6 },
  { tree: [0, 0, 0, 0, 0, 0, 0], target: 0 },
  { tree: [-4, -2, 3, -5, 1, -6, 2], target: -6 },
  { tree: [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41], target: 999 },
  { tree: [17], target: 17 },
  { tree: [1, null, 1, null, 1, null, 1], target: 2 },
]

// Deterministic random level-order arrays with small values, so many sums collide.
function randomTrees(count) {
  let seed = 11
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648)
  const trees = []
  for (let round = 0; round < count; round++) {
    const length = 1 + (next() % 12)
    const tree = [(next() % 7) - 3]
    for (let i = 1; i < length; i++) tree.push(next() % 4 === 0 ? null : (next() % 7) - 3)
    trees.push({ tree, target: (next() % 7) - 3 })
  }
  return trees
}

test('prefix-sum answers match the all-downward-paths oracle on fixed and random trees', () => {
  for (const { tree, target } of [...CASES, ...randomTrees(150)]) {
    const run = buildTrace(parseInput(JSON.stringify({ tree, target })))
    assert.equal(run.result, oracle(tree, target), JSON.stringify({ tree, target }))
  }
})

test('rejects malformed input and violations of the official constraints', () => {
  assert.throws(() => parseInput('nope'), /JSON object/)
  assert.throws(() => parseInput('{"tree":[]}'), /target/)
  assert.throws(() => parseInput('{"tree":[null,1],"target":1}'), /root/)
  assert.throws(() => parseInput('{"tree":[1],"target":1001}'), /-1000 to 1000/)
  assert.throws(() => parseInput(JSON.stringify({ tree: Array(1001).fill(1), target: 1 })), /at most 1000/)
})

test('frames name known phases and existing pseudocode lines, and end with the total', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { tree, target } of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ tree, target }))))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.equal(run.frames.at(-1).answer, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(CASES[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const trees = [...CASES, ...randomTrees(40)]
  const script = `${python}
import json, sys
from collections import deque
class Node:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None
def build(levels):
    if not levels or levels[0] is None:
        return None
    nodes = [None if v is None else Node(v) for v in levels]
    queue = deque([nodes[0]])
    nxt = 1
    while queue:
        node = queue.popleft()
        if nxt < len(nodes):
            node.left = nodes[nxt]; nxt += 1
            if node.left: queue.append(node.left)
        if nxt < len(nodes):
            node.right = nodes[nxt]; nxt += 1
            if node.right: queue.append(node.right)
    return nodes[0]
cases = json.loads(sys.argv[1])
print(json.dumps([path_sum(build(c['tree']), c['target']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(trees)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  trees.forEach(({ tree, target }, index) => assert.equal(results[index], oracle(tree, target), JSON.stringify({ tree, target })))
})
