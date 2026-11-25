import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: rotating right by k is the same as moving the last k % n values to the front.
function oracle(list, k) {
  const n = list.length
  if (n === 0) return []
  const shift = k % n
  if (shift === 0) return [...list]
  return [...list.slice(n - shift), ...list.slice(0, n - shift)]
}

test('every small list and rotation amount matches the slice oracle', () => {
  const lists = [[], [7], [1, 2], [1, 2, 3], [4, 9, 14], [0, -1, 5, 8], [3, 7, 11, 15, 19, 23, 27, 31]]
  for (const list of lists) {
    for (let k = 0; k <= list.length * 3 + 2; k++) {
      const run = buildTrace(parseInput(JSON.stringify({ list, k })))
      assert.deepEqual(run.result, oracle(list, k), `list=${JSON.stringify(list)} k=${k}`)
    }
  }
})

test('large rotation amounts reduce modulo the length', () => {
  const list = [2, 6, 10, 14]
  for (const k of [11, 2_000_000_000, 1_000_000_007]) {
    assert.deepEqual(buildTrace({ list, k }).result, oracle(list, k), `k=${k}`)
  }
})

test('rejects inputs outside the official constraints and malformed JSON', () => {
  assert.throws(() => parseInput('[1,2]'), /list must be an array|JSON object|must be/)
  assert.throws(() => parseInput('{"list":[1,2],"k":-1}'), /k must be/)
  assert.throws(() => parseInput('{"list":[1,2],"k":2000000001}'), /k must be/)
  assert.throws(() => parseInput('{"list":[101],"k":1}'), /from -100 to 100/)
  assert.throws(() => parseInput('{"list":[1.5],"k":1}'), /from -100 to 100/)
  assert.throws(() => parseInput('{"list":"12","k":1}'), /must be an array/)
  assert.throws(() => parseInput('{"list":' + JSON.stringify(Array(501).fill(1)) + ',"k":1}'), /at most 500/)
})

test('traces are valid workspace runs with snapshot frames', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ list: [], k: 2 }, { list: [5], k: 1 }, { list: [3, 7, 11, 15], k: 3 }, { list: [4, 9, 14], k: 0 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    // Each frame holds its own node objects, so an earlier frame keeps its earlier links.
    const first = run.frames[0].nodes
    assert.equal(first.length, input.list.length)
    run.frames.forEach((frame, index) => {
      assert.equal(frame.nodes.length, input.list.length)
      if (index > 0) assert.notEqual(frame.nodes, run.frames[index - 1].nodes)
    })
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ list: [1, 2, 3, 4], k: 5 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [
    [[], 3],
    [[17], 8],
    [[1, 2], 1],
    [[3, 7, 11, 15, 19, 23, 27, 31], 3],
    [[2, 6, 10, 14], 11],
    [[4, 9, 14], 3],
    [[4, 9, 14], 0],
  ]
  const script = `${python}
import json, sys
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt
def build(values):
    head = None
    for value in reversed(values):
        head = Node(value, head)
    return head
def to_list(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
cases = json.loads(sys.argv[1])
print(json.dumps([to_list(rotate_right(build(values), k)) for values, k in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach(([list, k], index) => assert.deepEqual(answers[index], oracle(list, k), `list=${JSON.stringify(list)} k=${k}`))
})
