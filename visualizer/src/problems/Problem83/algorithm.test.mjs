import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredPresets from '../../config/examples/local--83.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep the first value of each run of equal values.
function oracle(values) {
  return values.filter((value, index) => index === 0 || value !== values[index - 1])
}

// Every non-decreasing list of length 0..6 over values 0..2.
function sortedLists() {
  const lists = [[]]
  const extend = (list, lastValue) => {
    if (list.length === 6) return
    for (let value = lastValue; value <= 2; value++) {
      const next = [...list, value]
      lists.push(next)
      extend(next, value)
    }
  }
  extend([], 0)
  return lists
}

test('every short sorted list matches the run-based oracle', () => {
  for (const values of sortedLists()) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(values))).result, oracle(values), JSON.stringify(values))
  }
})

test('rejects unsorted, non-integer and over-limit inputs', () => {
  assert.throws(() => parseInput('[2,1]'), /ascending/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput('[101]'), /-100 to 100/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 61 }, () => 1))), /Visual limit/)
})

test('empty input is valid and yields an empty list', () => {
  const run = buildTrace(parseInput('[]'))
  assert.deepEqual(run.result, [])
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[], [5], [1, 1, 2], [1, 1, 1, 2, 2, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(values))))
    assert.deepEqual(run.frames.at(-1).nodes, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,1,2,3,3]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('the authored presets are valid inputs and match the oracle', () => {
  for (const preset of authoredPresets) {
    const parsed = parseInput(JSON.stringify(preset.input))
    assert.deepEqual(buildTrace(parsed).result, oracle(parsed), preset.label)
  }
})

test('Python solution agrees with the oracle on the lists above', () => {
  const lists = [...sortedLists(), ...authoredPresets.map(preset => preset.input)]
  const script = `${python}
import json, sys
def build(values):
    head = None
    for value in reversed(values):
        head = ListNode(value, head)
    return head
def values_of(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
out = [values_of(delete_duplicates(build(v))) for v in json.loads(sys.argv[1])]
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(lists)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(output)
  lists.forEach((values, index) => assert.deepEqual(results[index], oracle(values), JSON.stringify(values)))
})
