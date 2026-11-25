import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every substring and keep the longest one whose
// non-majority letters can be replaced within k changes.
function oracle(s, k) {
  let best = 0
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const counts = {}
      let maxCount = 0
      for (const c of s.slice(i, j + 1)) {
        counts[c] = (counts[c] || 0) + 1
        maxCount = Math.max(maxCount, counts[c])
      }
      if (j - i + 1 - maxCount <= k) best = Math.max(best, j - i + 1)
    }
  }
  return best
}

// Deterministic pseudo-random generator so failures reproduce.
function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomCase(random) {
  const alphabet = 'ABCD'.slice(0, 1 + Math.floor(random() * 4))
  const length = 1 + Math.floor(random() * 12)
  let s = ''
  for (let i = 0; i < length; i++) s += alphabet[Math.floor(random() * alphabet.length)]
  return { s, k: Math.floor(random() * (length + 1)) }
}

test('solver matches the substring oracle on fixed and random inputs', () => {
  const fixed = [
    { s: 'AABACCCBACCCBBBA', k: 2 }, { s: 'AABBBAAAC', k: 0 }, { s: 'QQQQQQ', k: 1 },
    { s: 'ABCDE', k: 5 }, { s: 'Z', k: 0 }, { s: 'ABAB', k: 1 },
  ]
  const random = rng(424)
  const cases = [...fixed]
  for (let i = 0; i < 300; i++) cases.push(randomCase(random))
  for (const { s, k } of cases) {
    const run = buildTrace({ s, k })
    assert.equal(run.result, oracle(s, k), `s=${s} k=${k}`)
  }
})

test('parser accepts the text format and rejects invalid input', () => {
  assert.deepEqual(parseInput('aabacc, 2'), { s: 'AABACC', k: 2 })
  assert.throws(() => parseInput('AB'), /comma/)
  assert.throws(() => parseInput('AB,3'), /at most the length/)
  assert.throws(() => parseInput('A'.repeat(41) + ',0'), /at most 40/)
})

test('frames use known phases, existing lines, and a complete final result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['AABACCCBACCCBBBA,2', 'Z,0', 'ABCDE,5']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.res, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput('AABACCCBACCCBBBA,2')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const random = rng(7)
  const cases = [{ s: 'AABACCCBACCCBBBA', k: 2 }, { s: 'Z', k: 0 }, { s: 'ABCDE', k: 5 }]
  for (let i = 0; i < 60; i++) cases.push(randomCase(random))
  const script = `${python}\nimport json,sys\nprint(json.dumps([character_replacement(c['s'], c['k']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.equal(results[i], oracle(c.s, c.k), `s=${c.s} k=${c.k}`))
})
