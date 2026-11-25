import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/palindrome-linked-list.js'

// Independent oracle: a sequence is a palindrome exactly when it equals its reverse.
const oracle = values => values.join(',') === [...values].reverse().join(',')

// All arrays of length 1..6 over {0,1,2}, which covers odd, even, and mismatch-near-middle cases.
function smallCases() {
  const cases = []
  const extend = prefix => {
    if (prefix.length > 0) cases.push(prefix)
    if (prefix.length === 6) return
    for (const v of [0, 1, 2]) extend([...prefix, v])
  }
  extend([])
  return cases
}

test('every small array agrees with the reverse-equality oracle', () => {
  for (const values of smallCases()) {
    const run = buildTrace(parseInput(JSON.stringify(values)))
    assert.equal(run.result, oracle(values), `values=${JSON.stringify(values)}`)
  }
})

test('authored presets agree with the oracle and pass workspace validation', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example.nums))))
    assert.equal(run.result, oracle(example.nums), example.label)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('rejects malformed input and the visual node cap', () => {
  assert.throws(() => parseInput('[1,'), /JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[]'), /at least one node/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput(JSON.stringify(new Array(13).fill(1))), /Visual limit/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 2, 1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('frames are independent snapshots and the final frame matches the result', () => {
  const run = buildTrace([4, 9, 2, 7, 3, 9, 4])
  const first = run.frames[0]
  assert.equal(first.slow, 0)
  assert.equal(first.reversed.length, 0)
  assert.equal(run.frames.at(-1).result, false)
  // Earlier frames never show a later answer, and no two frames share a mutable array.
  run.frames.slice(0, -1).forEach(frame => assert.equal(frame.result, null))
  assert.equal(new Set(run.frames.map(frame => frame.values)).size, run.frames.length)
})

test('Python solution agrees with the oracle on exhaustive small cases', () => {
  const cases = smallCases()
  const script = `${python}
import json, sys
def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head
cases = json.loads(sys.argv[1])
print(json.dumps([is_palindrome(build(c)) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((values, index) => assert.equal(results[index], oracle(values), `values=${JSON.stringify(values)}`))
})
