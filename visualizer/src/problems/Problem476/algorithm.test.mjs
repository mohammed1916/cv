import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the complement flips every bit inside the binary length of num.
function oracle(num) {
  const width = num.toString(2).length
  return (2 ** width - 1) - num
}

test('complement matches the bit-length oracle for 1..600 and boundary values', () => {
  const values = []
  for (let v = 1; v <= 600; v++) values.push(v)
  values.push(2 ** 30, 2 ** 30 + 1, 2 ** 31 - 1, 2 ** 31 - 2, 1_000_000_000)
  for (const num of values) {
    const run = buildTrace(parseInput(String(num)))
    assert.equal(run.result, oracle(num), `num=${num}`)
  }
})

test('rejects inputs outside the official range and format', () => {
  assert.throws(() => parseInput('0'), /1 <= num/)
  assert.throws(() => parseInput('2147483648'), /2\^31/)
  assert.throws(() => parseInput('-5'), /whole number/)
  assert.throws(() => parseInput('1.5'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const num of [1, 5, 341, 127, 256]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(num))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'answer')
    assert.equal(last.complement, run.result)
    // Snapshots are independent: no frame before the answer already knows the complement.
    run.frames.slice(0, -1).forEach((frame, index) => assert.equal(frame.complement, null, `frame ${index}`))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('341')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [1, 2, 5, 7, 8, 127, 256, 341, 1000, 2 ** 30, 2 ** 31 - 1]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): find_complement(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const num of inputs) assert.equal(results[String(num)], oracle(num), `num=${num}`)
})
