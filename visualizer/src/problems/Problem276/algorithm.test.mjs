import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every colouring and keep those with no three equal colours in a row.
// Zero posts returns 0 to match the visual convention (not an official example).
function oracle(n, k) {
  if (n === 0) return 0
  let count = 0
  const colours = new Array(n).fill(0)
  const walk = index => {
    if (index === n) {
      for (let i = 2; i < n; i++) {
        if (colours[i] === colours[i - 1] && colours[i - 1] === colours[i - 2]) return
      }
      count++
      return
    }
    for (let c = 0; c < k; c++) {
      colours[index] = c
      walk(index + 1)
    }
  }
  walk(0)
  return count
}

test('recurrence matches brute-force enumeration for n <= 6 and k in 1..4', () => {
  for (let n = 0; n <= 6; n++) {
    for (let k = 1; k <= 4; k++) {
      assert.equal(buildTrace({ n, k }).result, oracle(n, k), `n=${n} k=${k}`)
    }
  }
})

test('parses n,k and rejects bad input', () => {
  assert.deepEqual(parseInput('8,3'), { n: 8, k: 3 })
  assert.deepEqual(parseInput('[8, 3]'), { n: 8, k: 3 })
  assert.throws(() => parseInput('8'), /two numbers/)
  assert.throws(() => parseInput('-1,3'), /whole number/)
  assert.throws(() => parseInput('51,3'), /at most 50/)
  assert.throws(() => parseInput('5,0'), /at least one colour/)
})

test('frames name known phases and lines, and the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['0,3', '1,5', '8,3', '4,1']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('8,3')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = []
  for (let n = 0; n <= 6; n++) for (let k = 1; k <= 4; k++) cases.push([n, k])
  const script = `${python}\nimport json,sys\nprint(json.dumps([num_ways(n, k) for n, k in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([n, k], index) => assert.equal(results[index], oracle(n, k), `n=${n} k=${k}`))
})
