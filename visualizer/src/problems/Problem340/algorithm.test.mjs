import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: examine every substring and keep the longest with at most k distinct characters.
function oracle(s, k) {
  let best = 0
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const distinct = new Set(s.slice(i, j + 1)).size
      if (distinct <= k) best = Math.max(best, j - i + 1)
    }
  }
  return best
}

function sampleCases() {
  const alphabet = ['a', 'b', 'c']
  const cases = []
  for (const s of ['', 'a', 'ab', 'aba', 'abcabc', 'aabacbebebe', 'eceba', 'aabbcc']) {
    for (let k = 0; k <= 4; k++) cases.push({ s, k })
  }
  // Deterministic pseudo-random strings over a small alphabet.
  let seed = 7
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  for (let n = 0; n < 150; n++) {
    const length = next() % 14
    let s = ''
    for (let i = 0; i < length; i++) s += alphabet[next() % alphabet.length]
    cases.push({ s, k: next() % 4 })
  }
  return cases
}

test('solver trace result matches the all-substrings oracle on many inputs', () => {
  for (const { s, k } of sampleCases()) {
    const run = buildTrace(parseInput(JSON.stringify({ s, k })))
    assert.equal(run.result, oracle(s, k), `s=${s} k=${k}`)
  }
})

test('rejects malformed input, non-integer k, and inputs above the visual limit', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('{"s":"abc","k":-1}'), /non-negative/)
  assert.throws(() => parseInput('{"s":"abc","k":1.5}'), /non-negative/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(61), k: 1 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ s: 'eceba', k: 2 }, { s: 'cedar', k: 0 }, { s: '', k: 2 }, { s: 'maple', k: 8 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s: 'aabacbebebe', k: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [['eceba', 2], ['aa', 1], ['abcadcacacaca', 3], ['abc', 0], ['', 2], ['aabacbebebe', 3], ['maple', 8]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([length_of_longest_substring_k_distinct(s, k) for s, k in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach(([s, k], index) => assert.equal(results[index], oracle(s, k), `s=${s} k=${k}`))
})
