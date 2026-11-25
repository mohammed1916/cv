import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for every reachable node, find each child's subtree by breadth-first search
// over the level-order indices, then add |left sum - right sum| (an empty child sums to 0).
function oracle(values) {
  const n = values.length
  const present = i => i < n && values[i] !== null
  const subtreeSum = root => {
    if (!present(root)) return 0
    let sum = 0
    const queue = [root]
    while (queue.length) {
      const index = queue.shift()
      sum += values[index]
      for (const child of [2 * index + 1, 2 * index + 2]) if (present(child)) queue.push(child)
    }
    return sum
  }
  // Only entries reachable from the root through present parents belong to the tree.
  const reachable = []
  const queue = present(0) ? [0] : []
  while (queue.length) {
    const index = queue.shift()
    reachable.push(index)
    for (const child of [2 * index + 1, 2 * index + 2]) if (present(child)) queue.push(child)
  }
  let total = 0
  for (const i of reachable) total += Math.abs(subtreeSum(2 * i + 1) - subtreeSum(2 * i + 2))
  return total
}

// Deterministic pseudo-random trees (seeded), so failures reproduce.
function seededTrees(count, maxEntries) {
  let seed = 563
  const next = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  const trees = []
  for (let t = 0; t < count; t++) {
    const length = 1 + Math.floor(next() * maxEntries)
    const values = [Math.floor(next() * 41) - 20]
    for (let i = 1; i < length; i++) values.push(next() < 0.3 ? null : Math.floor(next() * 41) - 20)
    trees.push(values)
  }
  return trees
}

test('hand-checked example: [1,2,3] has tilt 1 at the root and 0 at the leaves', () => {
  assert.equal(buildTrace(parseInput('[1,2,3]')).result, 1)
  assert.equal(oracle([1, 2, 3]), 1)
})

test('empty tree and single node have total tilt 0', () => {
  assert.equal(buildTrace(parseInput('[]')).result, 0)
  assert.equal(buildTrace(parseInput('[23]')).result, 0)
})

test('seeded random trees match the independent oracle', () => {
  for (const values of seededTrees(300, 15)) {
    const run = buildTrace(values)
    assert.equal(run.result, oracle(values), `values=${JSON.stringify(values)}`)
  }
})

test('frames name known phases and existing pseudocode lines, and the final frame records the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[1]', '[1,2,3]', '[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.total, run.result)
  }
})

test('frame snapshots are independent copies that only grow over time', () => {
  const run = buildTrace(parseInput('[1,2,3,4,5]'))
  const sizes = run.frames.map(frame => Object.keys(frame.sums).length)
  sizes.forEach((size, index) => {
    if (index > 0) assert.ok(size >= sizes[index - 1], `frame ${index} lost a completed sum`)
  })
  assert.notEqual(run.frames[0].sums, run.frames.at(-1).sums)
  assert.equal(sizes.at(-1), 5)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput rejects malformed and out-of-range input', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[null,1]'), /root/)
  assert.throws(() => parseInput('[1001]'), /between -1000 and 1000/)
  assert.throws(() => parseInput('[1.5]'), /integers or null/)
  assert.throws(() => parseInput(JSON.stringify(Array(32).fill(1))), /Visual limit/)
})

test('Python solution agrees with the oracle (skipped when python3 is missing)', () => {
  const inputs = [...seededTrees(60, 15), [1, 2, 3], [], [5], [19, 14, null, 9, null, 4]]
  const harness = `${python}
import json, sys
from collections import deque
class TreeNode:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None
def build(values):
    if not values or values[0] is None:
        return None
    nodes = [TreeNode(v) if v is not None else None for v in values]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes):
            node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes):
            node.right = nodes[2 * i + 2]
    return nodes[0]
cases = json.loads(sys.argv[1])
print(json.dumps([Solution().findTilt(build(c)) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => assert.equal(results[index], oracle(values), `values=${JSON.stringify(values)}`))
})
