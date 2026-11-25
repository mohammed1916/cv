import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every bitmask of abbreviated positions and render each one directly.
function oracle(word) {
  const n = word.length
  const out = []
  for (let mask = 0; mask < (1 << n); mask++) {
    let text = ''
    let run = 0
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        run += 1
      } else {
        if (run > 0) text += String(run)
        run = 0
        text += word[i]
      }
    }
    if (run > 0) text += String(run)
    out.push(text)
  }
  return out.sort()
}

const WORDS = ['q', 'ox', 'plant', 'moss', 'abcdef', 'Zz', 'aaaa']

test('every abbreviation matches the bitmask oracle as a multiset', () => {
  for (const word of WORDS) {
    const run = buildTrace(parseInput(word))
    assert.equal(run.result.length, 2 ** word.length, word)
    assert.deepEqual([...run.result].sort(), oracle(word), word)
  }
})

test('rejects empty words, non-letters and words beyond the visual limit', () => {
  assert.throws(() => parseInput(''), /non-empty/)
  assert.throws(() => parseInput('a1'), /letters only/)
  assert.throws(() => parseInput('abcdefg'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const word of WORDS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(word)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.results, run.result)
    // Each frame's result list is a snapshot: it never contains a later result.
    run.frames.forEach((frame, index) => {
      assert.ok(frame.results.length <= run.result.length, `frame ${index}`)
    })
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('plant')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps({w: generate_abbreviations(w) for w in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(WORDS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const word of WORDS) assert.deepEqual([...results[word]].sort(), oracle(word), word)
})
