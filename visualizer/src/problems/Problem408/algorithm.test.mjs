import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredExamples from '../../config/examples/local--408.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every canonical abbreviation of the word (each position is
// either kept or inside one skipped run; two skipped runs never touch). Membership = valid.
function abbreviationsOf(word) {
  const out = new Set()
  const walk = (start, prefix, afterRun) => {
    if (start === word.length) {
      out.add(prefix)
      return
    }
    walk(start + 1, prefix + word[start], false)
    if (!afterRun) {
      for (let length = 1; start + length <= word.length; length++) {
        walk(start + length, prefix + String(length), true)
      }
    }
  }
  walk(0, '', false)
  return out
}

const ALPHABET = ['a', 'b', '0', '1', '2', '3', '4']

function allStrings(alphabet, maxLength) {
  const strings = ['']
  let frontier = ['']
  for (let length = 1; length <= maxLength; length++) {
    const next = []
    for (const prefix of frontier) for (const ch of alphabet) next.push(prefix + ch)
    strings.push(...next)
    frontier = next
  }
  return strings.filter(text => text.length > 0)
}

test('exhaustive small words and abbreviations agree with the enumeration oracle', () => {
  const words = allStrings(['a', 'b'], 4)
  const abbrs = allStrings(ALPHABET, 4)
  let checked = 0
  for (const word of words) {
    const valid = abbreviationsOf(word)
    for (const abbr of abbrs) {
      const run = buildTrace({ word, abbr })
      assert.equal(run.result, valid.has(abbr), `word=${word} abbr=${abbr}`)
      checked++
    }
  }
  assert.ok(checked > 10000)
})

test('authored presets match their expected answers and the oracle', () => {
  for (const example of authoredExamples) {
    const run = buildTrace({ word: example.word, abbr: example.abbr })
    assert.equal(run.result, example.expected, example.label)
    assert.equal(abbreviationsOf(example.word).has(example.abbr), example.expected, example.label)
  }
})

test('rejects a leading zero, a skip past the end, and malformed input', () => {
  assert.equal(buildTrace({ word: 'riverbank', abbr: 'r07k' }).result, false)
  assert.equal(buildTrace({ word: 'meadow', abbr: 'm9w' }).result, false)
  assert.throws(() => parseInput('Word\n'), /first line/)
  assert.throws(() => parseInput('word\nab-1'), /lowercase letters and digits/)
  assert.throws(() => parseInput('Word1\nw1'), /lowercase letters only/)
})

test('frames name known phases and existing pseudocode lines, and the last frame gives the verdict', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ word: example.word, abbr: example.abbr }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.verdict, example.expected)
    // Snapshots are independent: earlier frames never carry the final verdict.
    run.frames.slice(0, -1).forEach(frame => assert.equal(frame.verdict, null))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ word: 'characterization', abbr: 'c4c3i5n' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and a sample of pairs', () => {
  const pairs = authoredExamples.map(example => [example.word, example.abbr])
  for (const word of ['ab', 'aba', 'abcd']) {
    for (const abbr of ['a', '1', '2', '1b', 'b1', 'a1a', '2a', '0a', '11', '3d']) pairs.push([word, abbr])
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([valid_word_abbreviation(w, a) for w, a in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([word, abbr], index) => {
    assert.equal(results[index], abbreviationsOf(word).has(abbr), `word=${word} abbr=${abbr}`)
  })
})
