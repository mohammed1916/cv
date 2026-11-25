import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the two sequences are isomorphic exactly when equal positions
// agree on both sides, checked pair by pair (no maps involved).
function oracle(pattern, sentence) {
  const words = sentence.split(' ')
  if (pattern.length !== words.length) return false
  for (let i = 0; i < pattern.length; i += 1) {
    for (let j = 0; j < pattern.length; j += 1) {
      if ((pattern[i] === pattern[j]) !== (words[i] === words[j])) return false
    }
  }
  return true
}

test('every pattern and word sequence over a small alphabet matches the pairwise oracle', () => {
  const patterns = ['']
  for (let length = 1; length <= 4; length += 1) {
    for (const prefix of patterns.filter(p => p.length === length - 1)) {
      for (const letter of ['a', 'b', 'c']) patterns.push(prefix + letter)
    }
  }
  const wordChoices = ['oak', 'pine', 'moss']
  const sentences = []
  for (let length = 1; length <= 4; length += 1) {
    const build = (prefix, depth) => depth === 0 ? [prefix] : wordChoices.flatMap(word => build(prefix ? `${prefix} ${word}` : word, depth - 1))
    sentences.push(...build('', length))
  }
  for (const pattern of patterns.filter(p => p.length > 0)) {
    for (const sentence of sentences) {
      const run = buildTrace(parseInput(`${pattern} ${sentence}`))
      assert.equal(run.result, oracle(pattern, sentence), `pattern=${pattern} sentence=${sentence}`)
    }
  }
})

test('rejects inputs outside the official alphabet and spacing', () => {
  assert.throws(() => parseInput('AB oak pine'), /lowercase/)
  assert.throws(() => parseInput('ab  oak pine'), /single spaces/)
  assert.throws(() => parseInput('ab oak  pine'), /single spaces/)
  assert.throws(() => parseInput('abc'), /space/)
  assert.throws(() => parseInput('a'.repeat(301) + ' oak'), /at most 300/)
})

test('frames name known phases and existing pseudocode lines, and end with a done frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['abba moss reed reed moss', 'ab oak oak', 'aba oak pine', 'abacabad oak pine oak moss oak pine oak reed']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('abba moss reed reed moss')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [
    ['abba', 'moss reed reed moss'],
    ['abba', 'moss reed reed reed'],
    ['ab', 'oak oak'],
    ['aba', 'oak pine'],
    ['abacabad', 'oak pine oak moss oak pine oak reed'],
    ['a', 'oak'],
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([word_pattern(p, s) for p, s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([pattern, sentence], index) => {
    assert.equal(results[index], oracle(pattern, sentence), `pattern=${pattern} sentence=${sentence}`)
  })
})
