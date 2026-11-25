import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a random tree whose shape is known, so its traversals and rebuilt form can be compared directly.
function lcg(seed) {
  let state = seed
  return n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 8) % n }
}
function randomTree(size, rnd, values) {
  if (size === 0) return null
  const leftSize = rnd(size)
  const value = values.pop()
  return { value, left: randomTree(leftSize, rnd, values), right: randomTree(size - 1 - leftSize, rnd, values) }
}
function inorderOf(node, out = []) { if (node) { inorderOf(node.left, out); out.push(node.value); inorderOf(node.right, out) } return out }
function postorderOf(node, out = []) { if (node) { postorderOf(node.left, out); postorderOf(node.right, out); out.push(node.value) } return out }
const serialize = node => (node ? [node.value, serialize(node.left), serialize(node.right)] : null)

function randomCase(size, rnd) {
  const values = Array.from({ length: size }, (_, i) => i * 3 - 11)
  for (let i = values.length - 1; i > 0; i--) { const j = rnd(i + 1); [values[i], values[j]] = [values[j], values[i]] }
  const tree = randomTree(size, rnd, values)
  return { tree, inorder: inorderOf(tree), postorder: postorderOf(tree) }
}

test('rebuilt trees equal the original shape for random trees of 1 to 20 nodes', () => {
  const rnd = lcg(106)
  for (let trial = 0; trial < 300; trial++) {
    const size = 1 + rnd(20)
    const { tree, inorder, postorder } = randomCase(size, rnd)
    const run = buildTrace(parseInput(JSON.stringify({ inorder, postorder })))
    assert.deepEqual(serialize(run.result), serialize(tree), `inorder=${inorder} postorder=${postorder}`)
  }
})

test('frames obey the workspace contract and never reference later nodes', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"inorder":[3,7,12,18,24],"postorder":[3,12,7,24,18]}')))
  const countNodes = node => (node ? 1 + countNodes(node.left) + countNodes(node.right) : 0)
  const total = countNodes(run.result)
  let previous = 0
  for (const frame of run.frames) {
    const count = countNodes(frame.tree)
    assert.ok(count >= previous && count <= total, `node count went from ${previous} to ${count}`)
    previous = count
  }
  assert.equal(run.frames[0].phase, 'start')
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).tree, run.result)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"inorder":[2,1,3],"postorder":[2,3,1]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('validation rejects malformed traversals with clear messages', () => {
  assert.throws(() => parseInput('[1,2]'), /object with inorder and postorder/)
  assert.throws(() => parseInput('{"inorder":[],"postorder":[]}'), /1 to 20/)
  assert.throws(() => parseInput('{"inorder":[1,2],"postorder":[1]}'), /same length/)
  assert.throws(() => parseInput('{"inorder":[1,1],"postorder":[1,1]}'), /distinct/)
  assert.throws(() => parseInput('{"inorder":[1,2],"postorder":[1,3]}'), /same values/)
  assert.throws(() => parseInput('{"inorder":[1.5],"postorder":[1.5]}'), /integer/)
})

test('Python solution rebuilds the same trees as the oracle', () => {
  const rnd = lcg(7)
  const cases = Array.from({ length: 40 }, () => randomCase(1 + rnd(12), rnd))
  const script = `${python}
import json, sys
def ser(n):
    return None if n is None else [n.val, ser(n.left), ser(n.right)]
cases = json.loads(sys.argv[1])
print(json.dumps([ser(build_tree(c["inorder"], c["postorder"])) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases.map(c => ({ inorder: c.inorder, postorder: c.postorder })))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], serialize(c.tree), `case ${i}`))
})
