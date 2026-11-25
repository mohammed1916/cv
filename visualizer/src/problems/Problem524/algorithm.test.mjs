import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a word is a subsequence of s when the regular expression "a.*b.*c" matches s.
// Among matches take the longest word, breaking ties by the lexicographically smaller word.
function oracle(s, dictionary) {
  let best = ''
  for (const word of dictionary) {
    const pattern = new RegExp(word.split('').join('.*'))
    if (!pattern.test(s)) continue
    if (word.length > best.length || (word.length === best.length && word < best)) best = word
  }
  return best
}

function generator(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomWord(random, maxLength) {
  const length = 1 + Math.floor(random() * maxLength)
  return Array.from({ length }, () => 'abc'[Math.floor(random() * 3)]).join('')
}

test('random small cases match the regular-expression oracle', () => {
  const random = generator(524)
  for (let trial = 0; trial < 300; trial++) {
    const s = randomWord(random, 10)
    const dictionary = Array.from({ length: 1 + Math.floor(random() * 6) }, () => randomWord(random, 4))
    assert.equal(buildTrace(parseInput(JSON.stringify({ s, dictionary }))).result, oracle(s, dictionary), `s=${s} dictionary=${dictionary}`)
  }
})

test('ties go to the lexicographically smaller word and subsequences need not be contiguous', () => {
  assert.equal(buildTrace(parseInput('{"s":"abpcplea","dictionary":["ale","apple","monkey","plea"]}')).result, 'apple')
  assert.equal(buildTrace(parseInput('{"s":"abpcplea","dictionary":["plea","ale"]}')).result, 'plea')
  assert.equal(buildTrace(parseInput('{"s":"xyz","dictionary":["zy","yz"]}')).result, 'yz')
  assert.equal(buildTrace(parseInput('{"s":"xyz","dictionary":["zy"]}')).result, '')
  assert.equal(buildTrace(parseInput('{"s":"ab","dictionary":["ba","ab"]}')).result, 'ab')
})

test('frames name known phases and pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of ['{"s":"abpcplea","dictionary":["ale","apple","monkey","plea"]}', '{"s":"xyz","dictionary":["zy"]}']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input)))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('input validation enforces official ranges and the labelled visual limit', () => {
  assert.throws(() => parseInput('{"s":"","dictionary":["a"]}'), /between 1 and 1000/)
  assert.throws(() => parseInput('{"s":"AB","dictionary":["a"]}'), /lowercase/)
  assert.throws(() => parseInput('{"s":"ab","dictionary":[]}'), /between 1 and 1000/)
  assert.throws(() => parseInput('{"s":"ab","dictionary":[1]}'), /1 to 1000 lowercase/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(41), dictionary: ['a'] })), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const random = generator(11)
  const cases = []
  for (let trial = 0; trial < 150; trial++) {
    cases.push({ s: randomWord(random, 12), dictionary: Array.from({ length: 1 + Math.floor(random() * 6) }, () => randomWord(random, 5)) })
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_longest_word(c['s'], c['dictionary']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.s, c.dictionary), `s=${c.s} dictionary=${c.dictionary}`))
})
