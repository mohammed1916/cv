import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle, expressed on preorder lists instead of trees.
// The inorder list must lose exactly the key. For a node with at most one child the preorder loses
// that node; for a node with two children the key's slot takes the successor's value and the
// successor's slot disappears from the right subtree.
function oracleExpectation(preorderWithShape, key) {
  // preorderWithShape: array of {val, left, right} nodes in preorder, as nested objects.
  const toList = node => (node ? [node.val, ...toList(node.left), ...toList(node.right)] : [])
  const clone = node => (node ? { val: node.val, left: clone(node.left), right: clone(node.right) } : null)
  const removeFirst = (node, target) => {
    // Recursively find the first node with value target; splice it out using the leaf/one-child rule
    // or the two-child rule. Written separately from the solver: it works on preorder lists.
    if (!node) return null
    if (node.val === target) {
      if (!node.left) return node.right
      if (!node.right) return node.left
      let successor = node.right
      while (successor.left) successor = successor.left
      const value = successor.val
      const copyRoot = clone(node)
      copyRoot.val = value
      copyRoot.right = removeFirst(copyRoot.right, value)
      return copyRoot
    }
    const copyNode = clone(node)
    if (target < node.val) copyNode.left = removeFirst(copyNode.left, target)
    else copyNode.right = removeFirst(copyNode.right, target)
    return copyNode
  }
  const original = preorderWithShape
  const present = toList(original).includes(key)
  return { list: toList(present ? removeFirst(original, key) : original) }
}

function insertAll(values) {
  let root = null
  const insert = (node, val) => {
    if (node === null) return { val, left: null, right: null }
    if (val < node.val) node.left = insert(node.left, val)
    else node.right = insert(node.right, val)
    return node
  }
  for (const value of values) root = insert(root, value)
  return root
}

function inorder(node, out = []) {
  if (node) { inorder(node.left, out); out.push(node.val); inorder(node.right, out) }
  return out
}

function levelOrder(root) {
  if (!root) return []
  const out = []
  const queue = [root]
  for (let index = 0; index < queue.length; index++) {
    const node = queue[index]
    if (node == null) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left ?? null, node.right ?? null)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

// Deterministic sample: a BST with distinct values and a key that is sometimes absent.
function samples(count) {
  let seed = 20260450
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  return Array.from({ length: count }, () => {
    const size = 1 + Math.floor(next() * 9)
    const pool = new Set()
    while (pool.size < size) pool.add(Math.floor(next() * 40) - 20)
    const values = [...pool]
    const key = Math.floor(next() * 44) - 22
    return { values, key }
  })
}

test('deleting from random BSTs matches the preorder oracle and keeps the BST order', () => {
  for (const { values, key } of samples(250)) {
    const root = insertAll(values)
    const expected = oracleExpectation(root, key).list
    const run = buildTrace({ root, key: key })
    const actual = []
    const walk = node => { if (node) { actual.push(node.val); walk(node.left); walk(node.right) } }
    walk(run.result)
    assert.deepEqual(actual, expected, `values=${values} key=${key}`)
    const remaining = values.filter(value => value !== key).sort((a, b) => a - b)
    assert.deepEqual(inorder(run.result), remaining, `inorder values=${values} key=${key}`)
  }
})

test('authored presets: two children, root, leaf and absent key', async () => {
  const { default: presets } = await import('../../config/examples/delete-node-in-a-bst.js')
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify({ tree: preset.root, key: preset.key }))
    const run = buildTrace(parsed)
    const remaining = preset.root.filter(value => value !== null && value !== preset.key).sort((a, b) => a - b)
    assert.deepEqual(inorder(run.result), remaining, preset.label)
  }
})

test('rejects malformed input, duplicate values, non-BST trees and out-of-range keys', () => {
  assert.throws(() => parseInput('[5,3]'), /"tree"/)
  assert.throws(() => parseInput('{"tree":[5,3,6],"key":1000000}'), /key/)
  assert.throws(() => parseInput('{"tree":[5,5],"key":5}'), /unique/)
  assert.throws(() => parseInput('{"tree":[2,3,1],"key":2}'), /binary search tree/)
  assert.throws(() => parseInput('nope'), /JSON/)
})

test('frames name known phases and existing pseudocode lines; the final frame is the updated root', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"tree":[5,3,6,2,4,null,7],"key":3}')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).tree, run.result)
  assert.deepEqual(levelOrder(run.result), [5, 4, 6, 2, null, null, 7])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"tree":[5,3,6,2,4,null,7],"key":5}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python delete_node agrees with the oracle', () => {
  const cases = samples(60)
  const script = `${python}
import json, sys
def build(values):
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
def to_level(root):
    if root is None:
        return []
    out, queue = [], [root]
    for node in queue:
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        queue.extend([node.left, node.right])
    while out and out[-1] is None:
        out.pop()
    return out
results = []
for case in json.loads(sys.argv[1]):
    root = build(case['tree'])
    results.append(to_level(delete_node(root, case['key'])))
print(json.dumps(results))
`
  const inputs = cases.map(({ values, key }) => ({ tree: levelOrder(insertAll(values)), key }))
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.deepEqual(results[index], levelOrder(run.result), `input=${JSON.stringify(input)}`)
  })
})
