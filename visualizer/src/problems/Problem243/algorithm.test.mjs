import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: compare every pair of positions.
function oracle(words, word1, word2) {
  let best = Infinity
  words.forEach((a, i) => words.forEach((b, j) => {
    if (a === word1 && b === word2) best = Math.min(best, Math.abs(i - j))
  }))
  return best
}

const cases = [
  { words: ['oak', 'pine', 'moss', 'oak', 'reed', 'pine', 'oak', 'moss', 'pine'], word1: 'oak', word2: 'pine' },
  { words: ['oak', 'moss', 'reed', 'pine'], word1: 'oak', word2: 'pine' },
  { words: ['cedar', 'pine', 'oak'], word1: 'pine', word2: 'oak' },
  { words: ['oak', 'elm', 'pine', 'oak', 'elm'], word1: 'oak', word2: 'elm' },
  { words: ['a', 'b', 'a', 'b', 'a', 'b'], word1: 'a', word2: 'b' },
  { words: ['x', 'y', 'x', 'y', 'z', 'z', 'z', 'y'], word1: 'x', word2: 'z' },
]

test('shortest gap matches the all-pairs oracle', () => {
  for (const input of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input.words, input.word1, input.word2), JSON.stringify(input))
  }
})

test('frames use known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(cases[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects equal target words, missing words and the visual size limit', () => {
  assert.throws(() => parseInput('{"words":["a","a"],"word1":"a","word2":"a"}'), /different/)
  assert.throws(() => parseInput('{"words":["a","b"],"word1":"a","word2":"c"}'), /occur/)
  assert.throws(() => parseInput(JSON.stringify({ words: Array(13).fill('a').concat(['b']), word1: 'a', word2: 'b' })), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([shortest_word_distance(c['words'], c['word1'], c['word2']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((input, index) => assert.equal(results[index], oracle(input.words, input.word1, input.word2), JSON.stringify(input)))
})
