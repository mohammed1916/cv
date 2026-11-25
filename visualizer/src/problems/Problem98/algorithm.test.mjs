import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a binary tree is a valid BST exactly when its in-order values strictly increase.
// The generator keeps its own tree objects, so the oracle never reads the solver's structures.
function inorderOf(node, out = []) {
  if (!node) return out
  inorderOf(node.left, out)
  out.push(node.value)
  inorderOf(node.right, out)
  return out
}
function oracle(tree) {
  const values = inorderOf(tree)
  return values.every((value, index) => index === 0 || values[index - 1] < value)
}

// Serialises a generator tree to a LeetCode-style level-order array with nulls, trailing nulls trimmed.
function toLevelArray(tree) {
  const out = []
  const queue = [tree]
  while (queue.length) {
    const node = queue.shift()
    if (!node) { out.push(null); continue }
    out.push(node.value)
    queue.push(node.left, node.right)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

let seed = 98
const rand = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % m }

// Random tree with up to `size` nodes. Some trees get one value swapped so that they are sometimes invalid.
function randomCase(size) {
  const values = Array.from({ length: size }, (_, i) => i * 3 - 9 + rand(3))
  const shuffled = [...new Set(values)]
  for (let i = shuffled.length - 1; i > 0; i--) { const j = rand(i + 1); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]] }
  // Build a tree by splitting shuffled values at random positions (values may be out of BST order).
  const make = list => {
    if (!list.length) return null
    const [head, ...rest] = list
    const cut = rand(rest.length + 1)
    return { value: head, left: make(rest.slice(0, cut)), right: make(rest.slice(cut)) }
  }
  const tree = make(shuffled)
  return tree
}

// For a randomly built tree, the "valid" version is the same shape with sorted in-order values.
function sortedVersion(tree) {
  const sorted = inorderOf(tree).sort((a, b) => a - b)
  let index = 0
  const fill = node => {
    if (!node) return null
    const left = fill(node.left)
    const value = sorted[index++]
    return { value, left, right: fill(node.right) }
  }
  return fill(tree)
}

const hasPython = spawnSync('python3', ['--version']).status === 0

test('random trees agree with the in-order oracle, both valid and invalid', () => {
  for (let t = 0; t < 300; t++) {
    const raw = randomCase(1 + rand(12))
    const tree = t % 2 === 0 ? raw : sortedVersion(raw)
    const arr = toLevelArray(tree)
    // buildTrace is called directly: random trees may exceed the visual limit that parseInput enforces.
    assert.equal(buildTrace(arr).result, oracle(tree), `arr=${JSON.stringify(arr)}`)
  }
})

test('authored presets agree with the oracle', () => {
  const presets = [
    [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41],
    [20, 10, 30, 5, 25, 24, 35],
    [8, 4, 12, null, 8],
    [-5, -12, 3, -18, -8, 0, 7],
    [17],
  ]
  const expected = [true, false, false, true, true]
  presets.forEach((arr, index) => {
    assert.equal(buildTrace(parseInput(JSON.stringify(arr))).result, expected[index], `preset ${index}`)
  })
})

test('the strict bound catches a duplicate and an ancestor violation', () => {
  assert.equal(buildTrace([8, 4, 12, null, 8]).result, false)
  assert.equal(buildTrace([5, 1, 4, null, null, 3, 6]).result, false)
})

test('parser validates structure and reports visual limits', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[]'), /first entry/)
  assert.throws(() => parseInput('[null,1]'), /first entry/)
  assert.throws(() => parseInput('[1,2.5]'), /integers/)
  assert.throws(() => parseInput('[1,null,null,6]'), /after the tree is already complete/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 40 }, () => 1))), /Visual limit/)
})

test('frames name known phases and existing lines; the last frame is done with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const arr of [[2, 1, 3], [5, 1, 4, null, null, 3, 6], [17]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(arr))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([18, 7, 29, 3, 12, 24, 35]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', { skip: !hasPython }, () => {
  const cases = []
  for (let t = 0; t < 120; t++) {
    const raw = randomCase(1 + rand(10))
    const tree = t % 2 === 0 ? raw : sortedVersion(raw)
    cases.push({ arr: toLevelArray(tree), valid: oracle(tree) })
  }
  const script = `${python}
from collections import deque
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right
def build(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0]); queue = deque([root]); k = 1
    while queue and k < len(arr):
        node = queue.popleft()
        if k < len(arr) and arr[k] is not None:
            node.left = TreeNode(arr[k]); queue.append(node.left)
        k += 1
        if k < len(arr) and arr[k] is not None:
            node.right = TreeNode(arr[k]); queue.append(node.right)
        k += 1
    return root
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([is_valid_bst(build(c)) for c in cases]))`
  const out = spawnSync('python3', ['-c', script, JSON.stringify(cases.map(c => c.arr))], { encoding: 'utf8' })
  assert.equal(out.status, 0, out.stderr)
  const results = JSON.parse(out.stdout)
  cases.forEach((c, index) => assert.equal(results[index], c.valid, `case ${index} ${JSON.stringify(c.arr)}`))
})
