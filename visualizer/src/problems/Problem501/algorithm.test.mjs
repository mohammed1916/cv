import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, code, python, pythonLineMap, parseInput, buildTrace } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/find-mode-bst.js'

// Independent oracle: count the non-null entries of the level-order array directly, without building a tree.
function oracle(values) {
  const counts = new Map()
  for (const value of values) if (value !== null) counts.set(value, (counts.get(value) ?? 0) + 1)
  const top = Math.max(0, ...counts.values())
  return [...counts.entries()].filter(([, count]) => count === top).map(([value]) => value).sort((a, b) => a - b)
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

// Builds a random BST with the duplicate rule (equal values go left) and serializes it level by level.
function randomTree(random, size) {
  const inserted = []
  let root = null
  for (let i = 0; i < size; i++) {
    const value = Math.floor(random() * 7) - 3
    inserted.push(value)
    const node = { val: value, left: null, right: null }
    if (!root) { root = node; continue }
    let current = root
    for (;;) {
      if (value <= current.val) {
        if (!current.left) { current.left = node; break }
        current = current.left
      } else {
        if (!current.right) { current.right = node; break }
        current = current.right
      }
    }
  }
  const out = []
  const queue = [root]
  while (queue.length > 0) {
    const node = queue.shift()
    if (node === null) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length > 0 && out.at(-1) === null) out.pop()
  return { values: out, inserted }
}

test('authored presets match the array-count oracle', () => {
  for (const preset of presets) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(preset.tree))).result, oracle(preset.tree), preset.label)
  }
})

test('random binary search trees match the array-count oracle', () => {
  const random = seeded(501)
  for (let trial = 0; trial < 300; trial++) {
    const size = 1 + Math.floor(random() * 12)
    const { values, inserted } = randomTree(random, size)
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(values))).result, oracle(values), JSON.stringify(values))
    assert.deepEqual(oracle(values), oracle(inserted.map(v => v)), 'oracle sees every inserted value')
  }
})

test('rejects malformed trees, invalid BST order and values that are not attached', () => {
  assert.throws(() => parseInput('nope'), /level-order JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('[]'), /at least one node/)
  assert.throws(() => parseInput('[null,1]'), /root cannot be null/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[1,2]'), /not a binary search tree/)
  assert.throws(() => parseInput('[5,3,4]'), /not a binary search tree/)
  assert.throws(() => parseInput('[1,null,2,null,null,3]'), /not attached/)
  assert.throws(() => parseInput(JSON.stringify(Array(10001).fill(0))), /10\^4 nodes/)
})

test('every frame uses a known phase, a real pseudocode line, and a count snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.tree))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
    // A count recorded in an earlier frame never exceeds the same value's later count.
    run.frames.forEach((frame, index) => {
      for (const [value, count] of Object.entries(frame.count)) {
        assert.ok(count <= (last.count[value] ?? 0), `frame ${index} value ${value}`)
      }
    })
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const preset = presets[0]
  const used = new Set(buildTrace(parseInput(JSON.stringify(preset.tree))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const random = seeded(3)
  const trees = presets.map(preset => preset.tree)
  for (let trial = 0; trial < 40; trial++) trees.push(randomTree(random, 1 + Math.floor(random() * 10)).values)
  const driver = `
import json, sys
from collections import deque
${python}

def build(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = deque([root])
    i = 1
    while queue and i < len(values):
        node = queue.popleft()
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1
    return root

print(json.dumps([find_mode(build(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', driver, JSON.stringify(trees)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  trees.forEach((values, index) => assert.deepEqual(results[index], oracle(values), JSON.stringify(values)))
})
