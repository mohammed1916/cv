import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: O(n^2) longest chain on the original list. Envelope a sits inside b
// when a.w < b.w and a.h < b.h, so no sorting trick is needed.
function oracle(envelopes) {
  // Memoised longest chain starting at each envelope, considering every pair (no order assumed).
  const memo = new Array(envelopes.length).fill(0)
  const chainFrom = i => {
    if (memo[i]) return memo[i]
    let best = 1
    envelopes.forEach(([w, h], j) => {
      if (envelopes[i][0] < w && envelopes[i][1] < h) best = Math.max(best, 1 + chainFrom(j))
    })
    memo[i] = best
    return best
  }
  let answer = 0
  for (let i = 0; i < envelopes.length; i++) answer = Math.max(answer, chainFrom(i))
  return answer
}

const PRESETS = [
  [[3, 5], [6, 8], [4, 7], [6, 9], [8, 12], [9, 11], [11, 14], [4, 4]],
  [[5, 7], [5, 7], [5, 7]],
  [[2, 9], [4, 7], [6, 5], [8, 3]],
  [[4, 9]],
]

// Deterministic pseudo-random cases with small values so ties in width and height are common.
function randomCases(count) {
  let seed = 12345
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  const cases = []
  for (let c = 0; c < count; c++) {
    const n = 1 + (next() % 9)
    cases.push(Array.from({ length: n }, () => [1 + (next() % 6), 1 + (next() % 6)]))
  }
  return cases
}

const toText = envelopes => envelopes.map(([w, h]) => `${w},${h}`).join('; ')

test('longest chain equals the O(n^2) oracle on presets and random tie-heavy cases', () => {
  for (const envelopes of [...PRESETS, ...randomCases(400)]) {
    const run = buildTrace(parseInput(toText(envelopes)))
    assert.equal(run.result, oracle(envelopes), toText(envelopes))
  }
})

test('equal widths never chain', () => {
  assert.equal(buildTrace(parseInput('5,7; 5,8; 5,9')).result, 1)
})

test('rejects malformed input and out-of-range values', () => {
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('3;5'), /width,height/)
  assert.throws(() => parseInput('0,4'), /between 1 and/)
  assert.throws(() => parseInput('1,2; 3,4; 5,6; 7,8; 9,1; 2,3; 4,5; 6,7; 8,9; 1,1; 2,2; 3,3; 4,4'), /At most 12/)
})

test('frames name known phases and existing pseudocode lines; last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const envelopes of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(envelopes))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.tails.length, run.result)
    assert.equal(last.chain.length, run.result)
    // Each frame's chain really nests: widths and heights strictly increase.
    for (const frame of run.frames) {
      for (let k = 1; k < frame.chain.length; k++) {
        const a = frame.sorted[frame.chain[k - 1]]
        const b = frame.sorted[frame.chain[k]]
        assert.ok(a.w < b.w && a.h < b.h, 'chain nests')
      }
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('2,3; 4,5; 3,4')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...PRESETS, ...randomCases(150), []]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([maxEnvelopes([tuple(p) for p in c]) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((envelopes, index) => assert.equal(results[index], oracle(envelopes), `case ${index}`))
})
