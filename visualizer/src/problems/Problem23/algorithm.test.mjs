import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: concatenate every list and sort. The output values must equal this.
const oracle = lists => lists.flat().sort((a, b) => a - b)

// Deterministic pseudo-random sorted lists (a small linear congruential generator), so the
// test is repeatable and includes empty lists, duplicates and negative values.
function seededCases(count) {
  let seed = 12345
  const next = modulus => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed % modulus
  }
  const cases = []
  for (let c = 0; c < count; c++) {
    const k = next(5)
    const lists = Array.from({ length: k }, () => {
      const length = next(5)
      return Array.from({ length }, () => next(7) - 3).sort((a, b) => a - b)
    })
    cases.push(lists)
  }
  return cases
}

test('seeded random cases with duplicates and empty lists match the sorted-concatenation oracle', () => {
  for (const lists of seededCases(400)) {
    const run = buildTrace(lists)
    assert.deepEqual(run.result, oracle(lists), JSON.stringify(lists))
  }
})

test('presets: interleaved, empty streams, no streams, one stream and all equal', () => {
  const cases = [
    [[-9, 2, 14], [-7, 4, 19], [-3, 8, 12], [0, 6, 21]],
    [[], [3, 8], [], [-2, 9]],
    [],
    [[2, 6, 11]],
    [[4, 4], [4], [4, 4]],
  ]
  for (const lists of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(lists))
    assert.deepEqual(run.result, oracle(lists))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('the heap is a valid min-heap in every frame, ordered by value then list index', () => {
  const run = buildTrace([[1, 4, 5], [1, 3, 4], [2, 6]])
  const before = (a, b) => a.val < b.val || (a.val === b.val && a.list < b.list)
  for (const frame of run.frames) {
    frame.heap.forEach((entry, index) => {
      if (index > 0) assert.ok(!before(entry, frame.heap[(index - 1) >> 1]), 'heap property holds')
    })
  }
})

test('each list appears at most once in the heap, so the heap ordering is total', () => {
  for (const lists of seededCases(60)) {
    for (const frame of buildTrace(lists).frames) {
      const owners = frame.heap.map(entry => entry.list)
      assert.equal(new Set(owners).size, owners.length)
    }
  }
})

test('frames name known phases and pseudocode lines; snapshots are independent copies', () => {
  const run = assertWorkspaceRun(algorithm, buildTrace([[1, 3], [2]]))
  assert.notEqual(run.frames[0].lists, run.frames[1].lists)
  assert.equal(run.frames.at(-1).merged.length, 3)
})

test('rejects inputs outside the official constraints and the visual limits', () => {
  assert.throws(() => parseInput('[1,2]'), /Each list must be an array/)
  assert.throws(() => parseInput('{}'), /list of lists/)
  assert.throws(() => parseInput('[[2,1]]'), /sorted/)
  assert.throws(() => parseInput('[[1.5]]'), /integers/)
  assert.throws(() => parseInput('[[20000]]'), /-10000 to 10000/)
  assert.throws(() => parseInput(JSON.stringify([Array.from({ length: 501 }, (_, i) => i)])), /at most 500/)
})

test('visual limits are reported as visual limits and the solver still accepts the official size', () => {
  const thirteen = JSON.stringify(Array.from({ length: 13 }, () => []))
  assert.throws(() => parseInput(thirteen), /Visual limit: the trace draws at most 12 lists/)
  const many = JSON.stringify([Array.from({ length: 201 }, (_, i) => i)])
  assert.throws(() => parseInput(many), /Visual limit: the trace shows at most 200 values/)
  // The solver itself has no visual limit: a 201-value list merges correctly.
  const values = Array.from({ length: 201 }, (_, i) => i)
  assert.deepEqual(buildTrace([values, []]).result, values)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[1, 2], [3]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on seeded random cases', t => {
  const cases = seededCases(120)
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
print(json.dumps([to_values(merge_k_lists([to_list(values) for values in case])) for case in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return t.skip('python3 is not installed')
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((lists, index) => assert.deepEqual(results[index], oracle(lists), JSON.stringify(lists)))
})
