import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/encode-decode-strings.js'

// Hand-computed encodings: each word is "<length>#<word>", concatenated in order.
const EXPECTED_ENCODINGS = [
  [[], ''],
  [[''], '0#'],
  [['', ''], '0#0#'],
  [['', 'a|b', '007'], '0#3#a|b3#007'],
  [['x'.repeat(12)], `12#${'x'.repeat(12)}`],
  [['#', '5#'], '1##2#5#'],
]

function random(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Random text from a small alphabet that includes the separator, digits and an empty string.
function randomWords(next) {
  const alphabet = ['#', '0', '1', '9', 'a', 'é', ' ', '\n']
  const count = Math.floor(next() * 6)
  return Array.from({ length: count }, () => {
    const size = Math.floor(next() * 8)
    return Array.from({ length: size }, () => alphabet[Math.floor(next() * alphabet.length)]).join('')
  })
}

test('hand-computed encodings match, and decoding restores the input', () => {
  for (const [words, encoded] of EXPECTED_ENCODINGS) {
    const run = buildTrace(parseInput(JSON.stringify(words)))
    assert.equal(run.encoded, encoded, JSON.stringify(words))
    assert.deepEqual(run.result, words, JSON.stringify(words))
  }
})

test('random lists round-trip exactly, including separators and empty strings', () => {
  const next = random(271)
  for (let trial = 0; trial < 500; trial++) {
    const words = randomWords(next)
    const run = buildTrace(parseInput(JSON.stringify(words)))
    assert.deepEqual(run.result, words, JSON.stringify(words))
  }
})

test('an empty list and a one-empty-string list are distinguished', () => {
  assert.notEqual(buildTrace(parseInput('[]')).encoded, buildTrace(parseInput('[""]')).encoded)
  assert.deepEqual(buildTrace(parseInput('[]')).result, [])
  assert.deepEqual(buildTrace(parseInput('[""]')).result, [''])
})

test('authored presets round-trip', () => {
  for (const example of authoredExamples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(example.strs))).result, example.strs, example.label)
  }
})

test('rejects non-array and non-string input', () => {
  assert.throws(() => parseInput('"abc"'), /JSON array of strings/)
  assert.throws(() => parseInput('[1, 2]'), /JSON array of strings/)
  assert.throws(() => parseInput('["a",'), /JSON array of strings/)
})

test('frames name known phases and pseudocode lines, and the last frame has every word', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [words] of EXPECTED_ENCODINGS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(words))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'decode_done')
    assert.equal(last.decoded, words.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('["ab", "", "c#d"]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python encode and decode agree with the hand-computed encodings and round-trip random lists', () => {
  const next = random(272)
  const cases = EXPECTED_ENCODINGS.map(([words]) => words)
  for (let trial = 0; trial < 60; trial++) cases.push(randomWords(next))
  const script = `${python}
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([[encode(words), decode(encode(words))] for words in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((words, index) => {
    const [encoded, decoded] = results[index]
    assert.deepEqual(decoded, words, `python round trip ${JSON.stringify(words)}`)
    if (index < EXPECTED_ENCODINGS.length) assert.equal(encoded, EXPECTED_ENCODINGS[index][1], `python encoding ${JSON.stringify(words)}`)
  })
})
