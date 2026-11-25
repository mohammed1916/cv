import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: test every substring (O(n^3)) for palindromicity and count positions.
function oracle(s) {
  let count = 0
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const sub = s.slice(i, j + 1)
      if (sub === [...sub].reverse().join('')) count++
    }
  }
  return count
}

const inputs = ['v', 'ab', 'aa', 'aaa', 'noonxabbay', 'rotator', 'deffed', 'zzzzz', 'qwerty', 'abacaba', 'aabbaa', 'abcba', 'a'.repeat(40)]

test('count matches the all-substrings oracle', () => {
  for (const s of inputs) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), s)
  }
})

test('frames name known phases and existing pseudocode lines, and counts never decrease', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of inputs.slice(0, 8)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).count, run.result)
    let last = 0
    for (const frame of run.frames) {
      assert.ok(frame.count >= last, s)
      last = frame.count
    }
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace('abacaba').frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects invalid input and reports the visual limit', () => {
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('Ab'), /lowercase/)
  assert.throws(() => parseInput('a'.repeat(41)), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([count_substrings(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
