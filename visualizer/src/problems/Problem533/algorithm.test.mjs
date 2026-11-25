import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each black cell, count with fresh filters and compare whole rows as joined strings.
function oracle(picture, N) {
  let total = 0
  picture.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell !== 'B') return
      const rowBlacks = picture[r].filter(x => x === 'B').length
      const colBlacks = picture.map(other => other[c]).filter(x => x === 'B').length
      if (rowBlacks !== N || colBlacks !== N) return
      const sameAsRow = picture.every(other => other[c] !== 'B' || other.join('') === row.join(''))
      if (sameAsRow) total++
    })
  })
  return total
}

const CASES = [
  { picture: [['B', 'W', 'B', 'W', 'W'], ['B', 'W', 'B', 'W', 'W'], ['W', 'B', 'W', 'B', 'W'], ['W', 'W', 'W', 'W', 'B']], N: 2 },
  { picture: [['W', 'W'], ['W', 'W']], N: 1 },
  { picture: [['B', 'B'], ['B', 'B']], N: 2 },
  { picture: [['B']], N: 1 },
  { picture: [['B', 'W', 'B'], ['B', 'W', 'W'], ['W', 'B', 'W']], N: 2 },
  { picture: [['B', 'W', 'B'], ['W', 'B', 'W'], ['B', 'W', 'W']], N: 2 },
  { picture: [['B', 'B', 'W'], ['B', 'W', 'W'], ['W', 'W', 'B']], N: 2 },
]

test('representative pictures match the identical-rows oracle', () => {
  for (const input of CASES) {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(run.result, oracle(input.picture, input.N), JSON.stringify(input))
  }
})

test('the identical-rows rule changes the answer compared with counts alone', () => {
  // (0,0) has row count 2 and column count 2, but the other black row in column 0 differs from row 0, so it is not lonely.
  const input = { picture: [['B', 'B', 'W'], ['B', 'W', 'B'], ['W', 'W', 'W']], N: 2 }
  assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, 0)
  assert.equal(oracle(input.picture, 2), 0)
})

test('frames name known phases and existing pseudocode lines; the final frame reports the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).lonely, run.result)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(CASES[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects bad structure and a non-positive N', () => {
  assert.throws(() => parseInput('{"picture":[],"N":1}'), /non-empty/)
  assert.throws(() => parseInput('{"picture":[["B"]],"N":0}'), /positive integer/)
  assert.throws(() => parseInput('{"picture":[["B","W"],["W"]],"N":1}'), /same length/)
  assert.throws(() => parseInput('{"picture":[["X"]],"N":1}'), /"B"/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json, sys\nprint(json.dumps([find_lonely_pixel_ii(c["picture"], c["N"]) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const answers = JSON.parse(out)
  CASES.forEach((input, index) => assert.equal(answers[index], oracle(input.picture, input.N), JSON.stringify(input)))
})
