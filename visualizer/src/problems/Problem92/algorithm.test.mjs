import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: copy the array, reverse the slice between the 1-based positions.
function oracle(list, left, right) {
  return [...list.slice(0, left - 1), ...list.slice(left - 1, right).reverse(), ...list.slice(right)]
}

// Deterministic pseudo-random lists so the test is repeatable.
function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

test('random small lists and windows match the array oracle', () => {
  const random = seeded(92)
  for (let trial = 0; trial < 400; trial++) {
    const n = 1 + Math.floor(random() * 9)
    const list = Array.from({ length: n }, () => Math.floor(random() * 11) - 5)
    const left = 1 + Math.floor(random() * n)
    const right = left + Math.floor(random() * (n - left + 1))
    const run = buildTrace(parseInput(JSON.stringify({ list, left, right })))
    assert.deepEqual(run.result, oracle(list, left, right), JSON.stringify({ list, left, right }))
  }
})

test('rejects malformed input and out-of-range positions', () => {
  assert.throws(() => parseInput('not json'), /Enter JSON/)
  assert.throws(() => parseInput('{"list": 3, "left": 1, "right": 1}'), /must be an array/)
  assert.throws(() => parseInput('{"list": [1,2], "left": 2, "right": 1}'), /1 <= left <= right/)
  assert.throws(() => parseInput('{"list": [1,2], "left": 1, "right": 3}'), /1 <= left <= right/)
  assert.throws(() => parseInput('{"list": [600], "left": 1, "right": 1}'), /-500 to 500/)
})

test('frames name known phases and lines, and every frame copies its own chain', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"list":[3,7,11,15,19],"left":2,"right":4}')))
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'done')
  assert.deepEqual(last.chain.map(node => node.val), run.result)
  // Earlier frames keep the chain as it was then; the first frame still shows the original order.
  assert.deepEqual(run.frames[0].chain.map(node => node.val), [3, 7, 11, 15, 19])
  assert.notEqual(run.frames[0].chain, run.frames.at(-1).chain)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"list":[1,2,3],"left":1,"right":3}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and boundary cases', () => {
  const cases = [
    { list: [3, 7, 11, 15, 19, 23, 27, 31], left: 3, right: 7 },
    { list: [4, 8, 12, 16], left: 1, right: 4 },
    { list: [5, 9, 13, 17], left: 2, right: 2 },
    { list: [2, 6, 10, 14, 18], left: 3, right: 5 },
    { list: [-5], left: 1, right: 1 },
  ]
  const script = `${python}
import json,sys
def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out
def build(values):
    dummy = ListNode(0)
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next
cases = json.loads(sys.argv[1])
print(json.dumps([to_list(Solution().reverseBetween(build(c["list"]), c["left"], c["right"])) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.list, c.left, c.right)))
})
