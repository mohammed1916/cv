import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each present node, collect its subtree by walking every present node
// up to its ancestors, then test whether all of its values are equal. No recursion is shared.
function oracleCount(values) {
  const n = values.length
  const present = i => i < n && values[i] !== null
  let total = 0
  for (let i = 0; i < n; i++) {
    if (!present(i)) continue
    let uniform = true
    for (let j = 0; j < n; j++) {
      if (!present(j)) continue
      let ancestor = j
      while (ancestor > i) ancestor = (ancestor - 1) >> 1
      if (ancestor === i && values[j] !== values[i]) uniform = false
    }
    if (uniform) total += 1
  }
  return total
}

function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const PRESETS = [
  [6, 6, 6, 6, 3, 6, 6, 6, 6],
  [4, 4, 4, 4, 4, 4, 4],
  [8, 3, 14, 1, 6, 10, 19],
  [17],
  [],
  [1, null, 1, null, null, 1, 1],
  [5, 5, 4, 5, null, 4, 5],
]

test('solver count agrees with the independent oracle on presets and random heap trees', () => {
  for (const values of PRESETS) {
    const run = assertWorkspaceRun(defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap }), buildTrace(parseInput(JSON.stringify(values))))
    assert.equal(run.result, oracleCount(values), JSON.stringify(values))
  }
  const random = rng(250)
  for (let trial = 0; trial < 300; trial++) {
    const size = Math.floor(random() * 15)
    const values = []
    for (let i = 0; i < size; i++) {
      const parentPresent = i === 0 || values[(i - 1) >> 1] !== null
      values.push(!parentPresent || random() < 0.2 ? null : Math.floor(random() * 2))
    }
    assert.equal(buildTrace(values).result, oracleCount(values), JSON.stringify(values))
  }
})

test('rejects non-array input, non-integer values, and nodes under empty slots', () => {
  assert.throws(() => parseInput('{}'), /JSON array/)
  assert.throws(() => parseInput('[1.5]'), /integer or null/)
  assert.throws(() => parseInput('[null, 3]'), /empty parent/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(values))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).count, run.result)
    run.frames.forEach((frame, index) => assert.equal(frame.status.length, values.length, `frame ${index}`))
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([6, 6, 6, 6, 3, 6, 6, 6, 6]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}
import json, sys
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
def build(values):
    nodes = [TreeNode(v) if v is not None else None for v in values]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes): node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes): node.right = nodes[2 * i + 2]
    return nodes[0] if nodes else None
print(json.dumps([count_univalue_subtrees(build(v)) for v in json.loads(sys.argv[1])]))
`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PRESETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  PRESETS.forEach((values, index) => assert.equal(results[index], oracleCount(values), JSON.stringify(values)))
})
