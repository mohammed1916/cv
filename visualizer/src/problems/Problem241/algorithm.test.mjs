import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: bottom-up interval table (no recursion, no shared code with the solver).
function oracle(expression) {
  const tokens = expression.match(/\d+|[+*-]/g)
  const nums = tokens.filter((_, index) => index % 2 === 0).map(Number)
  const ops = tokens.filter((_, index) => index % 2 === 1)
  const n = nums.length
  const table = Array.from({ length: n }, () => Array(n).fill(null))
  for (let i = 0; i < n; i++) table[i][i] = [nums[i]]
  for (let length = 2; length <= n; length++) {
    for (let i = 0; i + length - 1 < n; i++) {
      const j = i + length - 1
      const values = []
      for (let k = i; k < j; k++) {
        for (const a of table[i][k]) {
          for (const b of table[k + 1][j]) {
            const op = ops[k]
            values.push(op === '+' ? a + b : op === '-' ? a - b : a * b)
          }
        }
      }
      table[i][j] = values
    }
  }
  return table[0][n - 1]
}

const sorted = values => [...values].sort((a, b) => a - b)
const presets = ['3*5-2*4+7', '8-3', '17', '4+4*4', '2-1-1', '2*3-4*5', '0*0+99', '1+2*3-4+5*6']

test('value multiset matches the interval-table oracle, duplicates included', () => {
  for (const expression of presets) {
    const run = buildTrace(parseInput(expression))
    assert.deepEqual(sorted(run.result), sorted(oracle(expression)), expression)
  }
  assert.deepEqual(sorted(buildTrace(parseInput('2-1-1')).result), [0, 2])
})

test('frames use known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const expression of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(expression)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.results, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('3*5-2*4+7')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects malformed expressions and the visual limit', () => {
  assert.throws(() => parseInput('-3+4'), /leading sign/)
  assert.throws(() => parseInput('3+'), /digits separated/)
  assert.throws(() => parseInput('100-1'), /0 to 99/)
  assert.throws(() => parseInput('1+1+1+1+1+1+1'), /Visual limit/)
  assert.throws(() => parseInput(''), /between 1 and 20/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps({e: diff_ways_to_compute(e) for e in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(presets)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const expression of presets) assert.deepEqual(sorted(results[expression]), sorted(oracle(expression)), expression)
})
