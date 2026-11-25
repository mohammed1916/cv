import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solve, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--418.js'

// Independent oracle: lay the words out as literal text lines (words separated by one space) and count
// placed words, then divide by the sentence length.
function oracle({ sentence, rows, cols }) {
  let placed = 0
  let next = 0
  for (let r = 0; r < rows; r++) {
    let line = ''
    for (;;) {
      const word = sentence[next % sentence.length]
      const candidate = line === '' ? word : `${line} ${word}`
      if (candidate.length > cols) break
      line = candidate
      placed++
      next++
    }
  }
  return Math.floor(placed / sentence.length)
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('solver and trace match the text-layout oracle on random small screens', () => {
  const random = seeded(418)
  const letters = 'abcdef'
  for (let trial = 0; trial < 400; trial++) {
    const wordCount = 1 + Math.floor(random() * 4)
    const sentence = Array.from({ length: wordCount }, () => {
      const length = 1 + Math.floor(random() * 5)
      return Array.from({ length }, () => letters[Math.floor(random() * letters.length)]).join('')
    })
    const input = { sentence, rows: 1 + Math.floor(random() * 6), cols: 1 + Math.floor(random() * 14) }
    assert.equal(solve(input), oracle(input), JSON.stringify(input))
    assert.equal(buildTrace(input).result, oracle(input), JSON.stringify(input))
  }
})

test('the unrestricted solver agrees with the oracle on a taller screen', () => {
  const input = { sentence: ['i', 'had', 'apple', 'pie'], rows: 400, cols: 37 }
  assert.equal(solve(input), oracle(input))
})

test('authored presets agree with the oracle and produce valid workspace runs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const input = parseInput(JSON.stringify({ sentence: preset.sentence, rows: preset.rows, cols: preset.cols }))
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.result, oracle(input), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('a word wider than the screen never fits', () => {
  assert.equal(buildTrace({ sentence: ['lantern'], rows: 4, cols: 5 }).result, 0)
})

test('frames keep only the recent rows and never show a word that was not placed', () => {
  const run = buildTrace({ sentence: ['moss', 'by', 'river'], rows: 12, cols: 13 })
  run.frames.forEach(frame => assert.ok(frame.recent.length <= 6))
  const last = run.frames.at(-1)
  assert.equal(last.count, run.result)
  for (const frame of run.frames) {
    assert.ok(frame.rowWords.join(' ').length <= 13)
  }
})

test('parseInput rejects malformed input and the stated limits', () => {
  assert.throws(() => parseInput('[1,2]'), /JSON object/)
  assert.throws(() => parseInput('{"sentence":[],"rows":1,"cols":1}'), /between 1 and 100 words/)
  assert.throws(() => parseInput('{"sentence":["abcdefghijk"],"rows":1,"cols":1}'), /between 1 and 10 characters/)
  assert.throws(() => parseInput('{"sentence":["ab"],"rows":0,"cols":1}'), /rows must be/)
  assert.throws(() => parseInput('{"sentence":["ab"],"rows":1,"cols":20001}'), /cols must be/)
})

test('the visual trace limit is reported as a visual limit', () => {
  assert.throws(() => buildTrace({ sentence: ['a'], rows: 41, cols: 3 }), /Visual trace limit/)
  assert.throws(() => buildTrace({ sentence: ['a'], rows: 3, cols: 61 }), /Visual trace limit/)
  assert.equal(solve({ sentence: ['a'], rows: 41, cols: 3 }), oracle({ sentence: ['a'], rows: 41, cols: 3 }))
})

test('every frame names a known phase and an existing pseudocode line', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [
    { sentence: ['reed'], rows: 5, cols: 10 },
    { sentence: ['oak', 'pine'], rows: 3, cols: 8 },
    { sentence: ['lantern'], rows: 4, cols: 5 },
  ]) {
    assertWorkspaceRun(algorithm, buildTrace(input))
  }
  const used = new Set(buildTrace({ sentence: ['oak', 'pine'], rows: 2, cols: 8 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing Python map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [
    { sentence: ['reed'], rows: 5, cols: 10 },
    { sentence: ['oak', 'pine'], rows: 3, cols: 8 },
    { sentence: ['lantern'], rows: 4, cols: 5 },
    { sentence: ['moss', 'by', 'river'], rows: 7, cols: 13 },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([words_typing(x['sentence'], x['rows'], x['cols']) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
