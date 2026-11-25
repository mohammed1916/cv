import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--404.js'

// Independent oracle: breadth-first search that carries each node's left flag in the queue.
function oracle(root) {
  let total = 0
  const queue = [[root, false]]
  while (queue.length > 0) {
    const [node, isLeft] = queue.shift()
    if (!node) continue
    if (!node.left && !node.right) {
      if (isLeft) total += node.val
      continue
    }
    queue.push([node.left ?? null, true], [node.right ?? null, false])
  }
  return total
}

// Random tree generator (deterministic) with values in -1000..1000.
function makeRng(seed) {
  let state = seed >>> 0
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32
}
function randomTree(rand, size) {
  const nodes = Array.from({ length: size }, () => ({ val: Math.floor(rand() * 2001) - 1000, left: null, right: null }))
  for (let i = 1; i < size; i++) {
    const open = nodes.slice(0, i).filter(node => !node.left || !node.right)
    const parent = open[Math.floor(rand() * open.length)]
    if (!parent.left && (parent.right || rand() < 0.5)) parent.left = nodes[i]
    else parent.right = nodes[i]
  }
  return nodes[0]
}

test('presets match the breadth-first oracle', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(JSON.stringify(preset.tree)))
    assert.equal(run.result, oracle(preset.tree), preset.label)
  }
})

test('random trees agree with the oracle', () => {
  const rand = makeRng(404)
  for (let trial = 0; trial < 300; trial++) {
    const size = 1 + Math.floor(rand() * 15)
    const tree = randomTree(rand, size)
    assert.equal(buildTrace(parseInput(JSON.stringify(tree))).result, oracle(tree), `trial ${trial}`)
  }
})

test('hand-checked cases: single node and a right chain add nothing, a left chain adds its leaf', () => {
  assert.equal(buildTrace(parseInput('{"val":17}')).result, 0)
  assert.equal(buildTrace(parseInput('{"val":3,"right":{"val":8,"right":{"val":15}}}')).result, 0)
  assert.equal(buildTrace(parseInput('{"val":1,"left":{"val":2,"left":{"val":-4}}}')).result, -4)
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[1]'), /JSON object/)
  assert.throws(() => parseInput('{"val":1001}'), /-1000 to 1000/)
  assert.throws(() => parseInput('{"val":1.5}'), /-1000 to 1000/)
  assert.throws(() => parseInput('not json'), /JSON object/)
  const big = JSON.stringify({ val: 0, left: null, right: null })
  let chain = JSON.parse(big)
  for (let i = 0; i < 1000; i++) chain = { val: 0, left: chain, right: null }
  assert.throws(() => parseInput(JSON.stringify(chain)), /at most 1000 nodes/)
})

test('frames name known phases and pseudocode lines, and left-leaf records only grow', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.tree))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).total, run.result)
    // Left-leaf records only grow; the total can move either way because values may be negative.
    for (let i = 1; i < run.frames.length; i++) {
      assert.ok(run.frames[i].leftLeaves.length >= run.frames[i - 1].leftLeaves.length)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0].tree))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const trees = presets.map(preset => preset.tree).concat([{ val: 1, left: { val: 2, left: { val: -4 } } }])
  const script = `${python}\nimport json,sys\nclass N:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\ndef build(d):\n    if d is None:\n        return None\n    return N(d['val'], build(d.get('left')), build(d.get('right')))\nprint(json.dumps([sum_of_left_leaves(build(t)) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(trees)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  trees.forEach((tree, i) => assert.equal(results[i], oracle(tree), `tree ${i}`))
})
