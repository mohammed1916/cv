import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a letter is unique when its first and last occurrence coincide.
function oracle(s) {
  for (let i = 0; i < s.length; i++) {
    if (s.indexOf(s[i]) === s.lastIndexOf(s[i])) return i
  }
  return -1
}

// Every string over {a, b, c} of length 1..6 (1092 strings).
function allStrings() {
  const out = []
  const build = prefix => {
    if (prefix.length > 0) out.push(prefix)
    if (prefix.length === 6) return
    for (const ch of 'abc') build(prefix + ch)
  }
  build('')
  return out
}

test('every string over {a,b,c} up to length 6 matches the indexOf oracle', () => {
  for (const s of allStrings()) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('input parsing rejects empty, uppercase, digits and long strings', () => {
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('aB'), /lowercase/)
  assert.throws(() => parseInput('a1'), /lowercase/)
  assert.throws(() => parseInput('a'.repeat(41)), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; counts are per-frame snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['mmnnooppqrrsstt', 'aabbccddeeff', 'zaabbcc', 'v', 'abab']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(s))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.equal(run.frames.at(-1).result, run.result)
  }
  const run = buildTrace('aba')
  const countFrames = run.frames.filter(frame => frame.phase === 'count')
  assert.deepEqual(countFrames.map(frame => frame.counts.a), [1, 1, 2])
  assert.equal(countFrames[0].counts.b, undefined)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('leetcode').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the exhaustive small set', () => {
  const inputs = allStrings()
  const script = `${python}\nimport json,sys\nprint(json.dumps([first_uniq_char(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((s, index) => assert.equal(results[index], oracle(s), `s=${s}`))
})
