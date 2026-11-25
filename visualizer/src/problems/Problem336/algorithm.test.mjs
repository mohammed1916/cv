import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { parseInput, buildTrace, palindromePairs, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const HAS_PYTHON = spawnSync('python3', ['--version']).status === 0

// Independent oracle: test every ordered pair of distinct indices by concatenating the two words.
function oracle(words) {
  const out = []
  for (let i = 0; i < words.length; i++) {
    for (let j = 0; j < words.length; j++) {
      if (i === j) continue
      const s = words[i] + words[j]
      if (s === [...s].reverse().join('')) out.push([i, j])
    }
  }
  return out
}

const sorted = pairs => pairs.map(p => JSON.stringify(p)).sort()

function randomWords(seed, count) {
  let s = seed
  const pool = new Set()
  while (pool.size < count) {
    s = (s * 1103515245 + 12345) % 2147483648
    const length = (s >>> 16) % 5
    let word = ''
    for (let k = 0; k < length; k++) {
      s = (s * 1103515245 + 12345) % 2147483648
      word += 'ab'[(s >>> 16) % 2]
    }
    pool.add(word)
  }
  return [...pool]
}

test('solver matches the concatenation oracle on the worked presets', () => {
  const cases = [
    ['moss', 'ssom', 'level', '', 'ab', 'ba', 'aba'],
    ['pine', 'oak', 'cedar'],
    ['', 'rotator', 'noon', 'abc'],
    ['bat', 'tab', 'cat'],
    ['a', ''],
  ]
  for (const words of cases) assert.deepEqual(sorted(palindromePairs(words)), sorted(oracle(words)), JSON.stringify(words))
})

test('solver matches the oracle on many generated word sets', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const words = randomWords(seed, 1 + (seed % 7))
    assert.deepEqual(sorted(palindromePairs(words)), sorted(oracle(words)), JSON.stringify(words))
  }
})

test('trace result matches the oracle and frames never show a later pair', () => {
  for (const words of [['moss', 'ssom', 'level', '', 'ab', 'ba', 'aba'], ['', 'rotator', 'noon', 'abc']]) {
    const run = buildTrace(words)
    assert.deepEqual(sorted(run.result), sorted(oracle(words)), JSON.stringify(words))
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.pairs.length >= previous, 'pairs only grow')
      previous = frame.pairs.length
    }
    assert.equal(run.frames.at(-1).pairs.length, run.result.length)
  }
})

test('parseInput rejects malformed, duplicate, non-lowercase and oversized input', () => {
  assert.throws(() => parseInput('["a",'), /JSON/)
  assert.throws(() => parseInput('"abc"'), /JSON array of strings/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput('["ab","ab"]'), /distinct/)
  assert.throws(() => parseInput('["Ab"]'), /lowercase/)
  assert.throws(() => parseInput('["abcdefghi"]'), /Visual limit/)
  assert.throws(() => parseInput('["a","b","c","d","e","f","g","h","i"]'), /Visual limit/)
})

test('frames name known phases and existing lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(['bat', 'tab', 'cat']))
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle', { skip: !HAS_PYTHON }, () => {
  const inputs = [['moss', 'ssom', 'level', '', 'ab', 'ba', 'aba'], ['pine', 'oak', 'cedar'], ['', 'rotator', 'noon', 'abc']]
  for (let seed = 5; seed < 80; seed++) inputs.push(randomWords(seed, 1 + (seed % 6)))
  const script = `${python}\nimport json,sys\nprint(json.dumps([palindrome_pairs(w) for w in json.loads(sys.argv[1])]))`
  const results = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' }))
  inputs.forEach((words, index) => assert.deepEqual(sorted(results[index]), sorted(oracle(words)), JSON.stringify(words)))
})
