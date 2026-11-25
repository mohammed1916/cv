import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: reverse each run of non-space characters in place with two pointers.
function oracle(s) {
  const chars = [...s]
  let start = 0
  while (start < chars.length) {
    if (chars[start] === ' ') {
      start++
      continue
    }
    let end = start
    while (end < chars.length && chars[end] !== ' ') end++
    for (let left = start, right = end - 1; left < right; left++, right--) {
      const tmp = chars[left]
      chars[left] = chars[right]
      chars[right] = tmp
    }
    start = end
  }
  return chars.join('')
}

// Deterministic pseudo-random generator so the test set is stable across runs.
function makeRandom(seed) {
  let state = seed
  return n => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % n
  }
}

const LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

test('representative sentences match the independent oracle', () => {
  const inputs = ['meadow', 'a b c d', 'Quiet lanterns illuminate river banks', 'ab  cd']
  for (const s of inputs) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('random valid strings match the independent oracle', () => {
  const rand = makeRandom(557)
  for (let trial = 0; trial < 300; trial++) {
    const wordCount = 1 + rand(6)
    const words = []
    for (let w = 0; w < wordCount; w++) {
      let word = ''
      const length = 1 + rand(7)
      for (let c = 0; c < length; c++) word += LETTERS[rand(LETTERS.length)]
      words.push(word)
    }
    const s = words.join(' ')
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('rejects inputs outside the official alphabet and spacing rules', () => {
  assert.throws(() => parseInput(''), /between 1 and/)
  assert.throws(() => parseInput(' lead'), /start or end with a space/)
  assert.throws(() => parseInput('trail '), /start or end with a space/)
  assert.throws(() => parseInput('tab\there'), /printable ASCII/)
  assert.throws(() => parseInput('ab '.repeat(101).trimEnd()), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['meadow', 'a b c d', 'one two']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('ab cd')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = ['meadow', 'a b c d', 'ab  cd', 'Quiet lanterns illuminate river banks']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: reverse_words(s) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of inputs) assert.equal(results[s], oracle(s), `s=${s}`)
})
