import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: delete the element whose index is length - n (its position from the front).
const oracle = (values, n) => values.filter((_, index) => index !== values.length - n)

const lists = []
for (let length = 1; length <= 6; length++) {
  for (let mask = 0; mask < 2 ** length; mask++) {
    lists.push(Array.from({ length }, (_, bit) => (mask >> bit) & 1 ? 2 : 1))
  }
}

test('every list of length 1 to 6 over two repeated values matches the oracle for every valid n', () => {
  for (const values of lists) {
    for (let n = 1; n <= values.length; n++) {
      const run = buildTrace(parseInput(`${JSON.stringify(values)}; ${n}`))
      assert.deepEqual(run.result, oracle(values, n), `values=${JSON.stringify(values)} n=${n}`)
    }
  }
})

test('representative presets, including head, tail and single-node removals', () => {
  const cases = [
    [[4, 8, 12, 16, 20, 24, 28, 32], 4],
    [[3, 7, 11, 15], 4],
    [[5, 9, 13, 17], 1],
    [[23], 1],
  ]
  for (const [values, n] of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${JSON.stringify(values)}; ${n}`)))
    assert.deepEqual(run.result, oracle(values, n))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('rejects inputs outside the official constraints and the input format', () => {
  assert.throws(() => parseInput('[1,2]'), /Format/)
  assert.throws(() => parseInput('[1,2]; 3'), /1 <= n <= list length/)
  assert.throws(() => parseInput('[1,2]; 0'), /1 <= n <= list length/)
  assert.throws(() => parseInput('[]; 1'), /1 to 30 nodes/)
  assert.throws(() => parseInput(`[${Array.from({ length: 31 }, (_, i) => i).join(',')}]; 1`), /1 to 30 nodes/)
  assert.throws(() => parseInput('[1.5]; 1'), /integer/)
})

test('frames name known phases and pseudocode lines, and the final frame carries the result', () => {
  for (const text of ['[23]; 1', '[1,2]; 2', '[1,2,3,4,5]; 2', '[9,8,7,6,5,4]; 6']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
    // Snapshots are independent copies: changing one frame does not change another.
    assert.notEqual(run.frames[0].values, run.frames[1].values)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3]; 2')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the lists above', t => {
  const cases = lists.flatMap(values => Array.from({ length: values.length }, (_, i) => [values, i + 1]))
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
print(json.dumps([to_values(remove_nth_from_end(to_list(values), n)) for values, n in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return t.skip('python3 is not installed')
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([values, n], index) => assert.deepEqual(results[index], oracle(values, n), `values=${JSON.stringify(values)} n=${n}`))
})
