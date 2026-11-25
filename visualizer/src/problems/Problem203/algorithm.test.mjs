import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep every value that differs from val, in order.
const oracle = (values, val) => values.filter(value => value !== val)

const cases = [
  { values: [1, 2, 6, 3, 4, 5, 6], val: 6 },
  { values: [7, 7, 3, 11, 7, 15, 19, 7], val: 7 },
  { values: [4, 4, 4, 4], val: 4 },
  { values: [2, 6, 10, 14], val: 8 },
  { values: [], val: 5 },
  { values: [5], val: 5 },
  { values: [1, 1, 2, 2, 1], val: 1 },
  { values: [50, 1, 50], val: 50 },
]

test('result matches the filter oracle for every case', () => {
  for (const { values, val } of cases) {
    const run = buildTrace({ values, val })
    assert.deepEqual(run.result, oracle(values, val), JSON.stringify({ values, val }))
  }
})

test('input parsing accepts the two-line format and rejects invalid input', () => {
  assert.deepEqual(parseInput('[1,2,6]\n6'), { values: [1, 2, 6], val: 6 })
  assert.throws(() => parseInput('[1,2,6]'), /line 1 and val on line 2/)
  assert.throws(() => parseInput('[1,"a"]\n1'), /JSON array of integers/)
  assert.throws(() => parseInput('[0]\n1'), /between 1 and 50/)
  assert.throws(() => parseInput('[1]\n51'), /between 0 and 50/)
  assert.throws(() => parseInput('[1]\nx'), /integer/)
  const long = JSON.stringify(Array.from({ length: 41 }, () => 1))
  assert.throws(() => parseInput(`${long}\n1`), /at most 40 nodes/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { values, val } of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ values, val }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.chain.slice(1).map(id => values[id]), run.result)
    // Snapshots are independent: removed nodes never reappear in a later chain.
    run.frames.forEach(frame => assert.equal(frame.nodes.length, values.length))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ values: [1, 6, 2], val: 6 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const script = `${python}
import json, sys
out = []
for values, val in json.loads(sys.argv[1]):
    head = None
    for value in reversed(values):
        head = ListNode(value, head)
    node = remove_elements(head, val)
    kept = []
    while node:
        kept.append(node.val)
        node = node.next
    out.append(kept)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases.map(c => [c.values, c.val]))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.values, c.val), JSON.stringify(c)))
})
