import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/shortest-word-distance-ii.js'

// Independent oracle: compare every pair of positions directly, no sorting or pointers.
function oracle(words, word1, word2) {
  let best = Infinity
  words.forEach((x, i) => {
    words.forEach((y, j) => {
      if (x === word1 && y === word2) best = Math.min(best, Math.abs(i - j))
    })
  })
  return best
}

// Deterministic pseudo-random word lists so the test is repeatable.
function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

function randomCase(random) {
  const vocabulary = ['oak', 'pine', 'moss', 'reed', 'cedar']
  const length = 2 + Math.floor(random() * 12)
  const words = Array.from({ length }, () => vocabulary[Math.floor(random() * vocabulary.length)])
  const present = [...new Set(words)]
  if (present.length < 2) return randomCase(random)
  const word1 = present[Math.floor(random() * present.length)]
  let word2 = present[Math.floor(random() * present.length)]
  while (word2 === word1) word2 = present[Math.floor(random() * present.length)]
  return { words, word1, word2 }
}

test('the solver matches the all-pairs oracle on the authored presets and random lists', () => {
  for (const example of authoredExamples) {
    const [words, word1, word2] = example.input
    const run = buildTrace(parseInput(JSON.stringify(example.input)))
    assert.equal(run.result, oracle(words, word1, word2), example.label)
  }
  const random = lcg(244)
  for (let k = 0; k < 300; k++) {
    const { words, word1, word2 } = randomCase(random)
    const run = buildTrace(parseInput(JSON.stringify([words, word1, word2])))
    assert.equal(run.result, oracle(words, word1, word2), JSON.stringify([words, word1, word2]))
  }
})

test('rejects malformed input, equal query words and absent query words', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('[["a"],"a"]'), /\[words, word1, word2\]/)
  assert.throws(() => parseInput('[["oak","pine"],"oak","oak"]'), /must differ/)
  assert.throws(() => parseInput('[["oak","pine"],"oak","reed"]'), /must appear/)
  assert.throws(() => parseInput('[["Oak","pine"],"pine","oak"]'), /lowercase/)
})

test('frames name known phases and existing pseudocode lines, and the final frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of authoredExamples.map(example => JSON.stringify(example.input))) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best, run.result)
  }
})

test('every pseudocode line a frame highlights has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[["a","b","a","b"],"a","b"]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python WordDistance agrees with the oracle on the presets and random lists', () => {
  const cases = authoredExamples.map(example => example.input)
  const random = lcg(2440)
  for (let k = 0; k < 100; k++) {
    const { words, word1, word2 } = randomCase(random)
    cases.push([words, word1, word2])
  }
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([WordDistance(w).shortest(a, b) for w, a, b in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([words, word1, word2], index) => {
    assert.equal(results[index], oracle(words, word1, word2), JSON.stringify([words, word1, word2]))
  })
})
