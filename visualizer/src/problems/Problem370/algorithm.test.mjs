import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, getModifiedArray, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: apply every update directly to each cell of a plain array (no difference trick).
function oracle(length, updates) {
  const values = new Array(length).fill(0)
  for (const [start, end, inc] of updates) {
    for (let index = start; index <= end; index++) values[index] += inc
  }
  return values
}

function sampleCases() {
  let seed = 31337
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const cases = []
  for (let k = 0; k < 300; k++) {
    const length = 1 + Math.floor(next() * 40)
    const count = Math.floor(next() * 12)
    const updates = Array.from({ length: count }, () => {
      const start = Math.floor(next() * length)
      const end = start + Math.floor(next() * (length - start))
      return [start, end, Math.floor(next() * 201) - 100]
    })
    cases.push({ length, updates })
  }
  return cases
}

test('every sampled case matches the per-cell oracle through the trace', () => {
  for (const { length, updates } of sampleCases()) {
    const run = buildTrace({ length, updates })
    assert.deepEqual(run.result, oracle(length, updates), `length=${length} updates=${JSON.stringify(updates)}`)
  }
})

test('the unrestricted solver matches the oracle on larger inputs', () => {
  const length = 3000
  const updates = Array.from({ length: 400 }, (_, k) => {
    const start = (k * 37) % length
    const end = Math.min(length - 1, start + ((k * 91) % 500))
    return [start, end, (k % 19) - 9]
  })
  assert.deepEqual(getModifiedArray(length, updates), oracle(length, updates))
})

test('authored presets match the oracle, including the no-update case', () => {
  const presets = [
    { length: 10, updates: [[1, 6, 4], [3, 8, -2], [0, 2, 7], [7, 9, 5]] },
    { length: 6, updates: [[0, 5, 3]] },
    { length: 5, updates: [[2, 2, 9]] },
    { length: 7, updates: [] },
  ]
  for (const preset of presets) assert.deepEqual(buildTrace(preset).result, oracle(preset.length, preset.updates))
})

test('rejects malformed input and out-of-range indices', () => {
  assert.throws(() => parseInput('[1]'), /must be an object/)
  assert.throws(() => parseInput('{"length":0,"updates":[]}'), /positive integer/)
  assert.throws(() => parseInput('{"length":5}'), /must be an array/)
  assert.throws(() => parseInput('{"length":5,"updates":[[0,1]]}'), /\[start, end, inc\]/)
  assert.throws(() => parseInput('{"length":5,"updates":[[3,2,1]]}'), /0 <= start <= end < length/)
  assert.throws(() => parseInput('{"length":5,"updates":[[0,5,1]]}'), /0 <= start <= end < length/)
  assert.throws(() => parseInput('{"length":5,"updates":[[0,1,1.5]]}'), /integers/)
  assert.throws(() => parseInput('nope'), /JSON object/)
})

test('the visual limit is enforced by the trace only', () => {
  const bigLength = VISUAL_LIMIT.length + 1
  assert.throws(() => buildTrace({ length: bigLength, updates: [] }), /Visual limit/)
  const many = Array.from({ length: VISUAL_LIMIT.updates + 1 }, () => [0, 0, 1])
  assert.throws(() => buildTrace({ length: 5, updates: many }), /Visual limit/)
  assert.deepEqual(getModifiedArray(bigLength, []), new Array(bigLength).fill(0))
})

test('frames name known phases and existing pseudocode lines, and the last frame has the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of [{ length: 5, updates: [[2, 2, 9]] }, { length: 10, updates: [[1, 6, 4], [3, 8, -2]] }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(preset))
    assert.deepEqual(run.frames.at(-1).result, oracle(preset.length, preset.updates))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ length: 4, updates: [[0, 2, 1]] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [
    { length: 10, updates: [[1, 6, 4], [3, 8, -2], [0, 2, 7], [7, 9, 5]] },
    { length: 6, updates: [[0, 5, 3]] },
    { length: 5, updates: [[2, 2, 9]] },
    { length: 7, updates: [] },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([getModifiedArray(c['length'], c['updates']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((c, index) => assert.deepEqual(results[index], oracle(c.length, c.updates)))
})
