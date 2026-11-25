import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/binary-tree-paths.js'

// Independent oracle: iterative depth-first walk over heap slots, left child before right.
// It never builds node objects, so it does not share the solver's tree construction.
function oracle(values) {
  const out = []
  if (values.length === 0 || values[0] === null) return out
  const stack = [[0, []]]
  while (stack.length) {
    const [slot, prefix] = stack.pop()
    const value = values[slot]
    if (value === undefined || value === null) continue
    const here = [...prefix, value]
    const children = []
    if (2 * slot + 1 < values.length && values[2 * slot + 1] !== null) children.push(2 * slot + 1)
    if (2 * slot + 2 < values.length && values[2 * slot + 2] !== null) children.push(2 * slot + 2)
    if (children.length === 0) out.push(here.join('->'))
    // Push right first so the left child is processed first.
    for (const child of [...children].reverse()) stack.push([child, here])
  }
  return out
}

// Deterministic random heap-slot trees with 1 to 15 slots.
function randomTrees(seed, count) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state }
  const trees = []
  for (let t = 0; t < count; t += 1) {
    const length = 1 + (next() % 15)
    const values = Array.from({ length }, (_, slot) => {
      if (slot > 0 && next() % 3 === 0) return null
      return (next() % 201) - 100
    })
    values[0] = (next() % 201) - 100
    trees.push(values)
  }
  return trees
}

test('random heap-slot trees match the iterative oracle, including path order', () => {
  for (const values of randomTrees(5, 150)) {
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.deepEqual(run.result, oracle(values), `values=${JSON.stringify(values)}`)
  }
})

test('every authored preset parses and matches the oracle', () => {
  for (const preset of presets) {
    const values = parseInput(JSON.stringify(preset.arr))
    assert.deepEqual(buildTrace(values).result, oracle(values), preset.label)
  }
})

test('input parsing rejects empty trees, bad values, and oversized trees', () => {
  assert.throws(() => parseInput('[null,1]'), /slot 0 cannot be null/)
  assert.deepEqual(buildTrace(parseInput('[]')).result, []) // boundary preset outside the official range
  assert.throws(() => parseInput('[1.5]'), /integers/)
  assert.throws(() => parseInput('[101]'), /between -100 and 100/)
  assert.throws(() => parseInput('[1,2'), /JSON array/)
  const crowded = Array.from({ length: 101 }, (_, i) => i - 50) // 101 reachable nodes
  assert.throws(() => parseInput(JSON.stringify(crowded)), /at most 100 nodes/)
  assert.throws(() => parseInput(JSON.stringify(new Array(128).fill(null).map((_, i) => (i === 0 ? 1 : null)))), /Visual limit/)
})

test('frames name known phases, valid pseudocode lines, and end with the full result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.arr))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.completed, run.result)
    // Snapshots are independent: an earlier frame never shows a later path list.
    run.frames.forEach((frame, index) => assert.ok(frame.completed.length <= run.result.length, `frame ${index}`))
  }
})

test('every pseudocode line a frame highlights has a Python line', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3,null,5]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const inputs = [...presets.map(preset => preset.arr), ...randomTrees(9, 40)]
  const harness = `${python}
import json, sys
def build(values):
    nodes = [None if v is None else TreeNode(v) for v in values]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes) and nodes[2 * i + 1] is not None:
            node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes) and nodes[2 * i + 2] is not None:
            node.right = nodes[2 * i + 2]
    return nodes[0] if nodes else None
print(json.dumps([binary_tree_paths(build(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => assert.deepEqual(results[index], oracle(values), `values=${JSON.stringify(values)}`))
})
