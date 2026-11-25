import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a different formulation. Two strings are isomorphic exactly when, for every pair of
// positions, "same character in s" holds if and only if "same character in t" holds.
function oracle(s, t) {
  if (s.length !== t.length) return false
  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j < s.length; j++) {
      if ((s[i] === s[j]) !== (t[i] === t[j])) return false
    }
  }
  return true
}

const samples = [
  ['egg', 'add'], ['foo', 'bar'], ['paper', 'title'], ['badc', 'baba'], ['ab', 'aa'],
  ['abacabad', 'xyxzxyxw'], ['abca', 'xxxx'], ['moss', 'peep'], ['river', 'river'],
  ['a', 'z'], ['ab', 'ba'], ['aabb', 'abab'], ['a b', 'x y'],
]

test('solver result matches the pairwise oracle on named samples', () => {
  for (const [s, t] of samples) {
    assert.equal(buildTrace({ s, t }).result, oracle(s, t), `s=${s} t=${t}`)
  }
})

test('solver result matches the oracle for every pair of strings up to length 3 over {a,b,c}', () => {
  const strings = ['']
  for (let length = 1; length <= 3; length++) {
    for (const prefix of strings.filter(value => value.length === length - 1)) {
      for (const letter of ['a', 'b', 'c']) strings.push(prefix + letter)
    }
  }
  for (const s of strings) {
    for (const t of strings) {
      assert.equal(buildTrace({ s, t }).result, oracle(s, t), `s=${s} t=${t}`)
    }
  }
})

test('input parsing accepts two lines and rejects invalid input', () => {
  assert.deepEqual(parseInput('egg\nadd\n'), { s: 'egg', t: 'add' })
  assert.throws(() => parseInput('egg'), /line 1 and t on line 2/)
  assert.throws(() => parseInput('egg\n'), /line 1 and t on line 2/)
  assert.throws(() => parseInput('egg\nadds'), /same length/)
  assert.throws(() => parseInput('é\nx'), /ASCII/)
  assert.throws(() => parseInput(`${'a'.repeat(61)}\n${'b'.repeat(61)}`), /up to 60 characters/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [s, t] of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ s, t }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s: 'paper', t: 'title' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the exhaustive small set', () => {
  const pairs = []
  for (const [s, t] of samples) pairs.push([s, t])
  const strings = ['', 'a', 'b', 'c', 'aa', 'ab', 'ba', 'bb', 'abc', 'aba', 'abb', 'xyz']
  for (const s of strings) for (const t of strings) pairs.push([s, t])
  const script = `${python}\nimport json, sys\nprint(json.dumps([is_isomorphic(s, t) for s, t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([s, t], index) => assert.equal(results[index], oracle(s, t), `s=${s} t=${t}`))
})
