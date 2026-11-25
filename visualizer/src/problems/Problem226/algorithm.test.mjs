import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build plain objects from the level-order array, mirror them with an explicit
// stack (iteration, not recursion), then read the result back in level order.
function oracle(values) {
  if (values.length === 0) return []
  const root = { v: values[0], l: null, r: null }
  const queue = [root]
  let k = 1
  for (let h = 0; h < queue.length; h++) {
    const node = queue[h]
    for (const side of ['l', 'r']) {
      if (k < values.length) {
        const v = values[k++]
        if (v !== null) {
          node[side] = { v, l: null, r: null }
          queue.push(node[side])
        }
      }
    }
  }
  const stack = [root]
  while (stack.length > 0) {
    const node = stack.pop()
    if (!node) continue
    ;[node.l, node.r] = [node.r, node.l]
    stack.push(node.l, node.r)
  }
  const out = []
  const level = [root]
  for (let h = 0; h < level.length; h++) {
    const node = level[h]
    if (!node) { out.push(null); continue }
    out.push(node.v)
    level.push(node.l, node.r)
  }
  while (out.length > 0 && out[out.length - 1] === null) out.pop()
  return out
}

const trimmed = values => {
  const out = [...values]
  while (out.length > 0 && out[out.length - 1] === null) out.pop()
  return out
}

// Deterministic random trees, produced in the same consumption order the parser uses.
let seed = 4242
const rand = n => {
  seed = (seed * 1103515245 + 12345) % 2147483648
  return seed % n
}
function randomTree(maxNodes) {
  const values = [rand(201) - 100]
  let count = 1
  for (let h = 0; h < count; h++) {
    for (let side = 0; side < 2; side++) {
      if (count >= maxNodes || rand(3) === 0) values.push(null)
      else {
        values.push(rand(201) - 100)
        count++
      }
    }
  }
  return values
}

test('hand-checked trees: the mirror of [18, 7, 29, 3, 12] is [18, 29, 7, null, null, 12, 3]', () => {
  assert.deepEqual(buildTrace(parseInput('[18, 7, 29, 3, 12]')).result, [18, 29, 7, null, null, 12, 3])
  assert.deepEqual(buildTrace(parseInput('[19, 14, null, 9, null, 4]')).result, [19, null, 14, null, 9, null, 4])
  assert.deepEqual(buildTrace(parseInput('[23]')).result, [23])
  assert.deepEqual(buildTrace(parseInput('[]')).result, [])
})

test('hand-checked trees agree with the independent oracle', () => {
  for (const values of [[18, 7, 29, 3, 12], [19, 14, null, 9, null, 4], [23], []]) {
    assert.deepEqual(oracle(values), buildTrace(values).result, JSON.stringify(values))
  }
})

test('random trees of up to 100 nodes match the oracle', () => {
  for (let trial = 0; trial < 300; trial++) {
    const values = randomTree(1 + rand(100))
    const parsed = parseInput(JSON.stringify(values))
    assert.deepEqual(buildTrace(parsed).result, oracle(parsed), JSON.stringify(values))
  }
})

test('inverting twice restores the original tree', () => {
  for (let trial = 0; trial < 100; trial++) {
    const values = randomTree(1 + rand(60))
    const once = buildTrace(values).result
    assert.deepEqual(buildTrace(once).result, trimmed(values), JSON.stringify(values))
  }
})

test('rejects values outside -100..100, non-integers, null roots and too many nodes', () => {
  assert.throws(() => parseInput('[101]'), /-100 to 100/)
  assert.throws(() => parseInput('[1.5]'), /-100 to 100/)
  assert.throws(() => parseInput('[null, 1]'), /root/)
  assert.throws(() => parseInput('[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]x'), /level order|JSON/)
  assert.throws(() => parseInput('[1, null, null, 2]'), /left over/)
  assert.throws(() => parseInput('[' + Array.from({ length: 101 }, (_, i) => i % 100).join(',') + ']'), /at most 100/)
})

test('frames name known phases and existing pseudocode lines, and snapshots are independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[18, 7, 29, 3, 12]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  // Each frame keeps the tree as it was at that moment: the first swap changes only the root's children.
  const swapFrames = run.frames.filter(frame => frame.phase === 'swap')
  assert.equal(swapFrames.length, 5, 'one swap per non-null node')
  assert.deepEqual(run.frames[0].tree.map(node => [node.val, node.left, node.right]), [[18, 1, 2], [7, 3, 4], [29, null, null], [3, null, null], [12, null, null]])
  assert.notDeepEqual(swapFrames[0].tree[0], run.frames[0].tree[0])
  // The root swap makes node 29 (id 2) the left child, so it is visited first: 0, 2, 1, 4, 3.
  assert.deepEqual(run.frames.at(-1).swapped, [0, 2, 1, 4, 3])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[4, 2, 7, 1, 3, 6, 9]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and random trees', () => {
  const inputs = [[18, 7, 29, 3, 12], [19, 14, null, 9, null, 4], [23], []]
  for (let trial = 0; trial < 40; trial++) inputs.push(randomTree(1 + rand(40)))
  const script = [
    python,
    'import json, sys',
    'from collections import deque',
    'def build(values):',
    '    if not values:',
    '        return None',
    '    root = TreeNode(values[0])',
    '    queue = deque([root])',
    '    i = 1',
    '    while queue and i < len(values):',
    '        node = queue.popleft()',
    '        if i < len(values) and values[i] is not None:',
    '            node.left = TreeNode(values[i])',
    '            queue.append(node.left)',
    '        i += 1',
    '        if i < len(values) and values[i] is not None:',
    '            node.right = TreeNode(values[i])',
    '            queue.append(node.right)',
    '        i += 1',
    '    return root',
    'def serialize(root):',
    '    out = []',
    '    queue = deque([root])',
    '    while queue:',
    '        node = queue.popleft()',
    '        if node is None:',
    '            out.append(None)',
    '            continue',
    '        out.append(node.val)',
    '        queue.append(node.left)',
    '        queue.append(node.right)',
    '    while out and out[-1] is None:',
    '        out.pop()',
    '    return out',
    'results = []',
    'for values in json.loads(sys.argv[1]):',
    '    results.append(serialize(invert_tree(build(values))))',
    'print(json.dumps(results))',
  ].join('\n')
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => assert.deepEqual(results[index], oracle(values), JSON.stringify(values)))
})
