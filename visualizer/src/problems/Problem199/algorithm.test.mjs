import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: depth-first search that visits right children first. The first node
// seen at each depth is the rightmost node of that depth.
function oracle(values) {
  if (values.length === 0 || values[0] === null) return []
  const at = index => (index < values.length ? values[index] : null)
  // Build child indices from the level-order array with the standard 2i+1 / 2i+2 rule
  // on compacted positions, so the oracle does not reuse the solver's construction code.
  const seen = []
  const visit = (index, depth) => {
    if (index === null || at(index) === null) return
    if (seen[depth] === undefined) seen[depth] = at(index)
    visit(rightChild(index), depth + 1)
    visit(leftChild(index), depth + 1)
  }
  // Heap positions: a node at position p has children 2p+1 (left) and 2p+2 (right) in the full array.
  const leftChild = p => (2 * p + 1 < values.length ? 2 * p + 1 : null)
  const rightChild = p => (2 * p + 2 < values.length ? 2 * p + 2 : null)
  visit(0, 0)
  return seen.filter(value => value !== undefined)
}

// Heap-position oracle is valid only for complete arrays, so compare on complete (no gaps) trees
// and on trees whose gaps are expressed in heap positions (nulls kept in place).
const heapCases = [
  [1], [1, 2, 3], [1, 2, 3, 4, 5, 6, 7], [1, null, 3], [1, 2, null, 4], [1, 2, 3, null, 5, null, 4],
  [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41],
]

test('solver matches the heap-position oracle on trees given in full heap layout', () => {
  for (const values of heapCases) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(values))).result, oracle(values), JSON.stringify(values))
  }
})

test('solver matches a hand-checked depth-first oracle on the preset trees', () => {
  // Expected views (by hand): right-side view of each tree, top to bottom.
  assert.deepEqual(buildTrace(parseInput('[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]')).result, [18, 29, 35, 41])
  assert.deepEqual(buildTrace(parseInput('[19,14,null,9,null,4]')).result, [19, 14, 9, 4])
  assert.deepEqual(buildTrace(parseInput('[23]')).result, [23])
  assert.deepEqual(buildTrace(parseInput('[]')).result, [])
})

test('parseInput enforces node count and value range', () => {
  assert.throws(() => parseInput('[null, 1]'), /cannot be null/)
  assert.throws(() => parseInput('[101]'), /-100 to 100/)
  assert.throws(() => parseInput('{}'), /array/)
  assert.throws(() => parseInput('[1,'), /JSON/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 101 }, (_, i) => i))), /at most 100/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the view', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[], [1], [1, 2, 3, null, 5, null, 4]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(values))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3,null,5]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the heap-layout trees', () => {
  // Python builds TreeNode objects from the same heap layout used by the oracle.
  const helper = `
from collections import deque
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
def build(values):
    if not values or values[0] is None:
        return None
    nodes = [None if v is None else TreeNode(v) for v in values]
    for p, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * p + 1 < len(nodes): node.left = nodes[2 * p + 1]
        if 2 * p + 2 < len(nodes): node.right = nodes[2 * p + 2]
    return nodes[0]
`
  const script = `${helper}\n${python}\nimport json,sys\nprint(json.dumps([right_side_view(build(x)) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(heapCases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), heapCases.map(oracle))
})
