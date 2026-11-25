import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the generator builds a valid BST and serialises it. Swapping two node values and
// then recovering must give back exactly that serialised tree.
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

let seed = 99
const rand = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % m }

// Random sorted distinct values, then a random BST shape with those values in order.
function randomBST(size) {
  const set = new Set()
  while (set.size < size) set.add(rand(200) - 100)
  const sorted = [...set].sort((a, b) => a - b)
  // Random shape: pick a random root, recurse on each side (in-order values remain sorted).
  const make = (lo, hi) => {
    if (lo > hi) return null
    const mid = lo + rand(hi - lo + 1)
    return { value: sorted[mid], left: make(lo, mid - 1), right: make(mid + 1, hi) }
  }
  return make(0, sorted.length - 1)
}

const hasPython = spawnSync('python3', ['--version']).status === 0

test('swapping two node values in a random BST is undone exactly', () => {
  for (let t = 0; t < 300; t++) {
    const tree = randomBST(2 + rand(10))
    const original = toLevelArray(tree)
    const positions = original.map((value, index) => (value === null ? -1 : index)).filter(index => index >= 0)
    const a = positions[rand(positions.length)]
    let b = positions[rand(positions.length)]
    while (b === a) b = positions[rand(positions.length)]
    const broken = original.slice()
    ;[broken[a], broken[b]] = [broken[b], broken[a]]
    if (broken.every((value, index) => value === original[index])) continue
    const run = buildTrace(broken)
    assert.deepEqual(run.result, original, `original=${JSON.stringify(original)} broken=${JSON.stringify(broken)}`)
  }
})

test('authored presets recover to the hand-checked trees', () => {
  // Each preset swaps two values of the same valid tree, so all three recover to one expected level-order array.
  const expected = [18, 7, 29, 3, 12, 24, 35]
  assert.deepEqual(buildTrace([18, 29, 7, 3, 12, 24, 35]).result, expected)
  assert.deepEqual(buildTrace([12, 7, 29, 3, 18, 24, 35]).result, expected)
  assert.deepEqual(buildTrace([3, 7, 29, 18, 12, 24, 35]).result, expected)
  // Two-node reversal: root 4 with left child 9 has in-order 9, 4, so the swap gives root 9 with left child 4.
  assert.deepEqual(buildTrace([4, 9]).result, [9, 4])
})

test('parser rejects inputs that cannot contain a swap', () => {
  assert.throws(() => parseInput('[1]'), /at least two nodes/)
  assert.throws(() => parseInput('[1,1]'), /distinct/)
  assert.throws(() => parseInput('[2,1,3]'), /already sorted/)
  assert.throws(() => parseInput('[1,null,null,6,2]'), /after the tree is already complete/)
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 40 }, (_, i) => i + 1))), /Visual limit/)
  assert.deepEqual(parseInput('[4,9]'), [4, 9])
})

test('frames name known phases and existing lines; the last frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const arr of [[4, 9], [18, 29, 7, 3, 12, 24, 35], [12, 7, 29, 3, 18, 24, 35]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(arr))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.ok(run.frames.some(frame => frame.phase === 'swap'))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([18, 29, 7, 3, 12, 24, 35]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution restores the tree to the sorted serialisation', { skip: !hasPython }, () => {
  const cases = []
  for (let t = 0; t < 60; t++) {
    const tree = randomBST(2 + rand(9))
    const original = toLevelArray(tree)
    const positions = original.map((value, index) => (value === null ? -1 : index)).filter(index => index >= 0)
    const a = positions[rand(positions.length)]
    let b = positions[rand(positions.length)]
    while (b === a) b = positions[rand(positions.length)]
    const broken = original.slice()
    ;[broken[a], broken[b]] = [broken[b], broken[a]]
    cases.push({ broken, original })
  }
  const script = `${python}
from collections import deque
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right
def build(arr):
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
def serialise(root):
    out, queue = [], deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            out.append(None); continue
        out.append(node.val)
        queue.append(node.left); queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([serialise(recover_tree(build(c))) for c in cases]))`
  const out = spawnSync('python3', ['-c', script, JSON.stringify(cases.map(c => c.broken))], { encoding: 'utf8' })
  assert.equal(out.status, 0, out.stderr)
  const results = JSON.parse(out.stdout)
  cases.forEach((c, index) => assert.deepEqual(results[index], c.original, `case ${index}`))
})
