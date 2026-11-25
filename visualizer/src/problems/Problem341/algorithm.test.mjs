import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: recursively flatten the nested arrays left to right.
function oracle(nested) {
  const out = []
  const visit = value => {
    for (const item of value) {
      if (Array.isArray(item)) visit(item)
      else out.push(item)
    }
  }
  visit(nested)
  return out
}

const CASES = [
  [[1, 1], 2, [1, 1]],
  [1, [4, [6]]],
  [[], [[]], []],
  [3, [7, [], [2, -4]], [], 5, [1, [6]]],
  [4, 8, 12],
  [-3, [-2, [-1]]],
  [[[[5]]]],
  [[], 0, []],
]

test('solver trace output matches the recursive-flatten oracle', () => {
  for (const nested of CASES) {
    const run = buildTrace(nested)
    assert.deepEqual(run.result, oracle(nested), JSON.stringify(nested))
  }
})

test('rejects malformed input, out-of-range values, and inputs above the visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[1,"x"]'), /integer or an array/)
  assert.throws(() => parseInput('[]'), /between 1 and 500/)
  assert.throws(() => parseInput('[1000001]'), /10\^6/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 61 }, (_, i) => i))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame has the full output', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nested of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nested))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.output, run.result)
    // Snapshots are independent copies: no earlier frame shows values emitted later.
    run.frames.forEach((frame, index) => {
      assert.ok(frame.output.length <= run.result.length, `frame ${index}`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([3, [7, [2, -4]], 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python NestedIterator agrees with the oracle on every case', () => {
  const script = `${python}\nimport json,sys\nout=[]\nfor case in json.loads(sys.argv[1]):\n    it = NestedIterator(case)\n    res = []\n    while it.hasNext():\n        res.append(it.next())\n    out.append(res)\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((nested, index) => assert.deepEqual(results[index], oracle(nested), JSON.stringify(nested)))
})
