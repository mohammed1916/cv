import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/273.js'

// Independent oracle: read the words back into a number. It shares no code with the solver.
const WORD_VALUE = {
  Zero: 0, One: 1, Two: 2, Three: 3, Four: 4, Five: 5, Six: 6, Seven: 7, Eight: 8, Nine: 9, Ten: 10,
  Eleven: 11, Twelve: 12, Thirteen: 13, Fourteen: 14, Fifteen: 15, Sixteen: 16, Seventeen: 17, Eighteen: 18,
  Nineteen: 19, Twenty: 20, Thirty: 30, Forty: 40, Fifty: 50, Sixty: 60, Seventy: 70, Eighty: 80, Ninety: 90,
}
const SCALE_VALUE = { Thousand: 1000, Million: 1000000, Billion: 1000000000 }

function readBack(text) {
  if (text === 'Zero') return 0
  let total = 0
  let chunk = 0
  for (const word of text.split(' ')) {
    if (word === 'Hundred') chunk *= 100
    else if (word in SCALE_VALUE) {
      total += chunk * SCALE_VALUE[word]
      chunk = 0
    } else {
      assert.ok(word in WORD_VALUE, `unexpected word "${word}"`)
      chunk += WORD_VALUE[word]
    }
  }
  return total + chunk
}

// Hand-checked expectations, written from the rule rather than copied from the solver.
const EXPECTED = [
  [0, 'Zero'],
  [7, 'Seven'],
  [13, 'Thirteen'],
  [20, 'Twenty'],
  [100, 'One Hundred'],
  [1000, 'One Thousand'],
  [1000000, 'One Million'],
  [1918, 'One Thousand Nine Hundred Eighteen'],
  [5000007, 'Five Million Seven'],
  [704019208, 'Seven Hundred Four Million Nineteen Thousand Two Hundred Eight'],
  [2147483647, 'Two Billion One Hundred Forty Seven Million Four Hundred Eighty Three Thousand Six Hundred Forty Seven'],
]

function random(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

test('hand-checked numbers spell exactly as expected', () => {
  for (const [number, words] of EXPECTED) {
    assert.equal(buildTrace(parseInput(String(number))).result, words, `number=${number}`)
  }
})

test('every solver output reads back to the original number (independent oracle)', () => {
  const next = random(273)
  const numbers = [0, 1, 10, 19, 20, 99, 100, 101, 999, 1000, 1001, 10000, 100000, 999999, 1000000, 2147483647]
  for (let trial = 0; trial < 500; trial++) numbers.push(Math.floor(next() * 2147483648))
  for (let trial = 0; trial < 200; trial++) numbers.push(Math.floor(next() * 1000) * 1000 + Math.floor(next() * 3))
  for (const number of numbers) {
    const words = buildTrace(parseInput(String(number))).result
    assert.equal(readBack(words), number, `number=${number} words="${words}"`)
    assert.ok(!/ {2}|^ | $/.test(words), `spacing in "${words}"`)
  }
})

test('the bare-number and one-item-array forms parse to the same value', () => {
  for (const example of authoredExamples) {
    assert.equal(parseInput(JSON.stringify(example.input)), example.input[0])
    assert.equal(parseInput(String(example.input[0])), example.input[0])
  }
})

test('rejects values outside the official range and malformed input', () => {
  assert.throws(() => parseInput('-1'), /from 0 to 2147483647/)
  assert.throws(() => parseInput('2147483648'), /from 0 to 2147483647/)
  assert.throws(() => parseInput('1.5'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number|from 0/)
})

test('zero groups are skipped and frames name known phases', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('5000007')))
  assert.ok(run.frames.some(frame => frame.phase === 'skip'), 'skip frame for empty thousands group')
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).output, run.result)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('1918')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the hand-checked and round-trip checks', () => {
  const numbers = [...EXPECTED.map(([number]) => number), 12, 1204506, 4000000000 % 2147483648, 90010]
  const script = `${python}\nimport json, sys\nprint(json.dumps([number_to_words(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(numbers)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  numbers.forEach((number, index) => {
    assert.equal(readBack(results[index]), number, `python number=${number} words="${results[index]}"`)
  })
  EXPECTED.forEach(([number, words], index) => assert.equal(results[index], words, `python number=${number}`))
})
