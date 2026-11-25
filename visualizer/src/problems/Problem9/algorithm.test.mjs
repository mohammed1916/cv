import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the decimal text reads the same both ways (negative numbers never do).
function oracle(x) {
  if (x < 0) return false
  const text = String(x)
  return text === text.split('').reverse().join('')
}

function* samples(seed, count) {
  let state = seed
  for (let i = 0; i < count; i++) {
    state = (state * 1103515245 + 12345) % 2147483648
    yield state % 2 === 0 ? state : -(state % 500000000)
  }
}

test('matches the string-reversal oracle for small numbers and seeded 32-bit samples', () => {
  for (let x = -1200; x <= 12000; x++) {
    assert.equal(buildTrace(x).result, oracle(x), `x=${x}`)
  }
  for (const x of samples(11, 400)) assert.equal(buildTrace(x).result, oracle(x), `x=${x}`)
  for (const x of [2147483647, -2147483648, 1221, 123321, 1000021, 10, 100, 2147447412]) {
    assert.equal(buildTrace(x).result, oracle(x), `x=${x}`)
  }
})

test('rejects values outside the 32-bit range and non-integers', () => {
  assert.throws(() => parseInput('2147483648'), /32-bit/)
  assert.throws(() => parseInput('-2147483649'), /32-bit/)
  assert.throws(() => parseInput('12.5'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.equal(parseInput('-0121'), -121)
})

test('frames use known phases and existing pseudocode lines; the final frame holds the verdict', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const x of [-4224, 840, 0, 7, 73133137, 4829284, 73143137]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(x))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.answer, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [0, 7, 10, 121, -121, 1221, 1001, 73133137, 4829284, 73143137, 840, 2147483647, -2147483648, ...samples(5, 80)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([Solution().isPalindrome(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
