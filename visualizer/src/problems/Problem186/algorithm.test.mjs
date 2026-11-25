import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authored from '../../config/examples/reverse-words-in-string-ii.js'

// Independent oracle: split on spaces, reverse the word list, join again.
function oracle(text) {
  return text.split(' ').reverse().join(' ')
}

// Deterministic pseudo-random texts with 1 to 6 words of 1 to 5 letters.
function texts(seed, count) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
  const out = []
  for (let t = 0; t < count; t++) {
    const words = Array.from({ length: 1 + Math.floor(next() * 6) }, () =>
      Array.from({ length: 1 + Math.floor(next() * 5) }, () => 'abcdefghijklmnopqrstuvwxyz'[Math.floor(next() * 26)]).join(''))
    out.push(words.join(' '))
  }
  return out
}

const PRESET_TEXTS = authored.map(ex => ex.input.join(''))
const ALL_TEXTS = [...PRESET_TEXTS, ...texts(31, 80), 'a', 'a b', 'ab cd']

test('solver result matches the split-and-reverse oracle on presets and generated text', () => {
  for (const text of ALL_TEXTS) {
    assert.equal(buildTrace(parseInput(text)).result, oracle(text), text)
  }
})

test('array input and plain text input give the same result', () => {
  for (const ex of authored) {
    const fromArray = buildTrace(parseInput(JSON.stringify(ex.input))).result
    const fromText = buildTrace(parseInput(ex.input.join(''))).result
    assert.equal(fromArray, fromText)
  }
})

test('rejects empty text, uppercase letters, leading, trailing and doubled spaces', () => {
  assert.throws(() => parseInput(''), /empty/)
  assert.throws(() => parseInput('Ab'), /lowercase/)
  assert.throws(() => parseInput(' ab'), /start or end/)
  assert.throws(() => parseInput('ab '), /start or end/)
  assert.throws(() => parseInput('ab  cd'), /exactly one space/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ALL_TEXTS.slice(0, 12)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.arr.join(''), run.result)
    // Every frame keeps the array length, so no snapshot shows a shorter or longer text.
    for (const frame of run.frames) assert.equal(frame.arr.length, text.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('the sky is blue')).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution reverses the list in place and agrees with the oracle', (t) => {
  const script = `${python}\nimport json,sys\ns=list(json.loads(sys.argv[1]))\nreverse_words(s)\nprint(json.dumps(''.join(s)))`
  for (const text of ALL_TEXTS.slice(0, 25)) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify(text)], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') { t.skip('python3 not installed'); return }
      throw error
    }
    assert.equal(JSON.parse(out), oracle(text), text)
  }
})
