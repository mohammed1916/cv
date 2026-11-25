import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a duplicate exists exactly when the set is smaller than the array.
function oracle(nums) {
  return new Set(nums).size !== nums.length
}

const CASES = [[1], [1, 2, 3, 1], [1, 2, 3, 4], [8, 8, 8, 8], [14], [-6, 0, 4, 11, 18], [12, 5, 19, 3, 8, 24, 7, 16, 5], [1000000000, -1000000000, 1000000000]]
// Every array of length 1 to 4 over the values -1, 0, 1, 2.
for (let length = 1; length <= 4; length++) {
  const total = 4 ** length
  for (let code = 0; code < total; code++) {
    const values = []
    let rest = code
    for (let p = 0; p < length; p++) {
      values.push((rest % 4) - 1)
      rest = Math.floor(rest / 4)
    }
    CASES.push(values)
  }
}

test('result matches the set-size oracle on fixed and exhaustive small arrays', () => {
  for (const nums of CASES) {
    assert.equal(buildTrace(nums).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('the trace stops at the first repeat and every frame snapshot contains only earlier values', () => {
  const run = buildTrace([8, 3, 12, 5, 8, 7])
  assert.equal(run.result, true)
  const found = run.frames.find(frame => frame.phase === 'found')
  assert.equal(found.value, 8)
  assert.equal(found.i, 4)
  run.frames.forEach(frame => {
    // An 'add' frame includes the value just added; every other frame shows only earlier values.
    if (frame.i >= 0) assert.ok(frame.seen.length <= frame.i + (frame.phase === 'add' ? 1 : 0), `frame at i=${frame.i} shows ${frame.seen.length} seen values`)
  })
})

test('parseInput enforces the official constraints and reports the visual limit separately', () => {
  assert.throws(() => parseInput('[]'), /between 1 and/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[1000000001]'), /-10\^9/)
  assert.throws(() => parseInput('{"nums":[1]}'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 13 }, (_, i) => i))), /Visual limit/)
  assert.deepEqual(parseInput('[1,2,1]'), [1, 2, 1])
})

test('frames name known phases and existing pseudocode lines; the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of CASES.slice(0, 12)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([contains_duplicate(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), CASES.map(oracle))
})
