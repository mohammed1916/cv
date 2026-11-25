import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep the 1st, 3rd, 5th... values in order, then the 2nd, 4th, 6th... values.
function oracle(values) {
  return [...values.filter((_, i) => i % 2 === 0), ...values.filter((_, i) => i % 2 === 1)]
}

function random(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

test('fixed lists and seeded random lists match the odd-then-even oracle', () => {
  const next = random(3)
  const cases = [[], [7], [7, 13], [1, 2, 3], [1, 2, 3, 4], [12, 5, 19, 5, 3, 14, 8, 21, 6]]
  for (let n = 0; n < 300; n++) {
    const length = Math.floor(next() * 25)
    cases.push(Array.from({ length }, () => Math.floor(next() * 41) - 20))
  }
  for (const values of cases) {
    assert.deepEqual(buildTrace({ values }).result, oracle(values), JSON.stringify(values))
  }
})

test('parseInput checks shape, verified official bounds and the visual limit', () => {
  assert.throws(() => parseInput('{"values":[1.5]}'), /integers/)
  assert.throws(() => parseInput('{"values":"abc"}'), /integers/)
  assert.throws(() => parseInput('{"values":[1000001]}'), /-10\^6/)
  assert.throws(() => parseInput(JSON.stringify({ values: Array(41).fill(0) })), /Visual limit/)
  assert.deepEqual(parseInput('{"values":[]}'), { values: [] })
})

test('frames name known phases and existing pseudocode lines; next snapshots are copies', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[], [4], [1, 2, 3, 4, 5], [9, 8, 7, 6]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ values }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, oracle(values))
    run.frames.forEach(frame => assert.equal(frame.next.length, values.length))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ values: [1, 2, 3, 4, 5, 6] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and random lists', () => {
  const next = random(17)
  const cases = [[], [1], [1, 2], [1, 2, 3, 4, 5], [12, 5, 19, 5, 3, 14, 8, 21, 6]]
  for (let n = 0; n < 120; n++) {
    const length = Math.floor(next() * 20)
    cases.push(Array.from({ length }, () => Math.floor(next() * 41) - 20))
  }
  const script = `${python}
class ListNode:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt
import json,sys
def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head
def to_list(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
print(json.dumps([to_list(odd_even_list(build(v))) for v in json.load(sys.stdin)]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { input: JSON.stringify(cases), encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((values, index) => assert.deepEqual(results[index], oracle(values), JSON.stringify(values)))
})
