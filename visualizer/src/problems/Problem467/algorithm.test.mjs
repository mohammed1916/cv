import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every substring, keep the ones that are a run in the wrap order
// (each letter is the next letter after the previous, z followed by a), and count the distinct ones.
function oracle(s) {
  const distinct = new Set()
  for (let start = 0; start < s.length; start++) {
    for (let end = start + 1; end <= s.length; end++) {
      const piece = s.slice(start, end)
      let inWrap = true
      for (let k = 1; k < piece.length && inWrap; k++) {
        const step = (piece.charCodeAt(k) - piece.charCodeAt(k - 1) + 26) % 26
        if (step !== 1) inWrap = false
      }
      if (inWrap) distinct.add(piece)
    }
  }
  return distinct.size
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

test('every short string over a mixed alphabet matches the substring oracle', () => {
  for (const s of allStrings('abyz', 6)) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('presets and short edge cases match the oracle', () => {
  for (const s of ['wxyzabcdeabxyzabc', 'qqqqqq', 'acegik', 'rstuvw', 'z', 'zab', 'yzabyz']) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('rejects empty input, uppercase letters and other characters', () => {
  assert.throws(() => parseInput(''), /lowercase/)
  assert.throws(() => parseInput('abC'), /lowercase/)
  assert.throws(() => parseInput('ab1'), /lowercase/)
})

test('a long cyclic string matches the closed form (last occurrence of each letter)', () => {
  const n = 100000
  let s = ''
  for (let i = 0; i < n; i++) s += String.fromCharCode(97 + (i % 26))
  // Every position is inside one long run, so the best run for a letter is its last index + 1.
  const lastIndex = new Array(26).fill(-1)
  for (let i = 0; i < n; i++) lastIndex[i % 26] = i
  const expected = lastIndex.reduce((sum, index) => sum + index + 1, 0)
  assert.equal(buildTrace(parseInput(s)).result, expected)
})

test('frames name known phases and existing pseudocode lines, with bounded visual frames', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['wxyzabcdeabxyzabc', 'z', 'a'.repeat(500)]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    for (const frame of run.frames) assert.equal(frame.best.length, 26)
  }
  const long = buildTrace(parseInput('a'.repeat(5000)))
  assert.ok(long.frames.length < 500, 'visual frames stay bounded for long input')
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('wxyzab')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = ['wxyzabcdeabxyzabc', 'qqqqqq', 'acegik', 'rstuvw', 'z', 'zab', 'yzabyz', 'abcxyzabc']
  const script = `${python}\nimport json,sys\nprint(json.dumps([unique_substrings(s) for s in json.loads(sys.argv[1])]))`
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
