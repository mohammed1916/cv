import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: fill children in level order, then traverse recursively left, right, root.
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
    walk(left.get(slot))
    walk(right.get(slot))
    out.push(values[slot])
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

test('a small tree is visited left, right, then root', () => {
  assert.deepEqual(buildTrace([1, 2, 3]).result, [2, 3, 1])
  assert.deepEqual(buildTrace([5, 3, 8, 1, 4, null, 9]).result, [1, 4, 3, 9, 8, 5])
})

test('chains, a single root and an empty tree', () => {
  assert.deepEqual(buildTrace([1, null, 2, null, 3]).result, [3, 2, 1])
  assert.deepEqual(buildTrace([7]).result, [7])
  assert.deepEqual(buildTrace([]).result, [])
})

test('random level-order trees match the recursive oracle', () => {
  const rnd = rng(145)
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + rnd(30)
    const values = Array.from({ length }, (_, i) => (i === 0 || rnd(3) > 0 ? rnd(201) - 100 : null))
    values[0] = rnd(201) - 100
    assert.deepEqual(buildTrace(values).result, oracle(values), JSON.stringify(values))
  }
})

test('rejects malformed input and this view\'s limits', () => {
  assert.throws(() => parseInput('[null, 1]'), /root/)
  assert.throws(() => parseInput('[1,"2"]'), /integers/)
  assert.throws(() => parseInput('[101]'), /-100 to 100/)
  assert.throws(() => parseInput(JSON.stringify(Array(31).fill(1))), /up to 30/)
  assert.throws(() => parseInput('[1,null,null,2]'), /no parent/)
})

test('frames use known phases, existing lines and end with the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[], [9], [5, 3, 8, 1, 4, null, 9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(values))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).output, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[], [23], [5, 3, 8, 1, 4, null, 9], [1, null, 2, null, 3], [19, 14, null, 9, null, 4], [3, 3, 3, 3, null, null, 3]]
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
print(json.dumps([postorder_traversal(from_level_order(v)) for v in json.loads(sys.argv[1])]))`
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
