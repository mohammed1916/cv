import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: two filters keep the relative order inside each side, then concatenate.
function oracle(list, x) {
  return [...list.filter(value => value < x), ...list.filter(value => value >= x)]
}

function allLists(maxLength, values) {
  const out = [[]]
  let frontier = [[]]
  for (let length = 1; length <= maxLength; length++) {
    frontier = frontier.flatMap(prefix => values.map(value => [...prefix, value]))
    out.push(...frontier)
  }
  return out
}

test('every list of up to four values from {1,3,5} matches the filter oracle for several pivots', () => {
  for (const list of allLists(4, [1, 3, 5])) {
    for (const x of [0, 3, 4, 6]) {
      const run = buildTrace(parseInput(JSON.stringify({ list, x })))
      assert.deepEqual(run.result, oracle(list, x), `list=${JSON.stringify(list)} x=${x}`)
    }
  }
})

test('rejects input outside the official constraints', () => {
  assert.throws(() => parseInput('[1,2]'), /list/)
  assert.throws(() => parseInput('{"list":[1,2],"x":201}'), /-200 to 200/)
  assert.throws(() => parseInput('{"list":[101],"x":0}'), /-100 to 100/)
  assert.throws(() => parseInput('{"list":[1.5],"x":0}'), /-100 to 100/)
  assert.throws(() => parseInput('{"list":' + JSON.stringify(new Array(201).fill(0)) + ',"x":0}'), /at most 200/)
  assert.throws(() => parseInput('not json'), /JSON/)
})

test('frames name known phases and existing pseudocode lines, and the final chain matches the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const list of [[], [9, 3, 12, 5, 7, 2, 11, 6, 4], [5, 2, 5, 7, 5, 1], [8, 11, 14]]) {
    const parsed = parseInput(JSON.stringify({ list, x: 5 }))
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.merged.map(entry => entry.val), run.result)
    assert.deepEqual(run.result, oracle(list, 5))
  }
})

test('every pseudocode line used in a frame has a non-blank Python line', () => {
  const pythonLines = python.split('\n')
  const used = new Set(buildTrace(parseInput('{"list":[1,9,2],"x":5}')).frames.map(frame => frame.activeLine))
  for (const line of used) {
    const target = pythonLineMap[line]
    assert.ok(target, `missing map for line ${line}`)
    assert.ok(pythonLines[target - 1]?.trim(), `python line ${target} is blank`)
  }
})

test('Python solution agrees with the oracle on the walkthrough presets and boundary lists', () => {
  const cases = [[], [2, 4, 6], [5, 2, 5, 7, 5, 1], [9, 3, 12, 5, 7, 2, 11, 6, 4]].flatMap(list => [0, 5, 7, 20].map(x => ({ list, x })))
  const script = `${python}
import json, sys
def build(values):
    head = None
    for value in reversed(values):
        head = ListNode(value, head)
    return head
out = []
for case in json.loads(sys.argv[1]):
    node = partition(build(case['list']), case['x'])
    values = []
    while node:
        values.append(node.val)
        node = node.next
    out.append(values)
print(json.dumps(out))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.list, c.x), `case ${JSON.stringify(c)}`))
})
