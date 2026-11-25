import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: read the digits as a BigInt, add one, and split the decimal string again.
const oracle = digits => [...(BigInt(digits.join('')) + 1n).toString()].map(Number)

const CASES = [
  [0], [9], [9, 9], [9, 9, 9, 9, 9], [1, 2, 3], [4, 3, 2, 1], [3, 0, 5, 7, 2],
  [4, 8, 2, 9, 9, 9, 9], [9, 9, 4, 2], [1, 0, 9, 9], [8, 9, 9, 9],
]

test('the walk agrees with the BigInt oracle on representative inputs', () => {
  for (const digits of CASES) {
    assert.deepEqual(buildTrace(digits).result, oracle(digits), `digits=${digits}`)
  }
})

test('every digit array of length 1 to 3 agrees with the oracle', () => {
  const arrays = [[]]
  for (let length = 1; length <= 3; length++) {
    const next = []
    for (const prefix of arrays.filter(a => a.length === length - 1)) {
      for (let d = 0; d <= 9; d++) next.push([...prefix, d])
    }
    arrays.push(...next)
  }
  for (const digits of arrays.filter(a => a.length > 0)) {
    if (digits.length > 1 && digits[0] === 0) continue // not a valid input
    assert.deepEqual(buildTrace(digits).result, oracle(digits), `digits=${digits}`)
  }
})

test('parseInput enforces the official shape and leading-zero rule', () => {
  assert.deepEqual(parseInput('[1,2,3]'), [1, 2, 3])
  assert.deepEqual(parseInput('[0]'), [0])
  assert.throws(() => parseInput('[1,2'), /JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput('[]'), /between 1 and 100/)
  assert.throws(() => parseInput('[10]'), /0 to 9/)
  assert.throws(() => parseInput('[0,1]'), /leading zero/)
  assert.throws(() => parseInput(JSON.stringify(Array(101).fill(1))), /between 1 and 100/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const digits of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(digits))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    // Each frame owns its own digit copy, so an earlier frame never shows a later value.
    assert.equal(new Set(run.frames.map(frame => frame.arr)).size, run.frames.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(CASES.flatMap(d => buildTrace(d).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([plus_one(d) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((digits, index) => assert.deepEqual(results[index], oracle(digits), `digits=${digits}`))
})
