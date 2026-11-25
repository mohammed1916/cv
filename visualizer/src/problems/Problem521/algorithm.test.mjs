import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every subsequence of both strings and keep the longest one that
// appears in exactly one of the two sets.
function subsequences(word) {
  const out = new Set([''])
  for (const ch of word) {
    for (const existing of [...out]) out.add(existing + ch)
  }
  return out
}

function oracle(a, b) {
  const subA = subsequences(a)
  const subB = subsequences(b)
  let best = -1
  for (const candidate of new Set([...subA, ...subB])) {
    if (candidate === '') continue
    if (subA.has(candidate) !== subB.has(candidate)) best = Math.max(best, candidate.length)
  }
  return best
}

function allWords(alphabet, maxLength) {
  const out = []
  let words = ['']
  for (let length = 1; length <= maxLength; length++) {
    words = words.flatMap(prefix => alphabet.map(letter => prefix + letter))
    out.push(...words.filter(word => word.length === length))
  }
  return out
}

test('every pair of binary strings up to length three matches the subsequence-set oracle', () => {
  const words = allWords(['a', 'b'], 3)
  for (const a of words) {
    for (const b of words) {
      assert.equal(buildTrace(parseInput(JSON.stringify([a, b]))).result, oracle(a, b), `a=${a} b=${b}`)
    }
  }
})

test('representative pairs produce valid workspace runs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const pair of [['riverbank', 'silveroak'], ['lantern', 'lantern'], ['pine', 'moss']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(pair))))
    assert.equal(run.result, oracle(...pair), `pair=${pair}`)
  }
})

test('rejects malformed input and official-range violations', () => {
  assert.throws(() => parseInput('["a"]'), /exactly two strings/)
  assert.throws(() => parseInput('[1,"a"]'), /exactly two strings/)
  assert.throws(() => parseInput('["","a"]'), /between 1 and 100/)
  assert.throws(() => parseInput('["Ab","c"]'), /lowercase/)
})

test('Python solution agrees with the oracle on small pairs', () => {
  const words = allWords(['a', 'b'], 3)
  const pairs = []
  for (const a of words) for (const b of words) pairs.push([a, b])
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_lus_length(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([a, b], index) => assert.equal(results[index], oracle(a, b), `a=${a} b=${b}`))
})
