import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, code, python, pythonLineMap, parseInput, buildTrace } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/keyboard-row.js'

// Independent oracle: a word qualifies when one regular expression for a single row matches all of it.
const ROW_PATTERNS = [/^[qwertyuiop]+$/i, /^[asdfghjkl]+$/i, /^[zxcvbnm]+$/i]
function oracle(words) {
  return words.filter(word => ROW_PATTERNS.some(pattern => pattern.test(word)))
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

const ALPHABET = 'qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM'

test('authored presets match the regular-expression oracle', () => {
  for (const preset of presets) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(preset.words))).result, oracle(preset.words), preset.label)
  }
})

test('random word lists match the oracle, including mixed case and single letters', () => {
  const random = seeded(500)
  for (let trial = 0; trial < 300; trial++) {
    const count = 1 + Math.floor(random() * 6)
    const words = Array.from({ length: count }, () => {
      const length = 1 + Math.floor(random() * 5)
      const pool = random() < 0.5 ? 'qwertyuiop' : random() < 0.5 ? 'asdfghjkl' : 'zxcvbnm'
      const chars = Array.from({ length }, () => (random() < 0.2 ? ALPHABET[Math.floor(random() * ALPHABET.length)] : pool[Math.floor(random() * pool.length)]))
      return chars.join('')
    })
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(words))).result, oracle(words), JSON.stringify(words))
  }
})

test('rejects non-array input, non-letters, and out-of-range lists', () => {
  assert.throws(() => parseInput('nope'), /JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /array of strings/)
  assert.throws(() => parseInput('["abc1"]'), /English letters/)
  assert.throws(() => parseInput('[""]'), /between 1 and 100/)
  assert.throws(() => parseInput(JSON.stringify(Array(21).fill('a'))), /at most 20/)
})

test('every frame uses a known phase, a real pseudocode line, and consistent verdicts', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.words))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    // A verdict never changes once it is decided.
    let previous = run.frames[0].verdicts
    for (const frame of run.frames) {
      previous.forEach((verdict, index) => {
        if (verdict !== 'pending') assert.equal(frame.verdicts[index], verdict, `word ${index}`)
      })
      previous = frame.verdicts
    }
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('["Alaska","dad","Hello"]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and representative lists', () => {
  const inputs = [...presets.map(preset => preset.words), ['Alaska', 'Dad', 'Zz', 'qwe', 'mixedCASE']]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_words(w) for w in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((words, index) => assert.deepEqual(results[index], oracle(words), JSON.stringify(words)))
})
