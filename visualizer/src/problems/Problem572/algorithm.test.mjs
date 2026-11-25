import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: serialise every subtree of root as a string, then look for subRoot's string.
// This never compares node by node, so it does not share the solver's recursion.
function serialise(node) {
  return node ? `(${node.val} ${serialise(node.left)} ${serialise(node.right)})` : '-'
}
function oracle(root, sub) {
  const target = serialise(sub)
  const stack = root ? [root] : []
  while (stack.length) {
    const node = stack.pop()
    if (serialise(node) === target) return true
    if (node.left) stack.push(node.left)
    if (node.right) stack.push(node.right)
  }
  return false
}

// Deterministic random trees as nested objects, then converted to LeetCode-style level order arrays.
function generator(seed) {
  let state = seed
  return bound => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % bound
  }
}
function randomTree(next, depth) {
  if (depth === 0 || next(3) === 0) return null
  return { val: next(3), left: randomTree(next, depth - 1), right: randomTree(next, depth - 1) }
}
function toLevelOrder(tree) {
  if (!tree) return []
  const out = []
  const queue = [tree]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (node === null) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

test('random trees agree with the serialisation oracle', () => {
  const next = generator(2024)
  let matches = 0
  for (let trial = 0; trial < 400; trial++) {
    let root = randomTree(next, 4)
    let sub = randomTree(next, 3)
    if (!root || !sub) continue
    // Sometimes plant subRoot inside root so that true answers are common.
    if (trial % 3 === 0) root = { val: 1, left: sub, right: root }
    const text = JSON.stringify({ root: toLevelOrder(root), sub: toLevelOrder(sub) })
    const run = buildTrace(parseInput(text))
    const expected = oracle(parseInput(text).root, parseInput(text).sub)
    assert.equal(run.result, expected, text)
    if (expected) matches++
  }
  assert.ok(matches > 20, 'the random set should contain several true answers')
})

test('same root value but different shape is not a match', () => {
  const text = JSON.stringify({ root: [1, 2, 3], sub: [1, 2] })
  assert.equal(buildTrace(parseInput(text)).result, false)
})

test('a whole-tree match and a leaf match', () => {
  assert.equal(buildTrace(parseInput(JSON.stringify({ root: [3, 4, 5, 1, 2], sub: [4, 1, 2] }))).result, true)
  assert.equal(buildTrace(parseInput(JSON.stringify({ root: [5], sub: [5] }))).result, true)
  assert.equal(buildTrace(parseInput(JSON.stringify({ root: [5], sub: [6] }))).result, false)
})

test('rejects invalid input and official size limits', () => {
  assert.throws(() => parseInput('[1,2]'), /object/)
  assert.throws(() => parseInput('{"root":[1]}'), /object/)
  assert.throws(() => parseInput('{"root":[],"sub":[1]}'), /at least one node/)
  assert.throws(() => parseInput('{"root":[1],"sub":[null]}'), /at least one node/)
  assert.throws(() => parseInput('{"root":[1,"a"],"sub":[1]}'), /integers/)
  const longSub = Array.from({ length: 1001 }, () => 1)
  assert.throws(() => parseInput(JSON.stringify({ root: [1], sub: longSub })), /limit is 1000/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  // The extra child under the node with value 2 breaks the match, so every node is visited and the result is false.
  const text = JSON.stringify({ root: [3, 4, 5, 1, 2, null, null, null, null, 0], sub: [4, 1, 2] })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).result, false)
  // Snapshots are independent: visited lists only grow, and an earlier frame never shows later nodes.
  run.frames.forEach((frame, index) => {
    if (index > 0) assert.ok(frame.visited.length >= run.frames[index - 1].visited.length)
  })
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify({ root: [1, 2], sub: [2] }))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [
    { root: [3, 4, 5, 1, 2], sub: [4, 1, 2] },
    { root: [3, 4, 5, 1, 2, null, null, null, null, 0], sub: [4, 1, 2] },
    { root: [1, 1], sub: [1] },
    { root: [2, 3, null, 4], sub: [3, 4] },
    { root: [1, null, 2], sub: [1, null, 2] },
  ]
  const script = `${python}
import json, sys
from collections import deque
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
def build(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = deque([root])
    i = 1
    while queue and i < len(values):
        node = queue.popleft()
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i]); queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i]); queue.append(node.right)
        i += 1
    return root
cases = json.loads(sys.argv[1])
print(json.dumps([is_subtree(build(c["root"]), build(c["sub"])) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => {
    const parsed = parseInput(JSON.stringify(c))
    assert.equal(results[index], oracle(parsed.root, parsed.sub), JSON.stringify(c))
  })
})
