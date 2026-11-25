import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every substring directly and keep the longest one with at most two letters.
function oracle(s) {
  let best = 0
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const distinct = new Set(s.slice(i, j + 1)).size
      if (distinct <= 2) best = Math.max(best, j - i + 1)
    }
  }
  return best
}

const SAMPLES = ['aabccbbdddeeeffef', 'abcdefg', 'zzzzzz', 'xyxyxyxy', '', 'q', 'abba', 'gebfacffgbdebbdgbefeebaedccaaafeaffbaeedaccabdcddefcececcdgccbdcfbfcbeaaeeefaeabfabcgcbecccfgadccebfdddfbcbfgdcbcdgbfaaf']

test('sample strings match the substring oracle', () => {
  assert.equal(buildTrace('xyzzyx').result, 4)
  assert.equal(buildTrace('pppqqqrrrr').result, 7)
  for (const s of SAMPLES) assert.equal(buildTrace(s).result, oracle(s), s)
})

test('random lowercase strings over small alphabets match the oracle', () => {
  let seed = 159
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  for (let t = 0; t < 400; t++) {
    const alphabet = 'abcdefghij'.slice(0, 1 + rnd(6))
    const s = Array.from({ length: rnd(31) }, () => alphabet[rnd(alphabet.length)]).join('')
    assert.equal(buildTrace(s).result, oracle(s), s)
  }
})

test('the reported window is valid and has the reported length', () => {
  for (const s of SAMPLES) {
    const run = buildTrace(s)
    assert.equal(run.window.length, run.result)
    assert.ok(new Set(run.window).size <= 2, `window ${run.window}`)
    assert.ok(s.includes(run.window) || run.window === '')
  }
})

test('frames name known phases and existing pseudocode lines, and finish with done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of SAMPLES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(s))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace('aabccbbdddeeeffef').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput accepts lowercase letters up to 400 and rejects the rest', () => {
  assert.equal(parseInput('abc'), 'abc')
  assert.throws(() => parseInput('AB'), /lowercase/)
  assert.throws(() => parseInput('a'.repeat(401)), /400/)
})

test('Python solution agrees with the oracle on samples and boundary strings', () => {
  const inputs = [...SAMPLES, 'a'.repeat(400)]
  const harness = `${python}
import json, sys
print(json.dumps([longestTwoDistinct(s) for s in json.loads(sys.argv[1])]))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-c', harness, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  inputs.forEach((s, index) => assert.equal(results[index], oracle(s), s))
})
