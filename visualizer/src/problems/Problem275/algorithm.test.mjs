import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the largest h such that at least h values are >= h, scanning h downward.
function oracle(citations) {
  for (let h = citations.length; h >= 0; h--) {
    if (citations.filter(value => value >= h).length >= h) return h
  }
  return 0
}

// Every non-decreasing array of the given length with values in 0..max.
function sortedArrays(length, max) {
  const out = []
  const walk = (prefix, start) => {
    if (prefix.length === length) { out.push(prefix); return }
    for (let value = start; value <= max; value++) walk([...prefix, value], value)
  }
  walk([], 0)
  return out
}

test('every sorted array up to length 5 with values 0..4 matches the counting oracle', () => {
  for (let length = 1; length <= 5; length++) {
    for (const citations of sortedArrays(length, 4)) {
      assert.equal(buildTrace(citations).result, oracle(citations), `citations=${citations}`)
    }
  }
})

test('rejects empty, unsorted, out-of-range and non-numeric input', () => {
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('3,1'), /ascending/)
  assert.throws(() => parseInput('1001'), /at most 1000/)
  assert.throws(() => parseInput('1,x'), /whole number/)
})

test('frames name known phases and lines, and the last frame records the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['0,1,3,4,7,8,9,12', '0,0,0,0', '7,8,9,10', '12']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.output, run.result)
    for (const frame of run.frames) {
      if (frame.low !== null) assert.ok(frame.low >= 0 && frame.low <= run.input.length, `low ${text}`)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('0,1,3,5,6')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...sortedArrays(1, 4), ...sortedArrays(3, 6), ...sortedArrays(4, 5), [0, 1, 3, 4, 7, 8, 9, 12]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([h_index(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((citations, index) => assert.equal(results[index], oracle(citations), `citations=${citations}`))
})
