import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/range-sum-query-mutable.js'

// Independent oracle: keep a plain array and sum the slice for every query.
function oracle({ nums, operations }) {
  const values = [...nums]
  const out = []
  for (const op of operations) {
    if (op.type === 'update') values[op.index] = op.value
    else out.push(values.slice(op.left, op.right + 1).reduce((sum, value) => sum + value, 0))
  }
  return out
}

// Deterministic pseudo-random cases so failures reproduce exactly.
function seededCases(count) {
  let seed = 991
  const next = max => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed % max
  }
  return Array.from({ length: count }, () => {
    const n = 1 + next(12)
    const nums = Array.from({ length: n }, () => next(201) - 100)
    const operations = Array.from({ length: 1 + next(20) }, () => {
      if (next(2) === 0) return { type: 'update', index: next(n), value: next(201) - 100 }
      const left = next(n)
      const right = left + next(n - left)
      return { type: 'sumRange', left, right }
    })
    return { nums, operations }
  })
}

test('every preset and seeded case matches the array oracle', () => {
  const cases = [...presets, ...seededCases(200)]
  for (const testCase of cases) {
    const run = buildTrace(parseInput(JSON.stringify(testCase)))
    assert.deepEqual(run.result, oracle(testCase), JSON.stringify(testCase))
  }
})

test('rejects values, indices and ranges outside the official rules, and the visual limit', () => {
  assert.throws(() => parseInput('nope'), /Enter JSON/)
  assert.throws(() => parseInput('{"nums":[101],"operations":[]}'), /-100 to 100/)
  assert.throws(() => parseInput('{"nums":[1],"operations":[{"type":"update","index":1,"value":0}]}'), /between 0 and 0/)
  assert.throws(() => parseInput('{"nums":[1,2],"operations":[{"type":"sumRange","left":1,"right":0}]}'), /0 <= left <= right/)
  assert.throws(() => parseInput('{"nums":[1],"operations":[{"type":"min","left":0,"right":0}]}'), /update" or "sumRange/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(65).fill(1), operations: [] })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and end with the answers', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).results, run.result)
    run.frames.forEach(frame => assert.equal(frame.tree.length, preset.nums.length + 1))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and seeded cases', () => {
  const cases = [...presets, ...seededCases(60)]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nout=[]\nfor c in cases:\n    obj=NumArray(c['nums'])\n    res=[]\n    for op in c['operations']:\n        if op['type']=='update': obj.update(op['index'],op['value'])\n        else: res.append(obj.sumRange(op['left'],op['right']))\n    out.append(res)\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((testCase, index) => assert.deepEqual(results[index], oracle(testCase), JSON.stringify(testCase)))
})
