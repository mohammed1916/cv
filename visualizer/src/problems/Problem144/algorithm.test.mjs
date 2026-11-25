import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: fill children in level order (each present node takes the next two entries),
// then traverse recursively.
function oracle(values) {
  if (!values.length || values[0] === null) return []
  const left = new Map()
  const right = new Map()
  const queue = [0]
  let next = 1
  for (let head = 0; head < queue.length; head++) {
    const slot = queue[head]
    if (next < values.length) {
      if (values[next] !== null) { left.set(slot, next); queue.push(next) }
      next++
    }
    if (next < values.length) {
      if (values[next] !== null) { right.set(slot, next); queue.push(next) }
      next++
    }
  }
  const out = []
  const walk = slot => {
    if (slot === undefined) return
    out.push(values[slot])
    walk(left.get(slot))
    walk(right.get(slot))
  }
  walk(0)
  return out
}

function rng(seed) {
  let s = seed
  return n => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return (s >> 16) % n
  }
}

test('a small tree is visited root, then left subtree, then right', () => {
  assert.deepEqual(buildTrace([5, 3, 8, 1, 4, null, 9]).result, [5, 3, 1, 4, 8, 9])
})

test('chains, a single root and an empty tree', () => {
  assert.deepEqual(buildTrace([1, null, 2, null, 3]).result, [1, 2, 3])
  assert.deepEqual(buildTrace([7]).result, [7])
  assert.deepEqual(buildTrace([]).result, [])
})

test('random level-order trees match the recursive oracle', () => {
  const rnd = rng(144)
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + rnd(31)
    const values = Array.from({ length }, (_, i) => (i === 0 || rnd(3) > 0 ? rnd(199) - 99 : null))
    values[0] = rnd(199) - 99
    assert.deepEqual(buildTrace(values).result, oracle(values), JSON.stringify(values))
  }
})

test('rejects malformed input and this view\'s limits', () => {
  assert.throws(() => parseInput('[null, 1]'), /root/)
  assert.throws(() => parseInput('[1,"2"]'), /integers/)
  assert.throws(() => parseInput('[100]'), /-99 to 99/)
  assert.throws(() => parseInput(JSON.stringify(Array(32).fill(1))), /up to 31/)
  assert.throws(() => parseInput('[1,'), /level order/)
})

test('frames use known phases, existing lines and end with the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[], [7], [5, 3, 8, 1, 4, null, 9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(values))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).output, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[], [23], [5, 3, 8, 1, 4, null, 9], [1, null, 2, null, 3], [19, 14, null, 9, null, 4], [7, 7, 7, null, 7, 7, null]]
  const harness = `${python}
def from_level_order(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue, i = [root], 1
    while queue and i < len(values):
        node = queue.pop(0)
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i]); queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i]); queue.append(node.right)
        i += 1
    return root
import json, sys
print(json.dumps([preorder_traversal(from_level_order(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => assert.deepEqual(results[index], oracle(values), `case ${index}`))
})
