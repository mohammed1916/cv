import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build the expected tree by inserting values in order into a plain BST,
// and take the expected string as the preorder walk of that same tree.
function bstFromInsertions(values) {
  let root = null
  const insert = (node, val) => {
    if (node === null) return { val, left: null, right: null }
    if (val < node.val) node.left = insert(node.left, val)
    else node.right = insert(node.right, val)
    return node
  }
  for (const value of values) root = insert(root, value)
  return root
}

function oraclePreorder(node, out = []) {
  if (node === null) return out
  out.push(node.val)
  oraclePreorder(node.left, out)
  oraclePreorder(node.right, out)
  return out
}

// Deterministic sample of BSTs with distinct values, built from random insertion orders.
function sampleValues(count) {
  let seed = 20260449
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  return Array.from({ length: count }, () => {
    const size = Math.floor(next() * 9)
    const pool = new Set()
    while (pool.size < size) pool.add(Math.floor(next() * 50))
    return [...pool]
  })
}

test('serialized string equals the preorder oracle and the rebuilt tree equals the original', () => {
  for (const values of sampleValues(200)) {
    const expected = bstFromInsertions(values)
    const json = JSON.stringify(expected)
    const run = buildTrace(parseInput(JSON.stringify(levelOrderOf(expected))))
    assert.equal(run.result.serialized, oraclePreorder(expected).join(','), `values=${values}`)
    assert.deepEqual(run.result.tree, JSON.parse(json), `values=${values}`)
  }
})

// Level-order encoding for the oracle's tree, so the same parser is used for input.
function levelOrderOf(root) {
  if (!root) return []
  const out = []
  const queue = [root]
  for (let index = 0; index < queue.length; index++) {
    const node = queue[index]
    if (node == null) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left ?? null, node.right ?? null)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

test('authored presets round-trip, including the single-node and empty trees', async () => {
  const { default: presets } = await import('../../config/examples/serialize-and-deserialize-bst.js')
  const inputs = presets.map(preset => levelOrderOf(preset.tree)).concat([[]])
  for (const slots of inputs) {
    const root = parseInput(JSON.stringify(slots))
    const run = buildTrace(root)
    assert.deepEqual(run.result.tree, JSON.parse(JSON.stringify(root)))
  }
})

test('rejects non-BST trees, duplicate values and out-of-range values', () => {
  assert.throws(() => parseInput('[2,3,1]'), /binary search tree/)
  assert.throws(() => parseInput('[2,2]'), /distinct/)
  assert.throws(() => parseInput('[10001]'), /0 to 10000/)
  assert.throws(() => parseInput('[-1]'), /0 to 10000/)
  assert.throws(() => parseInput('nope'), /JSON/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the rebuilt tree', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[18,7,29,3,12,24,35]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.result.serialized, '18,7,3,12,29,24,35')
  assert.deepEqual(run.frames.at(-1).rebuilt, run.result.tree)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[5,3,8,1]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python serialize and deserialize agree with the oracle', () => {
  const cases = sampleValues(40).map(values => levelOrderOf(bstFromInsertions(values)))
  const script = `${python}
import json, sys
def from_nested(n):
    return None if n is None else TreeNode(n['val'], from_nested(n['left']), from_nested(n['right']))
def to_nested(node):
    return None if node is None else {'val': node.val, 'left': to_nested(node.left), 'right': to_nested(node.right)}
out = []
for slots in json.loads(sys.argv[1]):
    expected_tree = None
    root = None
    # Rebuild a tree from level order locally so Python sees the same shape.
    def build_level(values):
        if not values or values[0] is None:
            return None
        root = TreeNode(values[0])
        queue = [root]
        index = 1
        for node in queue:
            for side in ('left', 'right'):
                if index >= len(values):
                    break
                slot = values[index]
                index += 1
                if slot is not None:
                    child = TreeNode(slot)
                    setattr(node, side, child)
                    queue.append(child)
        return root
    tree = build_level(slots)
    text = serialize(tree)
    out.append({'serialized': text, 'tree': to_nested(deserialize(text))})
print(json.dumps(out))
`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((slots, index) => {
    const run = buildTrace(parseInput(JSON.stringify(slots)))
    assert.equal(results[index].serialized, run.result.serialized, `slots=${JSON.stringify(slots)}`)
    assert.deepEqual(results[index].tree, run.result.tree, `slots=${JSON.stringify(slots)}`)
  })
})
