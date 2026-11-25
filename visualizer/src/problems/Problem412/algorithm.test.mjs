import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredExamples from '../../config/examples/local--412.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build each label by concatenating a "Fizz" for multiples of 3 and a
// "Buzz" for multiples of 5. Only if both are empty does the entry fall back to the number.
function oracle(n) {
  const out = []
  for (let i = 1; i <= n; i++) {
    const text = (i % 3 === 0 ? 'Fizz' : '') + (i % 5 === 0 ? 'Buzz' : '')
    out.push(text || String(i))
  }
  return out
}

test('every n from 1 to 200 matches the concatenation oracle', () => {
  for (let n = 1; n <= 200; n++) {
    assert.deepEqual(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('authored presets match the oracle', () => {
  for (const example of authoredExamples) {
    assert.deepEqual(buildTrace(example.n).result, oracle(example.n), example.label)
  }
})

test('the combined label is used for multiples of 15 and never a single label', () => {
  const result = buildTrace(30).result
  assert.equal(result[14], 'FizzBuzz')
  assert.equal(result[29], 'FizzBuzz')
  assert.equal(result[2], 'Fizz')
  assert.equal(result[4], 'Buzz')
  assert.equal(result[0], '1')
})

test('parseInput accepts whole numbers and enforces the official range and visual limit', () => {
  assert.equal(parseInput(' 15 '), 15)
  assert.throws(() => parseInput('0'), /from 1 to 10000/)
  assert.throws(() => parseInput('10001'), /from 1 to 10000/)
  assert.throws(() => parseInput('3.5'), /whole number/)
  assert.throws(() => parseInput('101'), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the final frame has the whole list', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(example.n))
    assert.deepEqual(run.frames.at(-1).results, oracle(example.n))
    // Snapshots are independent: an early frame shows only the labels produced before it.
    assert.equal(run.frames[0].results.length, 0)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(15).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and n up to 120', () => {
  const inputs = [...authoredExamples.map(example => example.n), ...Array.from({ length: 120 }, (_, index) => index + 1)]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): fizz_buzz(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.deepEqual(results[String(n)], oracle(n), `n=${n}`)
})
