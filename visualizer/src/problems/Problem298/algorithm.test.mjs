import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: enumerate every downward path that starts at any node and keeps going only
// while each child is parent + 1. No restart logic, so it does not share the solver's approach.
function oracle(root) {
  if (!root) return 0
  const nodes = []
  const collect = node => {
    if (!node) return
    nodes.push(node)
    collect(node.left)
    collect(node.right)
  }
  collect(root)
  let best = 0
  for (const start of nodes) {
    const walk = (node, length) => {
      best = Math.max(best, length)
      for (const child of [node.left, node.right]) {
        if (child && child.val === node.val + 1) walk(child, length + 1)
      }
    }
    walk(start, 1)
  }
  return best
}

// Level-order array to nested tree, written apart from the solver.
function nestedFromLevelOrder(values) {
  if (values.length === 0 || values[0] === null) return null
  const root = { val: values[0], left: null, right: null }
  const queue = [root]
  let index = 1
  for (let at = 0; at < queue.length; at++) {
    for (const side of ['left', 'right']) {
      const slot = values[index++]
      if (slot !== undefined && slot !== null) {
        const child = { val: slot, left: null, right: null }
        queue[at][side] = child
        queue.push(child)
      }
    }
  }
  return root
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

// Values come from a small range and children often continue the parent's run.
function randomLevelOrder(random) {
  const build = (depth, parentValue) => {
    if (depth > 4 || random() < 0.3) return null
    const value = parentValue !== null && random() < 0.5 ? parentValue + 1 : Math.floor(random() * 8)
    return { value, left: build(depth + 1, value), right: build(depth + 1, value) }
  }
  const tree = build(0, null)
  const out = []
  const queue = tree ? [tree] : []
  if (tree) out.push(tree.value)
  for (let at = 0; at < queue.length; at++) {
    for (const child of [queue[at].left, queue[at].right]) {
      out.push(child ? child.value : null)
      if (child) queue.push(child)
    }
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}

const PRESETS = [
  [7, 8, 4, 9, 3, 5, 2, 10, null, null, null, 6],
  [9, 3, 17, 1, 6],
  [3, null, 4, null, 5],
  [17],
  [],
]

test('random trees match the all-downward-paths oracle', () => {
  const random = seeded(298)
  for (let trial = 0; trial < 300; trial++) {
    const values = randomLevelOrder(random)
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.equal(run.result, oracle(nestedFromLevelOrder(values)), `values=${JSON.stringify(values)}`)
  }
})

test('authored presets match the oracle and pass workspace validation', () => {
  for (const values of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(values))))
    assert.equal(run.result, oracle(nestedFromLevelOrder(values)))
  }
})

test('a chain 4 to 5 to 6 has length 3, and 5 to 4 does not extend it', () => {
  assert.equal(buildTrace(parseInput('[4,null,5,null,6]')).result, 3)
  assert.equal(buildTrace(parseInput('[4,null,5,null,4]')).result, 2)
})

test('the empty tree gives 0', () => {
  assert.equal(buildTrace(parseInput('[]')).result, 0)
})

test('every highlighted pseudocode line has a Python mapping', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3,null,4]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const random = seeded(5)
  const trees = [...PRESETS, ...Array.from({ length: 40 }, () => randomLevelOrder(random))]
  const script = `${python}
import json, sys

def from_level_order(values):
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

print(json.dumps([longest_consecutive(from_level_order(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(trees)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  trees.forEach((values, index) => assert.equal(results[index], oracle(nestedFromLevelOrder(values)), `values=${JSON.stringify(values)}`))
})
