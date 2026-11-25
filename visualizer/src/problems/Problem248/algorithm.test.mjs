import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, countStrobogrammatic, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/strobogrammatic-number-iii.js'

// Independent oracle: test every integer in the range with a rotate-and-compare check.
function isStrobogrammatic(text) {
  const flip = { 0: '0', 1: '1', 6: '9', 8: '8', 9: '6' }
  let rotated = ''
  for (let k = text.length - 1; k >= 0; k--) {
    if (flip[text[k]] === undefined) return false
    rotated += flip[text[k]]
  }
  return rotated === text
}

function oracle(low, high) {
  let total = 0
  for (let x = Number(low); x <= Number(high); x++) {
    if (isStrobogrammatic(String(x))) total += 1
  }
  return total
}

function text(low, high) {
  return `${low}, ${high}`
}

test('the solver matches the integer-scan oracle on the presets and a grid of small ranges', () => {
  for (const example of authoredExamples) {
    const [low, high] = example.input
    assert.equal(buildTrace(parseInput(text(low, high))).result, oracle(low, high), example.label)
  }
  const bounds = ['0', '1', '6', '8', '9', '10', '11', '69', '80', '88', '96', '100', '818', '999', '1001', '2000', '5000']
  for (const low of bounds) {
    for (const high of bounds) {
      if (Number(low) > Number(high)) continue
      assert.equal(countStrobogrammatic(low, high), oracle(low, high), `${low}..${high}`)
    }
  }
})

test('the count for all numbers up to 15 digits follows the closed form', () => {
  // Length 1 gives 0, 1 and 8. Even length L gives 4 * 5^(L/2 - 1). Odd length L >= 3 gives 12 * 5^((L - 3) / 2).
  let expected = 3
  for (let length = 2; length <= 15; length++) {
    expected += length % 2 === 0 ? 4 * 5 ** (length / 2 - 1) : 12 * 5 ** ((length - 3) / 2)
  }
  assert.equal(countStrobogrammatic('0', '999999999999999'), expected)
})

test('rejects malformed bounds and reversed ranges', () => {
  assert.throws(() => parseInput('80'), /two bounds/)
  assert.throws(() => parseInput('08, 100'), /without leading zeros/)
  assert.throws(() => parseInput('2000, 80'), /greater than high/)
  assert.throws(() => parseInput('1, 1234567890123456'), /at most 15 digits/)
  assert.throws(() => buildTrace({ low: '1', high: '1234567' }), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const [low, high] = example.input
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text(low, high))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line a frame highlights has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('0, 999')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python count_strobogrammatic_in_range agrees with the oracle on the presets and ranges', () => {
  const cases = authoredExamples.map(example => example.input)
  cases.push(['0', '9'], ['69', '96'], ['100', '1000'], ['0', '2000'])
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([count_strobogrammatic_in_range(a, b) for a, b in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([low, high], index) => assert.equal(results[index], oracle(low, high), `${low}..${high}`))
})
