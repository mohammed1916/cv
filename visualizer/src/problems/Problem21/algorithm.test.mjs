import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: concatenate and sort. The merged values must equal this sorted multiset.
const oracle = (list1, list2) => [...list1, ...list2].sort((x, y) => x - y)

// All sorted lists of length 0 to 3 over the values 1, 2 and 4 (ties and gaps included).
const sortedLists = []
for (let length = 0; length <= 3; length++) {
  for (let mask = 0; mask < 3 ** length; mask++) {
    const values = []
    let rest = mask
    for (let k = 0; k < length; k++) {
      values.push([1, 2, 4][rest % 3])
      rest = Math.floor(rest / 3)
    }
    sortedLists.push(values.sort((x, y) => x - y))
  }
}

test('every pair of short sorted lists merges to the sorted concatenation', () => {
  for (const list1 of sortedLists) {
    for (const list2 of sortedLists) {
      const run = buildTrace(parseInput(`${JSON.stringify(list1)}; ${JSON.stringify(list2)}`))
      assert.deepEqual(run.result, oracle(list1, list2), `list1=${JSON.stringify(list1)} list2=${JSON.stringify(list2)}`)
    }
  }
})

test('presets: interleaved, one empty, both empty, disjoint ranges and all equal', () => {
  const cases = [
    [[-9, -2, 4, 11, 18], [-7, 4, 6, 15, 23]],
    [[], [3, 8, 13]],
    [[], []],
    [[2, 5, 8], [11, 14, 17]],
    [[6, 6], [6, 6, 6]],
  ]
  for (const [list1, list2] of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${JSON.stringify(list1)}; ${JSON.stringify(list2)}`)))
    assert.deepEqual(run.result, oracle(list1, list2))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('rejects unsorted lists, out-of-range values and malformed input', () => {
  assert.throws(() => parseInput('[1]'), /Format/)
  assert.throws(() => parseInput('[2,1]; []'), /sorted/)
  assert.throws(() => parseInput('[1.5]; []'), /integers from -100 to 100/)
  assert.throws(() => parseInput('[101]; []'), /integers from -100 to 100/)
  assert.throws(() => parseInput(`[${Array.from({ length: 51 }, () => 0).join(',')}]; []`), /at most 50/)
  assert.throws(() => parseInput('{}; []'), /JSON array/)
})

test('the attached rest is a suffix of the sorted list it came from', () => {
  const run = buildTrace({ list1: [1, 3, 5, 7], list2: [2] })
  const attach = run.frames.find(frame => frame.phase === 'attach_l1')
  // 1 is attached, then 2 from list2 is attached; list2 is now empty, so [3, 5, 7] is the rest.
  assert.deepEqual(attach.attached.map(entry => entry.val), [3, 5, 7])
  assert.deepEqual(run.result, [1, 2, 3, 5, 7])
})

test('frames name known phases and pseudocode lines; the final frame carries the result', () => {
  for (const [list1, list2] of [[[1], [2]], [[], [4, 9]], [[3, 3], [3]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ list1, list2 }))
    assert.deepEqual(run.frames.at(-1).merged.map(entry => entry.val), run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ list1: [1, 4], list2: [2, 3] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on every pair of short sorted lists', t => {
  const cases = sortedLists.flatMap(list1 => sortedLists.map(list2 => [list1, list2]))
  const script = `${python}
import json, sys
def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head
def to_values(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
cases = json.loads(sys.argv[1])
print(json.dumps([to_values(merge_two_lists(to_list(a), to_list(b))) for a, b in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return t.skip('python3 is not installed')
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([list1, list2], index) => assert.deepEqual(results[index], oracle(list1, list2), `list1=${JSON.stringify(list1)} list2=${JSON.stringify(list2)}`))
})
