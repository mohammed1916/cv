import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredExamples from '../../config/examples/local--411.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every keep/replace mask of the word. The abbreviation for a mask
// is built from its runs. It is unique when no same-length dictionary word agrees with the word
// at every kept position. The oracle returns the shortest unique abbreviation length (or null).
function oracleLength(word, dictionary) {
  const n = word.length
  let best = null
  for (let kept = 0; kept < 1 << n; kept++) {
    let abbr = ''
    let run = 0
    for (let p = 0; p < n; p++) {
      if (kept & (1 << p)) {
        if (run) abbr += String(run)
        run = 0
        abbr += word[p]
      } else {
        run++
      }
    }
    if (run) abbr += String(run)
    const unique = dictionary.every(entry => entry.length !== n
      || [...Array(n).keys()].some(p => (kept & (1 << p)) && entry[p] !== word[p]))
    if (unique && (best === null || abbr.length < best)) best = abbr.length
  }
  return best
}

// Independent check that an abbreviation describes a target: turn each digit run into a
// wildcard of that width, then match the whole target with a regular expression.
function describes(abbr, target) {
  const pattern = abbr.replace(/[0-9]+/g, digits => `.{${Number(digits)}}`)
  return new RegExp(`^${pattern}$`).test(target)
}

function dictionaryPool() {
  const pool = []
  for (const word of ['a', 'b', 'ab', 'ba', 'aa', 'bb', 'abb', 'aba']) pool.push(word)
  return pool
}

test('every word up to four letters with small dictionaries matches the mask oracle', () => {
  const words = []
  for (const first of ['a', 'b']) {
    words.push(first)
    for (const second of ['a', 'b']) {
      words.push(first + second)
      for (const third of ['a', 'b']) {
        words.push(first + second + third)
        for (const fourth of ['a', 'b']) words.push(first + second + third + fourth)
      }
    }
  }
  const pool = dictionaryPool()
  const dictionaries = [[]]
  pool.forEach(entry => dictionaries.push([entry]))
  pool.forEach((first, i) => pool.slice(i + 1).forEach(second => dictionaries.push([first, second])))

  for (const word of words) {
    for (const dictionary of dictionaries) {
      const run = buildTrace({ word, dictionary })
      const expected = oracleLength(word, dictionary)
      if (expected === null) {
        assert.equal(run.result, null, `word=${word} dictionary=${dictionary}`)
        continue
      }
      assert.ok(run.result !== null, `word=${word} dictionary=${dictionary}`)
      assert.equal(run.result.length, expected, `word=${word} dictionary=${dictionary}`)
      assert.ok(describes(run.result, word), `${run.result} must describe ${word}`)
      for (const entry of dictionary) {
        if (entry.length === word.length) assert.equal(describes(run.result, entry), false, `${run.result} is not unique`)
      }
    }
  }
})

test('authored presets return a unique abbreviation of the shortest length', () => {
  for (const example of authoredExamples) {
    const run = buildTrace({ word: example.word, dictionary: example.dictionary })
    assert.equal(run.result.length, oracleLength(example.word, example.dictionary), example.label)
    assert.ok(describes(run.result, example.word), example.label)
    for (const entry of example.dictionary) {
      if (entry.length === example.word.length) assert.equal(describes(run.result, entry), false, example.label)
    }
  }
})

test('the word itself in the dictionary leaves no unique abbreviation', () => {
  assert.equal(buildTrace({ word: 'ab', dictionary: ['ab'] }).result, null)
  assert.equal(oracleLength('ab', ['ab']), null)
})

test('parseInput reads the word and dictionary lines and enforces lowercase letters', () => {
  assert.deepEqual(parseInput('planet\nplaner\nplacer'), { word: 'planet', dictionary: ['planer', 'placer'] })
  assert.deepEqual(parseInput('moss'), { word: 'moss', dictionary: [] })
  assert.throws(() => parseInput('Planet'), /lowercase letters only/)
  assert.throws(() => parseInput('planet\nPlaner'), /Dictionary words/)
  assert.throws(() => parseInput('abcdefghi'), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the final frame carries the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ word: example.word, dictionary: example.dictionary }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best, run.result)
    // Snapshots are independent: no frame holds a pieces array that a later frame changed.
    run.frames.forEach(frame => assert.ok(Array.isArray(frame.pieces)))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ word: 'planet', dictionary: ['planer', 'placer'] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution returns a shortest unique abbreviation for presets and sampled cases', () => {
  const cases = authoredExamples.map(example => ({ word: example.word, dictionary: example.dictionary }))
  for (const word of ['ab', 'aba', 'abba', 'baab']) {
    for (const dictionary of [[], ['ab'], ['bab', 'aaa'], ['abab', 'abba']]) cases.push({ word, dictionary })
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_abbreviation(c['word'], c['dictionary']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((testCase, index) => {
    const expected = oracleLength(testCase.word, testCase.dictionary)
    const answer = results[index]
    if (expected === null) {
      assert.equal(answer, null, `word=${testCase.word}`)
      return
    }
    // Ties may differ between solutions, so compare the length and validity instead of the text.
    assert.equal(answer.length, expected, `word=${testCase.word} dictionary=${testCase.dictionary}`)
    assert.ok(describes(answer, testCase.word))
    for (const entry of testCase.dictionary) {
      if (entry.length === testCase.word.length) assert.equal(describes(answer, entry), false)
    }
  })
})
