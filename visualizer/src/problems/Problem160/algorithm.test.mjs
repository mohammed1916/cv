import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build node objects here, put list A's nodes in a Set, then walk list B
// and return the first of its nodes that is in the Set (identity, not value).
// Tail nodes carry the tag 't0' for their first node so the result can be compared by name.
function oracle({ a, b, tail }) {
  const tailNodes = tail.map((value, i) => ({ tag: `t${i}`, value, next: null }))
  tailNodes.forEach((node, i) => { node.next = tailNodes[i + 1] ?? null })
  const make = values => {
    const nodes = values.map(value => ({ tag: null, value, next: null }))
    const chain = [...nodes, ...tailNodes]
    chain.forEach((node, i) => { node.next = chain[i + 1] ?? null })
    return chain[0] ?? null
  }
  const headA = make(a)
  const headB = make(b)
  const inA = new Set()
  for (let node = headA; node; node = node.next) inA.add(node)
  for (let node = headB; node; node = node.next) {
    if (inA.has(node)) return node.tag ?? 'node'
  }
  return 'null'
}

const SAMPLES = [
  { a: [3, 7, 11, 15], b: [2, 6], tail: [19, 23, 27, 31] },
  { a: [4, 8, 12], b: [4, 8, 12], tail: [] },
  { a: [], b: [], tail: [5, 9, 13] },
  { a: [], b: [2, 4, 6], tail: [17, 21] },
  { a: [], b: [], tail: [9] },
  { a: [5, 5], b: [5, 5, 5], tail: [5] },
  { a: [0, 99, 0, 99, 0, 99, 0, 99, 0, 99, 0, 99, 0, 99, 0, 99, 0, 99, 0, 99], b: [0], tail: [99] },
  { a: [18, 64, 73, 88, 20, 14, 67, 90], b: [20, 55, 68, 30, 32, 62], tail: [23, 46, 63, 71, 44, 11, 26, 52, 53, 48] },
]

test('sample lists give the same intersection as the identity-set oracle', () => {
  for (const input of SAMPLES) {
    assert.equal(buildTrace(input).result, oracle(input), JSON.stringify(input))
  }
})

test('random lists with and without a shared tail match the oracle', () => {
  let seed = 160
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  for (let t = 0; t < 300; t++) {
    const list = () => Array.from({ length: rnd(6) }, () => rnd(4))
    const input = { a: list(), b: list(), tail: list() }
    assert.equal(buildTrace(input).result, oracle(input), JSON.stringify(input))
  }
})

test('equal values in different nodes do not count as an intersection', () => {
  assert.equal(buildTrace({ a: [5, 5], b: [5, 5, 5], tail: [] }).result, 'null')
})

test('frames name known phases and existing pseudocode lines, and finish with done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of SAMPLES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).pa, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace(SAMPLES[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput accepts the documented JSON shape and rejects bad values', () => {
  assert.deepEqual(parseInput('{"a":[1],"b":[],"tail":[2]}'), { a: [1], b: [], tail: [2] })
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('{"a":[100],"b":[],"tail":[]}'), /0 to 99/)
  assert.throws(() => parseInput('{"a":[1],"b":[],"tail":[1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9,1,2,3]}'), /up to 20/)
})

test('Python solution agrees with the oracle using real node objects', () => {
  const harness = `${python}
import json, sys
class Node:
    def __init__(self, tag, value):
        self.tag, self.value, self.next = tag, value, None
cases = json.loads(sys.argv[1])
out = []
for case in cases:
    tail = [Node(f"t{i}", v) for i, v in enumerate(case["tail"])]
    for i in range(len(tail) - 1):
        tail[i].next = tail[i + 1]
    def make(values, prefix):
        own = [Node(None, v) for v in values]
        chain = own + tail
        for i in range(len(chain) - 1):
            chain[i].next = chain[i + 1]
        return chain[0] if chain else None
    head_a = make(case["a"], "a")
    head_b = make(case["b"], "b")
    node = getIntersectionNode(head_a, head_b)
    out.append("null" if node is None else (node.tag or "node"))
print(json.dumps(out))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-c', harness, JSON.stringify(SAMPLES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  SAMPLES.forEach((input, index) => assert.equal(results[index], oracle(input), JSON.stringify(input)))
})
