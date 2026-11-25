import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import presets from '../../config/examples/find-leaves-of-binary-tree.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: repeatedly delete every current leaf, recording the values removed per round.
// Works on an explicit edge list built from the heap-indexed array, not on the solver's recursion.
function oracle(arr) {
  // Only nodes reachable from the root through non-null slots exist; children of a null slot are ignored.
  const present = new Set()
  const children = new Map()
  const stack = arr.length > 0 && arr[0] !== null ? [0] : []
  while (stack.length) {
    const i = stack.pop()
    present.add(i)
    const kids = [2 * i + 1, 2 * i + 2].filter(c => c < arr.length && arr[c] !== null)
    children.set(i, kids)
    stack.push(...kids)
  }
  if (present.size === 0) return []
  const alive = new Set(present)
  const rounds = []
  while (alive.size > 0) {
    const leaves = [...alive].filter(i => children.get(i).every(c => !alive.has(c)))
    rounds.push(leaves.map(i => arr[i]).sort((a, b) => a - b))
    for (const i of leaves) alive.delete(i)
  }
  return rounds
}

const sortGroups = groups => groups.map(group => [...group].sort((a, b) => a - b))

function seeded(seed) {
  let s = seed
  return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff }
}

test('presets match the leaf-removal oracle (round order and per-round sets)', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.arr))))
    assert.deepEqual(sortGroups(run.result), oracle(preset.arr), preset.label)
  }
})

test('random heap-indexed trees agree with the oracle', () => {
  const rand = seeded(3)
  for (let trial = 0; trial < 200; trial++) {
    const size = 1 + Math.floor(rand() * 15)
    const arr = Array.from({ length: size }, (_, i) => (i > 0 && rand() < 0.3 ? null : Math.floor(rand() * 50)))
    if (arr[0] === null) arr[0] = 1
    const run = buildTrace(parseInput(JSON.stringify(arr)))
    assert.deepEqual(sortGroups(run.result), oracle(arr), JSON.stringify(arr))
  }
})

test('empty tree and single node', () => {
  assert.deepEqual(buildTrace(parseInput('[]')).result, [])
  assert.deepEqual(buildTrace(parseInput('[null]')).result, [])
  assert.deepEqual(buildTrace(parseInput('[23]')).result, [[23]])
})

test('a full chain splits into one value per round', () => {
  assert.deepEqual(buildTrace(parseInput('[1,2,null,3]')).result, [[3], [2], [1]])
})

test('frames name known phases and existing lines; groups in each frame only grow', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.arr))))
    const counts = run.frames.map(frame => frame.groups.reduce((n, group) => n + group.length, 0))
    for (let i = 1; i < counts.length; i++) assert.ok(counts[i] >= counts[i - 1], preset.label)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3,4,5]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects non-array input and non-integer values', () => {
  assert.throws(() => parseInput('5'), /JSON array/)
  assert.throws(() => parseInput('[1.5]'), /integers or null/)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const rand = seeded(21)
  const trees = presets.map(p => p.arr)
  for (let trial = 0; trial < 80; trial++) {
    const size = 1 + Math.floor(rand() * 12)
    const arr = Array.from({ length: size }, (_, i) => (i > 0 && rand() < 0.3 ? null : Math.floor(rand() * 50)))
    if (arr[0] === null) arr[0] = 1
    trees.push(arr)
  }
  const script = `${python}
import json, sys

def build(arr):
    if not arr or arr[0] is None:
        return None
    nodes = [None if v is None else TreeNode(v) for v in arr]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes):
            node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes):
            node.right = nodes[2 * i + 2]
    return nodes[0]

print(json.dumps([findLeaves(build(arr)) for arr in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(trees)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const pythonGroups = JSON.parse(output)
  trees.forEach((arr, index) => {
    assert.deepEqual(sortGroups(pythonGroups[index]), oracle(arr), JSON.stringify(arr))
  })
})
