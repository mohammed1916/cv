import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: depth-first search that keeps the first node found at each new
// maximum depth. Left-first order means that node is the leftmost of the deepest level.
function oracleFromTree(root) {
  if (!root) return null
  let best = { depth: -1, value: null }
  const dfs = (node, depth) => {
    if (!node) return
    if (depth > best.depth) best = { depth, value: node.val }
    dfs(node.left, depth + 1)
    dfs(node.right, depth + 1)
  }
  dfs(root, 0)
  return best.value
}

// Test-only tree builder, written independently of the module: reads the array with a cursor.
function treeFromLevelOrder(arr) {
  if (arr.length === 0 || arr[0] === null) return null
  const root = { val: arr[0], left: null, right: null }
  const queue = [root]
  let i = 1
  while (queue.length && i < arr.length) {
    const node = queue.shift()
    if (i < arr.length && arr[i] !== null) { node.left = { val: arr[i], left: null, right: null }; queue.push(node.left) }
    i++
    if (i < arr.length && arr[i] !== null) { node.right = { val: arr[i], left: null, right: null }; queue.push(node.right) }
    i++
  }
  return root
}

// Deterministic pseudo-random generator so the generated trees are reproducible.
function makeRng(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

// Random tree with up to `limit` nodes, serialized in LeetCode level-order form.
function randomArray(rng, limit) {
  const root = { val: Math.floor(rng() * 100) - 50, left: null, right: null }
  const queue = [root]
  let count = 1
  while (queue.length && count < limit) {
    const node = queue.shift()
    if (rng() < 0.6 && count < limit) { node.left = { val: Math.floor(rng() * 100) - 50, left: null, right: null }; queue.push(node.left); count++ }
    if (rng() < 0.6 && count < limit) { node.right = { val: Math.floor(rng() * 100) - 50, left: null, right: null }; queue.push(node.right); count++ }
  }
  const arr = []
  const level = [root]
  while (level.length) {
    const node = level.shift()
    if (node === null) { arr.push(null); continue }
    arr.push(node.val)
    level.push(node.left ?? null, node.right ?? null)
  }
  while (arr.length && arr.at(-1) === null) arr.pop()
  return arr
}

const PRESETS = [
  [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41],
  [18, 7, 29, null, 12, 24, null, 10, null, null, 26],
  [19, 14, null, 9, null, 4],
  [23],
]

test('preset trees match the depth-first oracle', () => {
  for (const arr of PRESETS) {
    assert.equal(buildTrace(parseInput(JSON.stringify(arr))).result, oracleFromTree(treeFromLevelOrder(arr)), JSON.stringify(arr))
  }
})

test('random level-order trees match the oracle', () => {
  const rng = makeRng(513)
  for (let trial = 0; trial < 200; trial++) {
    // 15 nodes serialize to at most 1 + 2 * 15 = 31 entries, the visual limit.
    const arr = randomArray(rng, 15)
    const run = buildTrace(parseInput(JSON.stringify(arr)))
    assert.equal(run.result, oracleFromTree(treeFromLevelOrder(arr)), JSON.stringify(arr))
  }
})

test('rejects null roots, stray values and oversize visual input', () => {
  assert.throws(() => parseInput('[null]'), /root must be a value/)
  assert.throws(() => parseInput('[1,null,null,2]'), /no parent/)
  assert.throws(() => parseInput('[1.5]'), /integer or null/)
  assert.throws(() => parseInput(JSON.stringify(new Array(32).fill(1))), /at most 31/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const arr of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(arr))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the presets', () => {
  const script = `${python}
import json, sys
from collections import deque
def build(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    queue = deque([root])
    i = 1
    while queue and i < len(arr):
        node = queue.popleft()
        if i < len(arr) and arr[i] is not None:
            node.left = TreeNode(arr[i]); queue.append(node.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            node.right = TreeNode(arr[i]); queue.append(node.right)
        i += 1
    return root
print(json.dumps([find_bottom_left_value(build(a)) for a in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PRESETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const values = JSON.parse(out)
  PRESETS.forEach((arr, index) => assert.equal(values[index], oracleFromTree(treeFromLevelOrder(arr)), JSON.stringify(arr)))
})
