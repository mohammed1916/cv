import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: write out every number from 1 to n and count the characters '1'.
function oracle(n) {
  let count = 0
  for (let value = 1; value <= n; value++) {
    for (const ch of String(value)) if (ch === '1') count++
  }
  return count
}

test('solver matches the brute-force oracle for every n up to 2000 and sampled larger n', () => {
  for (let n = 0; n <= 2000; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
  for (const n of [9999, 10000, 12345, 99999, 100000, 101010, 111111, 200001]) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('rejects malformed input and values above the parse-time limit', () => {
  assert.throws(() => parseInput('-3'), /non-negative/)
  assert.throws(() => parseInput('1.5'), /non-negative/)
  assert.throws(() => parseInput('1000000001'), /no larger than/)
})

test('frames name known phases and existing pseudocode lines; each place is reported once', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 13, 3141, 101, 1111]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.result, oracle(n))
    assert.equal(run.frames.at(-1).phase, n === 0 ? 'early' : 'done')
    const positions = run.frames.filter(frame => frame.phase === 'position').map(frame => frame.p)
    assert.deepEqual(positions, [...new Set(positions)], 'no place is visited twice')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('3141')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [0, 1, 9, 10, 13, 99, 101, 1000, 1111, 3141, 12345, 50000]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): count_digit_one(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.equal(results[String(n)], oracle(n), `n=${n}`)
})
