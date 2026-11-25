import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle, written from the definition rather than the table method: find the largest K
// such that s2 repeated K times is a subsequence of s1 repeated n1 times, then floor(K / n2).
function isSubsequence(pattern, text) {
  let k = 0
  for (const ch of text) {
    if (k < pattern.length && ch === pattern[k]) k++
  }
  return k === pattern.length
}

function oracle({ s1, n1, s2, n2 }) {
  const text = s1.repeat(n1)
  let copies = 0
  while (isSubsequence(s2.repeat(copies + 1), text)) copies++
  return Math.floor(copies / n2)
}

function allStrings(alphabet, maxLength) {
  const out = []
  let level = ['']
  for (let length = 1; length <= maxLength; length++) {
    level = level.flatMap(prefix => [...alphabet].map(letter => prefix + letter))
    out.push(...level)
  }
  return out
}

test('small exhaustive cases match the subsequence oracle', () => {
  const words = allStrings('abc', 3)
  for (const s1 of words) {
    for (const s2 of words) {
      for (const n1 of [1, 2, 3, 4]) {
        for (const n2 of [1, 2]) {
          const parsed = parseInput(`${s1},${n1},${s2},${n2}`)
          assert.equal(buildTrace(parsed).result, oracle(parsed), `s1=${s1} n1=${n1} s2=${s2} n2=${n2}`)
        }
      }
    }
  }
})

test('rejects malformed input and out-of-range values', () => {
  assert.throws(() => parseInput('abc,2,ab'), /four comma-separated/)
  assert.throws(() => parseInput('AB,2,ab,1'), /lowercase/)
  assert.throws(() => parseInput('ab,0,ab,1'), /n1 must/)
  assert.throws(() => parseInput('ab,2,ab,1000001'), /n2 must/)
})

test('frames name known phases, existing lines and full table snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['abac,8,aac,2', 'pine,5,oak,1', 'moss,6,moss,2', 'ab,2,aabb,2']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    const m = run.input.s2.length
    for (const frame of run.frames) assert.equal(frame.cnt.length, m)
  }
})

test('a large repetition count still matches the table walk with no frame overflow', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('abc,1000000,ca,1')))
  // Each "ca" needs the c at the end of one copy of "abc" and the a at the start of the next,
  // so K pairs use K + 1 copies: K = n1 - 1 = 999999.
  assert.equal(run.result, 999999)
  assert.ok(run.frames.length < 300, 'visual frames stay bounded')
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('abac,8,aac,2')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and boundary cases', () => {
  const cases = [
    ['abac', 8, 'aac', 2], ['pine', 5, 'oak', 1], ['moss', 6, 'moss', 2], ['ab', 2, 'aabb', 2],
    ['a', 1, 'a', 1], ['abc', 7, 'ca', 1], ['aaa', 3, 'aa', 2],
  ]
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([count_repetitions(*c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([s1, n1, s2, n2], index) => {
    assert.equal(results[index], oracle({ s1, n1, s2, n2 }), `case ${s1},${n1},${s2},${n2}`)
  })
})
