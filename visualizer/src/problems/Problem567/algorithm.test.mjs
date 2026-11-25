import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every window of length |s1| and compare sorted letters with sorted s1.
function oracle(s1, s2) {
  const key = text => [...text].sort().join('')
  if (s1.length > s2.length) return false
  const target = key(s1)
  for (let start = 0; start + s1.length <= s2.length; start++) {
    if (key(s2.slice(start, start + s1.length)) === target) return true
  }
  return false
}

// Seeded random pairs over a small alphabet so that matches occur often.
function seededPairs(count, maxS2) {
  let seed = 567
  const next = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  const word = length => Array.from({ length }, () => 'abcd'[Math.floor(next() * 4)]).join('')
  const pairs = []
  for (let t = 0; t < count; t++) {
    const s1 = word(1 + Math.floor(next() * 4))
    const s2 = word(1 + Math.floor(next() * maxS2))
    pairs.push({ s1, s2 })
  }
  return pairs
}

test('hand-checked example: "ab" in "eidbaooo" is true (window "ba")', () => {
  const run = buildTrace(parseInput('{"s1":"ab","s2":"eidbaooo"}'))
  assert.equal(run.result, true)
  assert.equal(oracle('ab', 'eidbaooo'), true)
})

test('hand-checked example: "ab" in "eidboaoo" is false', () => {
  assert.equal(buildTrace(parseInput('{"s1":"ab","s2":"eidboaoo"}')).result, false)
  assert.equal(oracle('ab', 'eidboaoo'), false)
})

test('s1 longer than s2 is false and whole-string matches are true', () => {
  assert.equal(buildTrace(parseInput('{"s1":"abcd","s2":"abc"}')).result, false)
  assert.equal(buildTrace(parseInput('{"s1":"cabb","s2":"bbac"}')).result, true)
})

test('seeded random pairs match the independent oracle', () => {
  for (const { s1, s2 } of seededPairs(500, 14)) {
    assert.equal(buildTrace({ s1, s2 }).result, oracle(s1, s2), `s1=${s1} s2=${s2}`)
  }
})

test('frames name known phases and existing pseudocode lines; the final frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['{"s1":"ab","s2":"eidbaooo"}', '{"s1":"ab","s2":"eidboaoo"}', '{"s1":"q","s2":"riverqbank"}']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).found, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"s1":"ab","s2":"eidboaoo"}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput rejects non-lowercase text and long inputs', () => {
  assert.throws(() => parseInput('{"s1":"AB","s2":"x"}'), /lowercase/)
  assert.throws(() => parseInput('{"s1":"","s2":"x"}'), /1 to 10/)
  assert.throws(() => parseInput('["ab","x"]'), /JSON object/)
  assert.throws(() => parseInput(JSON.stringify({ s1: 'a', s2: 'b'.repeat(25) })), /Visual limit/)
})

test('Python solution agrees with the oracle (skipped when python3 is missing)', () => {
  const pairs = [...seededPairs(120, 16), { s1: 'aabc', s2: 'zzabxacaabyy' }, { s1: 'aabc', s2: 'abacccdd' }]
  const harness = `${python}
import json, sys
pairs = json.loads(sys.argv[1])
print(json.dumps([Solution().checkInclusion(p['s1'], p['s2']) for p in pairs]))`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach((pair, index) => assert.equal(results[index], oracle(pair.s1, pair.s2), `pair ${JSON.stringify(pair)}`))
})
