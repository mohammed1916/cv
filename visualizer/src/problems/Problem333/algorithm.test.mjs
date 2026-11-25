import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for every node, gather its subtree's values in inorder. A subtree is a BST exactly when that
// sequence is strictly increasing. The answer is the largest such subtree, or 0 for an empty tree.
function oracle(values) {
  const nodeAt = index => (index < values.length ? values[index] : null)
  const inorder = (index, out) => {
    const value = nodeAt(index)
    if (value === null || value === undefined) return out
    inorder(2 * index + 1, out)
    out.push(value)
    inorder(2 * index + 2, out)
    return out
  }
  let best = 0
  for (let index = 0; index < values.length; index++) {
    if (values[index] === null) continue
    const sequence = inorder(index, [])
    const isBST = sequence.every((value, i) => i === 0 || sequence[i - 1] < value)
    if (isBST) best = Math.max(best, sequence.length)
  }
  return best
}

// Seeded generator of valid level-order arrays (a null parent forces null children).
function makeRng(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

function randomLevelOrder(rng, length) {
  const values = []
  for (let i = 0; i < length; i++) {
    const parent = i === 0 ? 0 : values[Math.floor((i - 1) / 2)]
    if (parent === null) values.push(null)
    else if (rng() < 0.25) values.push(null)
    else values.push(Math.floor(rng() * 7))
  }
  return values
}

test('random level-order trees match the inorder-sequence oracle', () => {
  const rng = makeRng(20240601)
  for (let trial = 0; trial < 600; trial++) {
    const values = randomLevelOrder(rng, Math.floor(rng() * 13))
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.equal(run.result, oracle(values), JSON.stringify(values))
  }
})

test('the example shapes from the preset list match the oracle', () => {
  const cases = [
    [18, 7, 29, 3, 12, 10, 35, 1, 5, 9, 15],
    [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41],
    [6, 6, 6, 6, 6],
    [17],
    [],
    [null],
  ]
  for (const values of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(values))).result, oracle(values), JSON.stringify(values))
  }
})

test('a duplicate value breaks strictness, and a broken ancestor limits the answer', () => {
  assert.equal(buildTrace(parseInput('[2,2,null]')).result, 1)
  assert.equal(buildTrace(parseInput('[10,5,15,1,8,null,7]')).result, 3)
})

test('rejects non-arrays, non-integers, and children whose parent is null', () => {
  assert.throws(() => parseInput('{"a":1}'), /level-order array/)
  assert.throws(() => parseInput('[1.5]'), /integer in the 32-bit range/)
  assert.throws(() => parseInput('[1,null,null,3]'), /missing parent/)
  assert.throws(() => parseInput('[2147483648]'), /32-bit range/)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[10, 5, 15, 1, 8, null, 7], [17], []]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(values))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best, run.result)
    for (const frame of run.frames) assert.ok(frame.best <= run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[10,5,15,1,8,null,7]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative trees', () => {
  const cases = [
    [10, 5, 15, 1, 8, null, 7],
    [18, 7, 29, 3, 12, 10, 35, 1, 5, 9, 15],
    [6, 6, 6, 6, 6],
    [17],
    [],
  ]
  const harness = `
import json, sys
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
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
    return nodes[0] if nodes else None
print(json.dumps([largest_bst_subtree(build(v)) for v in json.loads(sys.argv[1])]))
`
  const script = `${python}\n${harness}`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((values, index) => {
    assert.equal(results[index], oracle(values), `case ${index}`)
  })
})
