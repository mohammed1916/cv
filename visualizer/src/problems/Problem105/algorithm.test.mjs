import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a tree is described by its traversals. A rebuilt tree must reproduce both inputs
// exactly, and the generator keeps its own tree objects so the oracle never reads the solver's structures.
function preorderOf(node, out = []) {
  if (!node) return out
  out.push(node.value)
  preorderOf(node.left, out)
  preorderOf(node.right, out)
  return out
}
function inorderOf(node, out = []) {
  if (!node) return out
  inorderOf(node.left, out)
  out.push(node.value)
  inorderOf(node.right, out)
  return out
}

let seed = 105
const rand = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % m }

// Random binary tree with distinct values. Values are shuffled so that the shape is not monotone.
function randomTree(size) {
  const values = Array.from({ length: size }, (_, i) => i + 1)
  for (let i = values.length - 1; i > 0; i--) { const j = rand(i + 1); [values[i], values[j]] = [values[j], values[i]] }
  const make = list => {
    if (!list.length) return null
    const [head, ...rest] = list
    const cut = rand(rest.length + 1)
    return { value: head, left: make(rest.slice(0, cut)), right: make(rest.slice(cut)) }
  }
  return make(values)
}

const hasPython = spawnSync('python3', ['--version']).status === 0

test('a mixed tree is rebuilt exactly', () => {
  const run = buildTrace({ preorder: [5, 3, 1, 4, 8, 7, 9], inorder: [1, 3, 4, 5, 7, 8, 9] })
  assert.equal(run.result.value, 5)
  assert.equal(run.result.left.value, 3)
  assert.equal(run.result.right.value, 8)
  assert.deepEqual(preorderOf(run.result), [5, 3, 1, 4, 8, 7, 9])
  assert.deepEqual(inorderOf(run.result), [1, 3, 4, 5, 7, 8, 9])
})

test('single node, left chain and right chain', () => {
  assert.equal(buildTrace({ preorder: [7], inorder: [7] }).result.left, null)
  const left = buildTrace({ preorder: [4, 3, 2, 1], inorder: [1, 2, 3, 4] }).result
  assert.deepEqual(preorderOf(left), [4, 3, 2, 1])
  assert.equal(left.right, null)
  const right = buildTrace({ preorder: [1, 2, 3], inorder: [1, 2, 3] }).result
  assert.equal(right.left, null)
  assert.deepEqual(inorderOf(right), [1, 2, 3])
})

test('random trees reproduce their traversals', () => {
  for (let t = 0; t < 200; t++) {
    const tree = randomTree(1 + rand(12))
    const pre = preorderOf(tree)
    const ino = inorderOf(tree)
    const rebuilt = buildTrace({ preorder: pre, inorder: ino }).result
    assert.deepEqual(preorderOf(rebuilt), pre)
    assert.deepEqual(inorderOf(rebuilt), ino)
  }
})

test('inconsistent traversals are rejected during the trace', () => {
  assert.throws(() => buildTrace({ preorder: [1, 3, 2], inorder: [2, 1, 3] }), /disagree/)
})

test('parser rejects malformed input and states the visual limit', () => {
  assert.throws(() => parseInput('{"preorder":[1,2],"inorder":[1]}'), /same length/)
  assert.throws(() => parseInput('{"preorder":[1,1],"inorder":[1,1]}'), /distinct/)
  assert.throws(() => parseInput('{"preorder":[1,2],"inorder":[1,3]}'), /same values/)
  assert.throws(() => parseInput('{"preorder":[],"inorder":[]}'), /1 to 20/)
  assert.throws(() => parseInput('[1,2]'), /preorder and inorder/)
  assert.throws(() => parseInput('not json'), /JSON object/)
  assert.deepEqual(parseInput('{"preorder":[2,1,3],"inorder":[1,2,3]}'), { preorder: [2, 1, 3], inorder: [1, 2, 3] })
})

test('frames name known phases and existing lines; each frame has a snapshot; the last frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ preorder: [5, 3, 1, 4, 8, 7, 9], inorder: [1, 3, 4, 5, 7, 8, 9] }))
  for (const frame of run.frames) assert.ok(frame.snapshot, 'frame has a snapshot')
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).snapshot.tree.value, 5)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ preorder: [5, 3, 1, 4, 8, 7, 9], inorder: [1, 3, 4, 5, 7, 8, 9] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution rebuilds trees that reproduce the traversals', { skip: !hasPython }, () => {
  const cases = []
  for (let t = 0; t < 80; t++) {
    const tree = randomTree(1 + rand(10))
    cases.push({ preorder: preorderOf(tree), inorder: inorderOf(tree) })
  }
  const script = `${python}
import json, sys
def to_lists(node):
    pre, ino = [], []
    def walk_pre(n):
        if n is None: return
        pre.append(n.val); walk_pre(n.left); walk_pre(n.right)
    def walk_in(n):
        if n is None: return
        walk_in(n.left); ino.append(n.val); walk_in(n.right)
    walk_pre(node); walk_in(node)
    return pre, ino
cases = json.loads(sys.argv[1])
out = []
for c in cases:
    pre, ino = to_lists(build_tree(c['preorder'], c['inorder']))
    out.append({'preorder': pre, 'inorder': ino})
print(json.dumps(out))`
  const out = spawnSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  assert.equal(out.status, 0, out.stderr)
  const results = JSON.parse(out.stdout)
  cases.forEach((c, index) => assert.deepEqual(results[index], c, `case ${index}`))
})
