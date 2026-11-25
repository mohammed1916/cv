import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count the '1' characters in the binary text (no bit tricks).
function oracle(n) {
  return n.toString(2).split('').filter(ch => ch === '1').length
}

function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('matches the character-count oracle on boundary and random 32-bit values', () => {
  const fixed = [0, 1, 2, 3, 11, 15371, 2147483648, 2147483647, 4294967295, 4294967294]
  for (const n of fixed) assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  const random = rng(191)
  for (let trial = 0; trial < 500; trial++) {
    const n = Math.floor(random() * 4294967296)
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('each clear step removes exactly one set bit and the loop ends at zero', () => {
  const run = buildTrace(parseInput('4294967295'))
  const clears = run.frames.filter(f => f.phase === 'clear')
  assert.equal(clears.length, 32)
  clears.forEach(frame => assert.equal((frame.before & (frame.before - 1)) >>> 0, frame.n))
  assert.equal(run.frames.at(-1).n, 0)
})

test('rejects non-numeric input and values outside 32 unsigned bits', () => {
  assert.throws(() => parseInput('-5'), /whole number/)
  assert.throws(() => parseInput('0x1f'), /whole number/)
  assert.throws(() => parseInput('4294967296'), /32 unsigned bits/)
})

test('frames use known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 15371, 4294967295]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, oracle(n))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('15371')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const values = [0, 1, 11, 15371, 2147483648, 4294967295]
  const script = `${python}\nimport json,sys\nprint(json.dumps([hamming_weight(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(values)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  values.forEach((v, index) => assert.equal(results[index], oracle(v), `n=${v}`))
})
