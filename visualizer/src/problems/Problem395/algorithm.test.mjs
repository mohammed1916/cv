import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every substring and keep the longest one whose characters all occur at least k times.
function oracle(s, k) {
  let best = 0
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) {
      const sub = s.slice(i, j)
      const counts = {}
      for (const ch of sub) counts[ch] = (counts[ch] ?? 0) + 1
      if (Object.values(counts).every(n => n >= k)) best = Math.max(best, sub.length)
    }
  }
  return best
}

test('every short string over a three-letter alphabet matches the brute-force oracle', () => {
  const strings = ['']
  for (let length = 1; length <= 7; length++) {
    for (const prefix of strings.filter(s => s.length === length - 1)) {
      for (const ch of 'abc') strings.push(prefix + ch)
    }
  }
  for (const s of strings.filter(value => value.length > 0)) {
    for (let k = 1; k <= 4; k++) {
      assert.equal(buildTrace(parseInput(`${s},${k}`)).result, oracle(s, k), `s=${s} k=${k}`)
    }
  }
})

test('authored presets match the brute-force oracle', () => {
  const cases = [['aaabbbxccccdddyeee', 3], ['aabbccaabb', 2], ['abcdef', 2], ['forest', 1], ['aaabb', 6]]
  for (const [s, k] of cases) {
    assert.equal(buildTrace(parseInput(`${s},${k}`)).result, oracle(s, k), `s=${s} k=${k}`)
  }
})

test('parseInput enforces the s,k form and the stated bounds', () => {
  assert.throws(() => parseInput('aaab'), /s,k/)
  assert.throws(() => parseInput('aA,2'), /lowercase/)
  assert.throws(() => parseInput('aaab,0'), /between 1 and 100000/)
  assert.throws(() => parseInput('aaab,x'), /whole number/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['aaabbbxccccdddyeee,3', 'aabbccaabb,2', 'abcdef,2', 'aaabb,6']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const lines = new Set(buildTrace(parseInput('aaabbbxccccdddyeee,3')).frames.map(frame => frame.activeLine))
  for (const line of lines) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [['aaabbbxccccdddyeee', 3], ['aabbccaabb', 2], ['abcdef', 2], ['forest', 1], ['aaabb', 6], ['ababbc', 2]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([longest_substring(s, k) for s, k in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(([s, k]) => oracle(s, k)))
})
