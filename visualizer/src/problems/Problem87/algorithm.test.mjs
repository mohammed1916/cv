import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: generate every scramble of a string directly from the definition
// (the string itself, or a split whose halves are each scrambled, in either order).
const cache = new Map()
function scrambles(text) {
  if (text.length <= 1) return new Set([text])
  if (cache.has(text)) return cache.get(text)
  const out = new Set([text])
  for (let i = 1; i < text.length; i++) {
    const lefts = scrambles(text.slice(0, i))
    const rights = scrambles(text.slice(i))
    for (const left of lefts) {
      for (const right of rights) {
        out.add(left + right)
        out.add(right + left)
      }
    }
  }
  cache.set(text, out)
  return out
}

function words(alphabet, length) {
  let frontier = ['']
  for (let k = 0; k < length; k++) frontier = frontier.flatMap(prefix => [...alphabet].map(letter => prefix + letter))
  return frontier
}

test('every pair of equal-length strings over {a,b,c} up to length 4 matches the generation oracle', () => {
  for (let length = 1; length <= 4; length++) {
    for (const s1 of words('abc', length)) {
      const allowed = scrambles(s1)
      for (const s2 of words('abc', length)) {
        const run = buildTrace(parseInput(JSON.stringify({ s1, s2 })))
        assert.equal(run.result, allowed.has(s2), `s1=${s1} s2=${s2}`)
      }
    }
  }
})

test('every pair over {a,b} of length 5 matches the generation oracle', () => {
  for (const s1 of words('ab', 5)) {
    const allowed = scrambles(s1)
    for (const s2 of words('ab', 5)) {
      assert.equal(buildTrace({ s1, s2 }).result, allowed.has(s2), `s1=${s1} s2=${s2}`)
    }
  }
})

test('rejects inputs outside the official constraints and the visual limit is labelled', () => {
  assert.throws(() => parseInput('{"s1":"ab","s2":"abc"}'), /same length/)
  assert.throws(() => parseInput('{"s1":"aB","s2":"aB"}'), /lowercase/)
  assert.throws(() => parseInput('{"s1":"","s2":""}'), /lowercase/)
  assert.throws(() => parseInput('{"s1":"abcdefghi","s2":"abcdefghi"}'), /Visual limit/)
  assert.throws(() => parseInput('[]'), /string fields/)
})

test('frames name known phases and existing pseudocode lines, and the final frame reports the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [s1, s2] of [['planet', 'netpla'], ['fghij', 'hfjgi'], ['harbor', 'harbor'], ['abbc', 'abcc'], ['q', 'q']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ s1, s2 }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.equal(run.result, scrambles(s1).has(s2))
  }
})

test('every pseudocode line used in a frame has a non-blank Python line', () => {
  const pythonLines = python.split('\n')
  const used = new Set(buildTrace({ s1: 'great', s2: 'rgeat' }).frames.map(frame => frame.activeLine))
  for (const line of used) {
    const target = pythonLineMap[line]
    assert.ok(target, `missing map for line ${line}`)
    assert.ok(pythonLines[target - 1]?.trim(), `python line ${target} is blank`)
  }
})

test('Python solution agrees with the oracle on the walkthrough presets and exhaustive small pairs', () => {
  const cases = []
  for (let length = 1; length <= 3; length++) {
    for (const s1 of words('ab', length)) for (const s2 of words('ab', length)) cases.push({ s1, s2 })
  }
  cases.push({ s1: 'planet', s2: 'netpla' }, { s1: 'fghij', s2: 'hfjgi' }, { s1: 'abbc', s2: 'abcc' })
  const script = `${python}
import json, sys
print(json.dumps([is_scramble(c['s1'], c['s2']) for c in json.loads(sys.argv[1])]))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  cases.forEach((c, index) => assert.equal(results[index], scrambles(c.s1).has(c.s2), `case ${JSON.stringify(c)}`))
})
