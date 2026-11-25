import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: no recursion or trace. Each N-ary node's first child is its binary left
// child, and each later child is the binary right child of the child before it.
function oracleLinks(root) {
  const links = new Map()
  const visit = node => {
    links.set(node.val, { left: node.children[0]?.val ?? null, right: links.get(node.val)?.right ?? null })
    node.children.forEach((child, index) => {
      links.set(child.val, { left: links.get(child.val)?.left ?? null, right: node.children[index + 1]?.val ?? null })
      visit(child)
    })
  }
  if (root) visit(root)
  return links
}

// Decoding the binary tree must reproduce the original child lists in order (round trip).
function decodeChildren(binaryLinks, val) {
  const children = []
  let child = binaryLinks.get(val)?.left ?? null
  while (child !== null) {
    children.push(child)
    child = binaryLinks.get(child)?.right ?? null
  }
  return children
}

function treeFromSpec(spec) {
  return spec === null ? null : { val: spec.val, children: spec.children.map(treeFromSpec) }
}

function specOf(node) {
  return { val: node.val, children: node.children.map(specOf) }
}

// Seeded random N-ary trees with unique values 0..N-1.
function randomTree(seed, size) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const nodes = Array.from({ length: size }, (_, val) => ({ val, children: [] }))
  for (let index = 1; index < size; index++) {
    const parent = nodes[Math.floor(next() * index)]
    parent.children.push(nodes[index])
  }
  return nodes[0]
}

test('the trace links match the independent oracle on random trees and keep child order on decode', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const size = 1 + (seed % 25)
    const root = randomTree(seed, size)
    const run = buildTrace({ root, count: size })
    const expected = oracleLinks(root)
    const actual = new Map()
    for (const link of run.result.links) {
      const entry = actual.get(link.from) ?? { left: null, right: null }
      entry[link.side] = link.to
      actual.set(link.from, entry)
    }
    for (const [val, { left, right }] of expected) {
      assert.equal(actual.get(val)?.left ?? null, left, `left of ${val}, seed ${seed}`)
      assert.equal(actual.get(val)?.right ?? null, right, `right of ${val}, seed ${seed}`)
    }
    // Round trip: walking left then right links rebuilds each original child list.
    const binary = new Map([...expected.keys()].map(val => [val, { left: actual.get(val)?.left ?? null, right: actual.get(val)?.right ?? null }]))
    const walk = node => {
      assert.deepEqual(decodeChildren(binary, node.val), node.children.map(child => child.val), `children of ${node.val}`)
      node.children.forEach(walk)
    }
    walk(root)
  }
})

test('presets and notation edge cases parse to the expected trees', () => {
  assert.deepEqual(specOf(parseInput('17').root), { val: 17, children: [] })
  assert.deepEqual(specOf(parseInput('10->20,30,40->50,60,70->80,90').root), {
    val: 10,
    children: [
      { val: 20, children: [] },
      { val: 30, children: [] },
      { val: 40, children: [
        { val: 50, children: [] },
        { val: 60, children: [] },
        { val: 70, children: [
          { val: 80, children: [] },
          { val: 90, children: [] },
        ] },
      ] },
    ],
  })
  assert.equal(parseInput('').root, null)
})

test('parser rejects malformed notation, duplicates and oversize trees', () => {
  assert.throws(() => parseInput('1,2->3'), /one root value/)
  assert.throws(() => parseInput('1->'), /between the arrows/)
  assert.throws(() => parseInput('1->2,2'), /more than once/)
  assert.throws(() => parseInput('1->-2'), /not a value/)
  const big = `0->${Array.from({ length: 30 }, (_, i) => i + 1).join(',')}`
  assert.throws(() => parseInput(big), /visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the workspace contract accepts them', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['', '17', '10->20,30,40->50,60,70->80,90', '3->5,7,9,11,13']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `no python map for line ${frame.activeLine}`)
  }
})

test('the Python encoder agrees with the oracle on the presets and random trees', () => {
  const trees = [
    treeFromSpec({ val: 10, children: [
      { val: 20, children: [] }, { val: 30, children: [] },
      { val: 40, children: [{ val: 50, children: [] }, { val: 60, children: [] }] },
    ] }),
    treeFromSpec({ val: 17, children: [] }),
    null,
    randomTree(9, 18),
  ].map(tree => (tree === null ? null : specOf(tree)))
  const harness = `${python}
import json, sys
def build(spec):
    if spec is None:
        return None
    return NaryNode(spec['val'], [build(c) for c in spec['children']])
def dump(binary):
    out = {}
    stack = [binary] if binary else []
    while stack:
        node = stack.pop()
        out[str(node.val)] = [node.left.val if node.left else None, node.right.val if node.right else None]
        for child in (node.left, node.right):
            if child:
                stack.append(child)
    return out
specs = json.loads(sys.argv[1])
print(json.dumps([dump(encode(build(s))) for s in specs]))`
  let output
  try {
    output = execFileSync('python3', ['-c', harness, JSON.stringify(trees)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(output)
  trees.forEach((spec, index) => {
    const expected = oracleLinks(spec ? treeFromSpec(spec) : null)
    const actual = results[index]
    assert.equal(Object.keys(actual).length, expected.size, `tree ${index} size`)
    for (const [val, { left, right }] of expected) {
      assert.deepEqual(actual[String(val)], [left, right], `tree ${index}, node ${val}`)
    }
  })
})
