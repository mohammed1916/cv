import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every base from 2 to n - 1 and keep the first base whose
// digits of n are all 1. Brute force, so it shares no logic with the binary search.
function oracle(n) {
  for (let k = 2; k <= n - 1; k++) {
    let rest = n
    let allOnes = true
    while (rest > 0) {
      if (rest % k !== 1) {
        allOnes = false
        break
      }
      rest = Math.floor(rest / k)
    }
    if (allOnes) return k
  }
  return n - 1
}

test('matches brute-force search for every n from 3 to 1500', () => {
  for (let n = 3; n <= 1500; n++) {
    const run = buildTrace(parseInput(String(n)))
    assert.equal(Number(run.result), oracle(n), `n=${n}`)
  }
})

test('constructed all-ones values return a base that writes them with only ones', () => {
  for (let k = 2; k <= 40; k++) {
    for (let m = 3; m <= 8; m++) {
      let n = 0n
      for (let i = 0; i < m; i++) n += BigInt(k) ** BigInt(i)
      if (n > 10n ** 18n) continue
      const base = BigInt(buildTrace(n.toString()).result)
      assert.ok(base <= BigInt(k), `k=${k} m=${m} gave ${base}`)
      let rest = n
      while (rest > 0n) {
        assert.equal(rest % base, 1n, `digit check k=${k} m=${m}`)
        rest /= base
      }
    }
  }
})

test('parses decimal input and rejects malformed or out-of-range values', () => {
  assert.equal(parseInput(' 4681 '), '4681')
  assert.throws(() => parseInput('1.5'), /decimal whole number/)
  assert.throws(() => parseInput('2'), /at least 3/)
  assert.throws(() => parseInput('1000000000000000001'), /at most 10\^18/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of ['3', '73', '4681', '8191', '1000000000000000000']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('4681').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [3, 4, 7, 13, 73, 121, 1000, 4681, 8191]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): smallest_good_base(str(n)) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.equal(Number(results[String(n)]), oracle(n), `n=${n}`)
})
