import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/shortest-word-distance-iii.js'

// Independent oracle: test every ordered pair of distinct indices directly.
function oracle(words, word1, word2) {
  let best = Infinity
  for (let i = 0; i < words.length; i++) {
    for (let j = 0; j < words.length; j++) {
      if (i !== j && words[i] === word1 && words[j] === word2) best = Math.min(best, Math.abs(i - j))
    }
  }
  return best
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

function randomCase(random) {
  const vocabulary = ['oak', 'pine', 'moss']
  const length = 2 + Math.floor(random() * 12)
  const words = Array.from({ length }, () => vocabulary[Math.floor(random() * vocabulary.length)])
  const present = [...new Set(words)]
  const word1 = present[Math.floor(random() * present.length)]
  const word2 = present[Math.floor(random() * present.length)]
  return { words, word1, word2 }
}

test('the solver matches the pairwise oracle on presets, equal-word cases and random lists', () => {
  for (const example of authoredExamples) {
    const [words, word1, word2] = example.input
    assert.equal(buildTrace(parseInput(JSON.stringify(example.input))).result, oracle(words, word1, word2), example.label)
  }
  const random = lcg(245)
  for (let k = 0; k < 400; k++) {
    const { words, word1, word2 } = randomCase(random)
    const text = JSON.stringify([words, word1, word2])
    assert.equal(buildTrace(parseInput(text)).result, oracle(words, word1, word2), text)
  }
})

test('equal query words use two distinct occurrences, never the same index', () => {
  assert.equal(buildTrace(parseInput('[["a","b","a"],"a","a"]')).result, 2)
  assert.equal(buildTrace(parseInput('[["a"],"a","a"]')).result, Infinity)
  assert.equal(buildTrace(parseInput('[["a","a","b","a"],"a","a"]')).result, 1)
})

test('rejects malformed input and absent query words', () => {
  assert.throws(() => parseInput('[["oak"],"oak"]'), /\[words, word1, word2\]/)
  assert.throws(() => parseInput('[["oak","pine"],"oak","reed"]'), /must appear/)
  assert.throws(() => parseInput('[["Oak"],"Oak","Oak"]'), /lowercase/)
})

test('frames name known phases and existing pseudocode lines, and the final frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of [...authoredExamples.map(example => JSON.stringify(example.input)), '[["a"],"a","a"]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, Number.isFinite(run.result) ? run.result : null)
  }
})

test('every pseudocode line a frame highlights has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[["a","b","a","a"],"a","a"]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python shortest_word_distance agrees with the oracle', () => {
  const cases = authoredExamples.map(example => example.input)
  const random = lcg(2450)
  for (let k = 0; k < 150; k++) {
    const { words, word1, word2 } = randomCase(random)
    cases.push([words, word1, word2])
  }
  // float('inf') is written as null so the JSON stays valid; null maps back to Infinity below.
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([None if shortest_word_distance(w, a, b) == float('inf') else shortest_word_distance(w, a, b) for w, a, b in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([words, word1, word2], index) => {
    assert.equal(results[index] ?? Infinity, oracle(words, word1, word2), JSON.stringify([words, word1, word2]))
  })
})
