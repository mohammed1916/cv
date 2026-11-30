import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

const solve = tree => buildTrace({ tree }).result

// Oracle: build the tree from the level list, collect each root-to-leaf path as a string of digits, and sum them.
function oracle(levels) {
  const nodes = levels.map((val, id) => (val === null ? null : { id, val, left: null, right: null }))
  let next = 1
  const queue = [nodes[0]]
  for (let q = 0; q < queue.length; q++) {
    const node = queue[q]
    if (next < nodes.length) { node.left = nodes[next++]; if (node.left) queue.push(node.left) }
    if (next < nodes.length) { node.right = nodes[next++]; if (node.right) queue.push(node.right) }
  }
  let total = 0
  const paths = (node, bits) => {
    if (!node) return
    const here = bits + node.val
    if (!node.left && !node.right) { total += parseInt(here, 2); return }
    paths(node.left, here)
    paths(node.right, here)
  }
  paths(nodes[0], '')
  return total
}

test('1022 hand-checked trees', () => {
  assert.equal(solve([1]), 1)
  assert.equal(solve([0]), 0)
  assert.equal(solve([1, 0, 1]), 2 + 3)
  assert.equal(solve([1, 1, null, 0, null, null, 1]), 0b110 + 0b111)
})

test('1022 parser rejects a null root and values other than 0 or 1', () => {
  assert.throws(() => parseInput('{"tree":[null]}'))
  assert.throws(() => parseInput('{"tree":[2]}'))
})

test('1022 walk matches a path-string oracle on random trees', () => {
  let seed = 1022
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const size = 1 + rnd(15)
    const levels = Array.from({ length: size }, (_, i) => (i > 0 && rnd(3) === 0 ? null : rnd(2)))
    const tree = levels
    assert.equal(solve(tree), oracle(tree), JSON.stringify(tree))
  }
})

test('1022 frames end with the total and every frame has a reason', () => {
  const run = buildTrace({ tree: [1, 0, 1] })
  assert.equal(run.frames.at(-1).total, run.result)
  assert.ok(run.frames.every(f => typeof f.message === 'string' && f.message.length > 0))
})
