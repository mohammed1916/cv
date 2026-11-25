import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/convert-bst-to-greater-tree.js'

// Independent oracle: sort the keys, then each key becomes the sum of itself and every larger key.
// It never walks the tree, so it does not share the solver's traversal.
function oracle(values) {
  const keys = values.filter(value => value !== null)
  const mapped = values.map(value => (value === null ? null : keys.filter(other => other >= value).reduce((sum, other) => sum + other, 0)))
  while (mapped.length > 0 && mapped.at(-1) === null) mapped.pop()
  return mapped
}

function makeRng(seed) {
  let x = seed
  return () => {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    return x / 0x7fffffff
  }
}

// Random valid BST: insert distinct keys in random order, then write them in LeetCode level order.
function randomBstLevelOrder(rng) {
  const keys = [...new Set(Array.from({ length: Math.floor(rng() * 12) }, () => Math.floor(rng() * 101) - 50))]
  let root = null
  for (const key of keys) {
    const insert = node => {
      if (node === null) return { key, left: null, right: null }
      if (key < node.key) node.left = insert(node.left)
      else node.right = insert(node.right)
      return node
    }
    root = insert(root)
  }
  if (root === null) return []
  const out = [root.key]
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    for (const child of [queue[head].left, queue[head].right]) {
      if (child === null) out.push(null)
      else {
        out.push(child.key)
        queue.push(child)
      }
    }
  }
  while (out.at(-1) === null) out.pop()
  return out
}

test('reverse in-order accumulation matches the sorted-suffix oracle on presets and random trees', () => {
  const rng = makeRng(538)
  const cases = presets.map(preset => preset.root)
  for (let k = 0; k < 400; k++) cases.push(randomBstLevelOrder(rng))
  for (const values of cases) {
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.deepEqual(run.result, oracle(values), JSON.stringify(values))
  }
})

test('the empty tree and a single node are handled', () => {
  assert.deepEqual(buildTrace(parseInput('[]')).result, [])
  assert.deepEqual(buildTrace(parseInput('[7]')).result, [7])
})

test('rejects non-BST inputs, duplicates, malformed level order and official-range violations', () => {
  assert.throws(() => parseInput('[2,3,1]'), /Not a binary search tree/)
  assert.throws(() => parseInput('[2,2]'), /unique values/)
  assert.throws(() => parseInput('{"root":1}'), /as an array/)
  assert.throws(() => parseInput('[null,1]'), /cannot be null/)
  assert.throws(() => parseInput('[1,null,null,2]'), /malformed/)
  assert.throws(() => parseInput('[10001]'), /-10\^4 to 10\^4/)
  assert.throws(() => parseInput('[1.5]'), /-10\^4 to 10\^4/)
  assert.throws(() => parseInput('[5,'), /JSON array/)
})

test('frames name known phases and pseudocode lines, and every node value is either original or final', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const values = preset.root
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(values))))
    const final = run.frames.at(-1).nodes
    assert.equal(run.frames.at(-1).phase, 'done')
    run.frames.forEach((frame, index) => {
      for (const node of frame.nodes) {
        const last = final.find(other => other.id === node.id)
        if (frame.visited.includes(node.id)) assert.equal(node.value, last.value, `frame ${index} node ${node.id}`)
        else assert.equal(node.value, node.original, `frame ${index} node ${node.id} changed early`)
      }
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[5,2,13]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const rng = makeRng(5)
  const cases = presets.map(preset => preset.root)
  for (let k = 0; k < 60; k++) cases.push(randomBstLevelOrder(rng))
  const script = `${python}
import json, sys
from collections import deque
def build(values):
    if not values:
        return None
    root = TreeNode(values[0])
    queue = deque([root])
    i = 1
    while queue:
        node = queue.popleft()
        for side in ('left', 'right'):
            if i < len(values):
                value = values[i]
                i += 1
                if value is not None:
                    child = TreeNode(value)
                    setattr(node, side, child)
                    queue.append(child)
    return root
def encode(root):
    if root is None:
        return []
    out = [root.val]
    queue = deque([root])
    while queue:
        node = queue.popleft()
        for child in (node.left, node.right):
            if child is None:
                out.append(None)
            else:
                out.append(child.val)
                queue.append(child)
    while out and out[-1] is None:
        out.pop()
    return out
cases = json.loads(sys.argv[1])
print(json.dumps([encode(bstToGst(build(values))) for values in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((values, index) => assert.deepEqual(results[index], oracle(values), JSON.stringify(values)))
})
