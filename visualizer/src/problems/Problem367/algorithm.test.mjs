import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: n >= 1 is a perfect square exactly when every prime exponent in its factorisation is even.
function oracle(n) {
  let rest = n
  for (let p = 2; p * p <= rest; p++) {
    let count = 0
    while (rest % p === 0) {
      rest /= p
      count++
    }
    if (count % 2 === 1) return false
  }
  return rest === 1
}

function sampleValues() {
  let seed = 4242
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const values = []
  for (let n = 1; n <= 1200; n++) values.push(n)
  for (let k = 0; k < 150; k++) values.push(1 + Math.floor(next() * 2147483646))
  for (let r = 1; r <= 46340; r += 997) values.push(r * r, r * r - 1, r * r + 1)
  values.push(2147395600, 2147395599, 2147483647)
  return values.filter(v => v >= 1 && v <= 2147483647)
}

test('every sampled num agrees with the prime-exponent oracle', () => {
  for (const n of sampleValues()) {
    const run = buildTrace(parseInput(String(n)))
    assert.equal(run.result, oracle(n), `num=${n}`)
  }
})

test('boundary values at the official maximum are handled', () => {
  assert.equal(buildTrace(parseInput('2147395600')).result, true)
  assert.equal(buildTrace(parseInput('2147395599')).result, false)
  assert.equal(buildTrace(parseInput('2147483647')).result, false)
  assert.equal(buildTrace(parseInput('1')).result, true)
})

test('rejects input outside the official range and non-numeric text', () => {
  assert.throws(() => parseInput('0'), /between 1 and 2\^31 - 1/)
  assert.throws(() => parseInput('2147483648'), /between 1 and 2\^31 - 1/)
  assert.throws(() => parseInput('-4'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
})

test('frames name known phases and existing pseudocode lines, and the last frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 16, 14, 808201, 2147483647]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).result, oracle(n), `num=${n}`)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(14).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [1, 2, 4, 9, 14, 16, 1369, 1368, 1370, 2147395600, 2147395599, 2147483647]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): isPerfectSquare(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.equal(results[String(n)], oracle(n), `num=${n}`)
})
