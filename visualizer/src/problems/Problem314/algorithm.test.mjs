import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, buildNodes, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/binary-tree-vertical-order.js'

// Independent oracle built from a nested tree object (not from the level-order array):
// give each node its column and depth, number nodes in in-order (left-to-right within a depth),
// then sort by column, depth, and in-order index.
function oracle(tree) {
  if (!tree) return []
  const rows = []
  let counter = 0
  const walk = (node, col, depth) => {
    if (!node) return
    walk(node.left, col - 1, depth + 1)
    rows.push({ val: node.val, col, depth, order: counter++ })
    walk(node.right, col + 1, depth + 1)
  }
  walk(tree, 0, 0)
  rows.sort((a, b) => a.col - b.col || a.depth - b.depth || a.order - b.order)
  const groups = new Map()
  for (const row of rows) {
    if (!groups.has(row.col)) groups.set(row.col, [])
    groups.get(row.col).push(row.val)
  }
  return [...groups.keys()].sort((a, b) => a - b).map(col => groups.get(col))
}

// Nested tree -> LeetCode level-order array (nulls only where a child slot is empty, trailing nulls dropped).
function toLevelOrder(root) {
  if (!root) return []
  const out = []
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (node === null) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left ?? null, node.right ?? null)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

function randomTree(size, rand) {
  const nodes = Array.from({ length: size }, () => ({ val: Math.floor(rand() * 201) - 100, left: null, right: null }))
  const open = [nodes[0]]
  for (let i = 1; i < size; i++) {
    const slot = Math.floor(rand() * open.length)
    const parent = open[slot]
    if (rand() < 0.5 && !parent.left) parent.left = nodes[i]
    else if (!parent.right) parent.right = nodes[i]
    else parent.left = nodes[i]
    open.push(nodes[i])
  }
  return nodes[0]
}

test('presets match the in-order-index oracle', () => {
  for (const example of authoredExamples) {
    const run = buildTrace(parseInput(JSON.stringify({ tree: example.tree })))
    const nested = buildNodes(example.tree).root
    const toNested = node => (node ? { val: node.val, left: toNested(node.left), right: toNested(node.right) } : null)
    assert.deepEqual(run.result, oracle(toNested(nested)), example.label)
  }
})

test('random trees with mixed null children match the oracle', () => {
  const rand = seeded(3)
  for (let t = 0; t < 120; t++) {
    const size = 1 + Math.floor(rand() * 20)
    const root = randomTree(size, rand)
    const tokens = toLevelOrder(root)
    if (tokens.length > 31) continue
    const run = buildTrace(parseInput(JSON.stringify({ tree: tokens })))
    const clone = node => (node ? { val: node.val, left: clone(node.left), right: clone(node.right) } : null)
    assert.deepEqual(run.result, oracle(clone(root)), `trial ${t} tokens=${JSON.stringify(tokens)}`)
  }
})

test('rejects malformed level order and out-of-range values', () => {
  assert.throws(() => parseInput('{"tree":[1,null,null,2]}'), /no node can reach/)
  assert.throws(() => parseInput('{"tree":[1.5]}'), /integers from/)
  assert.throws(() => parseInput('{"tree":[101]}'), /integers from/)
  assert.throws(() => parseInput('{"nodes":[1]}'), /level-order/)
  assert.throws(() => parseInput(JSON.stringify({ tree: Array(32).fill(1) })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the columns', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ tree: example.tree }))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.result.length, Object.keys(run.frames.at(-1).columns).length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(authoredExamples[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const rand = seeded(21)
  const roots = [...authoredExamples.map(e => buildNodes(e.tree).root), randomTree(9, rand), randomTree(15, rand), null]
  const toNested = node => (node ? { val: node.val, left: toNested(node.left), right: toNested(node.right) } : null)
  const cases = roots.map(toNested)
  const script = `${python}
import json,sys
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right
def build(d):
    return None if d is None else TreeNode(d['val'], build(d['left']), build(d['right']))
cases = json.loads(sys.argv[1])
print(json.dumps([vertical_order(build(c)) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], oracle(c), `case ${i}`))
})
