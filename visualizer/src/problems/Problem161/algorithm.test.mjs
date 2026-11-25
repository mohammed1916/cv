import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: classic Levenshtein edit distance by dynamic programming; the answer is distance === 1.
function oracle(s, t) {
  let prev = Array.from({ length: t.length + 1 }, (_, j) => j)
  for (let i = 1; i <= s.length; i++) {
    const row = [i]
    for (let j = 1; j <= t.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (s[i - 1] === t[j - 1] ? 0 : 1))
    }
    prev = row
  }
  return prev[t.length] === 1
}

const PAIRS = [
  ['riverbank', 'riverbanks'], ['lantern', 'lantorn'], ['meadow', 'meadow'], ['cedar', 'cider'],
  ['', 'q'], ['a', 'b'], ['aaaa', 'aaa'], ['abcdefghijklmnopqrstuvwxyzabcd', 'abcdefghijklmnopqrstuvwxyzabce'],
  ['tgzgmihgvgpewoocvhzehcyrthio', 'tgzgmihgvgpewqoocvhzehcyrthio'], ['', ''], ['ab', 'ba'], ['a', 'abc'],
]

test('preset pairs match the Levenshtein oracle', () => {
  for (const [s, t] of PAIRS) {
    assert.equal(buildTrace({ s, t }).result, oracle(s, t), `${s} / ${t}`)
  }
})

test('random pairs over a tiny alphabet match the oracle in both orders', () => {
  let seed = 161
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  for (let k = 0; k < 500; k++) {
    const make = () => Array.from({ length: rnd(7) }, () => 'abc'[rnd(3)]).join('')
    const s = make()
    const t = make()
    assert.equal(buildTrace({ s, t }).result, oracle(s, t), `${s} / ${t}`)
    assert.equal(buildTrace({ s: t, t: s }).result, oracle(t, s), `${t} / ${s}`)
  }
})

test('frames name known phases and existing pseudocode lines, and finish with done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [s, t] of PAIRS) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ s, t }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set()
  for (const [s, t] of PAIRS) buildTrace({ s, t }).frames.forEach(frame => used.add(frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput accepts lowercase strings up to 30 characters and rejects the rest', () => {
  assert.deepEqual(parseInput('{"s":"cart","t":"cat"}'), { s: 'cart', t: 'cat' })
  assert.throws(() => parseInput('{"s":"Cart","t":"cat"}'), /lowercase/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(31), t: '' })), /30/)
  assert.throws(() => parseInput('[1]'), /object/)
})

test('Python one_edit_apart agrees with the oracle', () => {
  const harness = `${python}
import json, sys
pairs = json.loads(sys.argv[1])
print(json.dumps([one_edit_apart(s, t) for s, t in pairs]))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-c', harness, JSON.stringify(PAIRS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  PAIRS.forEach(([s, t], index) => assert.equal(results[index], oracle(s, t), `${s} / ${t}`))
})
