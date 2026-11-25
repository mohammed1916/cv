import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/lcabinary-tree.js'

// Independent oracle: collect the root-to-node path of each target through parent positions,
// then return the deepest node on both paths. It never recurses through children like the solver does.
function oracle(root, p, q) {
  const pathTo = value => {
    let index = root.indexOf(value)
    const path = []
    while (index >= 0) {
      path.push(index)
      index = index === 0 ? -1 : Math.floor((index - 1) / 2)
    }
    return path
  }
  const pathP = new Set(pathTo(p))
  const shared = pathTo(q).find(index => pathP.has(index))
  return root[shared]
}

function makeRandom(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

// Random general binary tree in level-order form: a child slot is filled only when its parent is filled.
function randomTree(random) {
  const root = [1]
  const pool = Array.from({ length: 40 }, (_, i) => i + 2)
  const size = 15
  for (let index = 1; index < size; index++) {
    const parentFilled = root[Math.floor((index - 1) / 2)] !== undefined && root[Math.floor((index - 1) / 2)] !== null
    if (parentFilled && random() < 0.6 && pool.length > 0) {
      root[index] = pool.splice(Math.floor(random() * pool.length), 1)[0]
    } else {
      root[index] = null
    }
  }
  while (root.length > 1 && root.at(-1) === null) root.pop()
  // Values are unique; the root is the first element and carries value 1 (already unique from the pool).
  return root
}

test('random binary trees agree with the path-intersection oracle for every target pair', () => {
  const random = makeRandom(5)
  let checked = 0
  for (let trial = 0; trial < 200; trial++) {
    const root = randomTree(random)
    const present = root.filter(value => value !== null)
    if (present.length < 2) continue
    for (const p of present) {
      for (const q of present) {
        if (p === q) continue
        const run = buildTrace(parseInput(JSON.stringify({ root, p, q })))
        assert.equal(run.result, oracle(root, p, q), `root=${JSON.stringify(root)} p=${p} q=${q}`)
        checked++
      }
    }
  }
  assert.ok(checked > 200, `checked ${checked} pairs`)
})

test('authored presets agree with the oracle and pass workspace validation', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const input = { root: example.arr, p: example.p, q: example.q }
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.result, oracle(input.root, input.p, input.q), example.label)
  }
})

test('handles an ancestor target and targets on opposite sides of the root', () => {
  assert.equal(buildTrace(parseInput('{"root":[3,5,1,6,2,0,8],"p":5,"q":2}')).result, 5)
  assert.equal(buildTrace(parseInput('{"root":[3,5,1,6,2,0,8],"p":5,"q":1}')).result, 3)
})

test('rejects invalid trees and targets', () => {
  assert.throws(() => parseInput('[1]'), /root array/)
  assert.throws(() => parseInput('{"root":[1,2,3],"p":2,"q":2}'), /different/)
  assert.throws(() => parseInput('{"root":[1,2,3],"p":2,"q":9}'), /not in the tree/)
  assert.throws(() => parseInput('{"root":[1,2,1],"p":2,"q":1}'), /unique/)
  assert.throws(() => parseInput('{"root":[1,null,2,3],"p":1,"q":2}'), /parent/)
  assert.throws(() => parseInput(JSON.stringify({ root: new Array(16).fill(null).map((_, i) => (i === 0 ? 1 : null)), p: 1, q: 2 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame is the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"root":[3,5,1,6,2,0,8],"p":5,"q":1}')))
  assert.equal(run.result, 3)
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames[0].result, null)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"root":[3,5,1,6,2,0,8],"p":6,"q":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random trees', () => {
  const random = makeRandom(9)
  const cases = []
  for (let trial = 0; trial < 60; trial++) {
    const root = randomTree(random)
    const present = root.filter(value => value !== null)
    if (present.length < 2) continue
    for (const p of present) for (const q of present) if (p !== q) cases.push({ root, p, q })
  }
  const script = `${python}
import json, sys
def build(arr):
    nodes = [None if v is None else TreeNode(v) for v in arr]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes): node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes): node.right = nodes[2 * i + 2]
    return nodes[0]
def find(root, value):
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None: continue
        if node.val == value: return node
        stack += [node.left, node.right]
cases = json.loads(sys.argv[1])
out = []
for c in cases:
    root = build(c["root"])
    out.append(lowest_common_ancestor(root, find(root, c["p"]), find(root, c["q"])).val)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.root, c.p, c.q), `case ${index}`))
})
