import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, layoutTree, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build explicit spine lists and a separate leaf list, then concatenate.
// It shares no code with the solver's in-place walk.
function oracle(root) {
  if (!root) return []
  const leaf = node => !node.left && !node.right
  if (leaf(root)) return [root.val]
  const spine = (start, pick) => {
    const out = []
    let current = start
    while (current && !leaf(current)) {
      out.push(current.val)
      current = pick(current)
    }
    return out
  }
  const leftPath = spine(root.left, node => node.left ?? node.right)
  const rightPath = spine(root.right, node => node.right ?? node.left)
  const leaves = []
  const collect = node => {
    if (!node) return
    if (leaf(node)) {
      leaves.push(node.val)
      return
    }
    collect(node.left)
    collect(node.right)
  }
  collect(root.left)
  collect(root.right)
  return [root.val, ...leftPath, ...leaves, ...rightPath.reverse()]
}

// Level-order array -> linked tree, written independently of algorithm.js.
function treeFromValues(values) {
  if (values.length === 0 || values[0] === null) return null
  const root = { val: values[0], left: null, right: null }
  const queue = [root]
  let i = 1
  while (queue.length && i < values.length) {
    const node = queue.shift()
    if (i < values.length && values[i] !== null) {
      node.left = { val: values[i], left: null, right: null }
      queue.push(node.left)
    }
    i++
    if (i < values.length && values[i] !== null) {
      node.right = { val: values[i], left: null, right: null }
      queue.push(node.right)
    }
    i++
  }
  return root
}

function serialize(root) {
  const out = []
  const queue = [root]
  while (queue.length) {
    const node = queue.shift()
    if (!node) {
      out.push(null)
      continue
    }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomTree(random, n) {
  const nodes = [{ val: Math.floor(random() * 201) - 100, left: null, right: null }]
  for (let i = 1; i < n; i++) {
    let parent
    do {
      parent = nodes[Math.floor(random() * nodes.length)]
    } while (parent.left && parent.right)
    const node = { val: Math.floor(random() * 201) - 100, left: null, right: null }
    if (!parent.left && !parent.right) {
      if (random() < 0.5) parent.left = node
      else parent.right = node
    } else if (!parent.left) {
      parent.left = node
    } else {
      parent.right = node
    }
    nodes.push(node)
  }
  return nodes[0]
}

const PRESETS = [
  '[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]',
  '[18,7,29,null,12,24,null,10,null,null,26]',
  '[19,14,null,9,null,4]',
  '[23]',
]

test('hand-derived boundaries for small trees', () => {
  assert.deepEqual(buildTrace(parseInput('1,null,2,3,4')).result, [1, 3, 4, 2])
  assert.deepEqual(buildTrace(parseInput('[19,14,null,9,null,4]')).result, [19, 14, 9, 4])
  assert.deepEqual(buildTrace(parseInput('[23]')).result, [23])
})

test('the presets match the spine-and-leaves oracle', () => {
  for (const text of PRESETS) {
    const values = parseInput(text)
    assert.deepEqual(buildTrace(values).result, oracle(treeFromValues(values)), text)
  }
})

test('seeded random trees up to 40 entries match the oracle after serialise and parse', () => {
  const random = seeded(545)
  for (let trial = 0; trial < 300; trial++) {
    const n = 1 + Math.floor(random() * 25)
    const root = randomTree(random, n)
    const values = serialize(root)
    if (values.length > 40) continue
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.deepEqual(run.result, oracle(root), `trial ${trial} ${JSON.stringify(values)}`)
  }
})

test('rejects empty input, a null root, non-integers and the visual limit', () => {
  assert.throws(() => parseInput(''), /Enter a level-order tree/)
  assert.throws(() => parseInput('[]'), /Enter a level-order tree/)
  assert.throws(() => parseInput('null,1'), /root cannot be null/)
  assert.throws(() => parseInput('1,x'), /not an integer or null/)
  assert.throws(() => parseInput(Array.from({ length: 41 }, (_, i) => i + 1).join(',')), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the boundary', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of [...PRESETS, '1,null,2,3,4']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
  }
})

test('layout gives every node a position inside the view', () => {
  for (const text of PRESETS) {
    const nodes = layoutTree(parseInput(text))
    for (const node of nodes) {
      assert.ok(node.x > 0 && node.x < 1)
      assert.ok(node.y >= 0 && node.y <= 1)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(PRESETS[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const random = seeded(11)
  const inputs = PRESETS.map(text => parseInput(text))
  for (let i = 0; i < 25; i++) {
    const values = serialize(randomTree(random, 1 + Math.floor(random() * 20)))
    inputs.push(values)
  }
  const script = `import json, sys
from collections import deque
${python}

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(vals):
    if not vals or vals[0] is None:
        return None
    root = TreeNode(vals[0])
    queue = deque([root])
    i = 1
    while queue and i < len(vals):
        node = queue.popleft()
        if i < len(vals) and vals[i] is not None:
            node.left = TreeNode(vals[i])
            queue.append(node.left)
        i += 1
        if i < len(vals) and vals[i] is not None:
            node.right = TreeNode(vals[i])
            queue.append(node.right)
        i += 1
    return root

print(json.dumps([Solution().boundaryOfBinaryTree(build(v)) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => {
    assert.deepEqual(results[index], oracle(treeFromValues(values)), `case ${index}`)
  })
})
