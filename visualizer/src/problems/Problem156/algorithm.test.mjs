import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the recursive formulation. The left child becomes the root of the
// flipped subtree, its left becomes the old right, and it points back to the old node.
function buildOracleTree(values) {
  if (values.length === 0 || values[0] === null) return null
  const nodes = values.map((v, id) => (v === null ? null : { val: v, left: null, right: null, id }))
  let next = 1
  for (let i = 0; i < values.length; i++) {
    const node = nodes[i]
    if (!node) continue
    node.left = next < values.length ? nodes[next++] : null
    node.right = next < values.length ? nodes[next++] : null
  }
  return nodes[0]
}

function flipRecursive(node) {
  if (!node || !node.left) return node
  const newRoot = flipRecursive(node.left)
  node.left.left = node.right
  node.left.right = node
  node.left = null
  node.right = null
  return newRoot
}

function levelOrder(root) {
  if (!root) return []
  const out = []
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (!node) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}

const oracle = values => levelOrder(flipRecursive(buildOracleTree(values)))

test('hand-checked trees flip as expected', () => {
  assert.deepEqual(buildTrace(parseInput('[1,2,3]')).result, [2, 3, 1])
  assert.deepEqual(buildTrace(parseInput('[17]')).result, [17])
  assert.deepEqual(buildTrace(parseInput('[9,6,null,3]')).result, oracle([9, 6, null, 3]))
})

test('the iterative trace matches the recursive oracle on valid and general trees', () => {
  const samples = [
    [8, 4, 12, 2, 6, null, null, 1, 3],
    [9, 5, 13],
    [9, 6, null, 3],
    [99, -99, 98, -98, 97],
    [4, -3, 5, null, null, -6, 7],
  ]
  for (const values of samples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(values))).result, oracle(values), JSON.stringify(values))
  }
})

test('frames follow the pointer phases and end at the new root', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[1,2,3,4,5]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  const turns = run.frames.filter(frame => frame.phase === 'advance').length
  assert.equal(turns, 3) // one advance for each node on the left spine: 1, 2 and 4
})

test('rejects malformed input and structural violations', () => {
  assert.throws(() => parseInput('nope'), /level order/)
  assert.throws(() => parseInput('[null,1]'), /root and must be an integer/)
  assert.throws(() => parseInput('[1,null,2]'), /left sibling/)
  assert.throws(() => parseInput('[1,2.5]'), /integers or null/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 64 }, (_, i) => i))), /Visual limit/)
})

test('Python solution agrees with the recursive oracle', () => {
  const inputs = [[1, 2, 3], [17], [9, 6, null, 3], [8, 4, 12, 2, 6, null, null, 1, 3], [4, -3, 5, null, null, -6, 7]]
  const script = `${python}
import json, sys
from collections import deque
class TreeNode:
    def __init__(self, val):
        self.val = val; self.left = None; self.right = None
def build(values):
    if not values or values[0] is None: return None
    nodes = [None if v is None else TreeNode(v) for v in values]
    nxt = 1
    for i, node in enumerate(nodes):
        if node is None: continue
        if nxt < len(nodes): node.left = nodes[nxt]; nxt += 1
        if nxt < len(nodes): node.right = nodes[nxt]; nxt += 1
    return nodes[0]
def serialize(root):
    out, queue = [], deque([root]) if root else deque()
    while queue:
        node = queue.popleft()
        if node is None: out.append(None); continue
        out.append(node.val); queue.append(node.left); queue.append(node.right)
    while out and out[-1] is None: out.pop()
    return out
print(json.dumps([serialize(upside_down(build(v))) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
