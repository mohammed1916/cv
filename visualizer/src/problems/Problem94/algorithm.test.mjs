import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

// Random tree as nested objects. The oracle reads its inorder by plain recursion.
function randomTree(random, size) {
  let budget = size
  const make = () => {
    if (budget <= 0 || random() < 0.2) return null
    budget--
    const value = Math.floor(random() * 201) - 100
    return { value, left: make(), right: make() }
  }
  return make()
}

function oracleInorder(node) {
  if (!node) return []
  return [...oracleInorder(node.left), node.value, ...oracleInorder(node.right)]
}

// Serialise to the level-order array with null gaps, trailing nulls removed.
function toLevelArray(root) {
  if (!root) return []
  const out = []
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (node === null) { out.push(null); continue }
    out.push(node.value)
    queue.push(node.left, node.right)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

test('random trees: the traversal matches the recursive inorder oracle', () => {
  const random = seeded(94)
  for (let trial = 0; trial < 300; trial++) {
    const tree = randomTree(random, 1 + Math.floor(random() * 25))
    const values = toLevelArray(tree)
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.deepEqual(run.result, oracleInorder(tree), JSON.stringify(values))
  }
})

test('presets and fixed shapes', () => {
  assert.deepEqual(buildTrace(parseInput('[]')).result, [])
  assert.deepEqual(buildTrace(parseInput('[23]')).result, [23])
  // A left chain: 19 -> 14 -> 9 -> 4 (left only), inorder is reversed depth order.
  assert.deepEqual(buildTrace(parseInput('[19,14,null,9,null,4]')).result, [4, 9, 14, 19])
})

test('rejects malformed input, null roots and out-of-range values', () => {
  assert.throws(() => parseInput('nope'), /level order/)
  assert.throws(() => parseInput('{"a":1}'), /must be a JSON array/)
  assert.throws(() => parseInput('[null, 1]'), /cannot be null/)
  assert.throws(() => parseInput('[101]'), /-100 to 100/)
})

test('frames name known phases and lines; the final frame has an empty stack and the full result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[1]', '[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.stackIds, [])
    assert.deepEqual(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[18,7,29,3,12]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random trees', () => {
  const random = seeded(7)
  const cases = []
  for (let trial = 0; trial < 40; trial++) {
    const tree = randomTree(random, 1 + Math.floor(random() * 20))
    cases.push({ values: toLevelArray(tree), expected: oracleInorder(tree) })
  }
  const script = `${python}
import json,sys
from collections import deque
def build(values):
    if not values or values[0] is None:
        return None
    nodes = [TreeNode(v) if v is not None else None for v in values]
    root = nodes[0]
    queue = deque([root])
    i = 1
    while queue and i < len(values):
        node = queue.popleft()
        if i < len(values):
            node.left = nodes[i]
            if nodes[i] is not None:
                queue.append(nodes[i])
            i += 1
        if i < len(values):
            node.right = nodes[i]
            if nodes[i] is not None:
                queue.append(nodes[i])
            i += 1
    return root
cases = json.loads(sys.argv[1])
print(json.dumps([Solution().inorderTraversal(build(c["values"])) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], c.expected, JSON.stringify(c.values)))
})
