import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a black cell is lonely when it is the only 'B' in its row (row filter) and in its column (column array).
function oracle(picture) {
  let total = 0
  picture.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell !== 'B') return
      const column = picture.map(other => other[c])
      const rowBlacks = row.filter(x => x === 'B').length
      const colBlacks = column.filter(x => x === 'B').length
      if (rowBlacks === 1 && colBlacks === 1) total++
    })
  })
  return total
}

const CASES = [
  [['B']],
  [['W', 'W'], ['W', 'W']],
  [['B', 'B'], ['B', 'B']],
  [['B', 'W', 'W', 'W', 'W'], ['W', 'W', 'B', 'W', 'W'], ['W', 'B', 'W', 'B', 'W'], ['W', 'W', 'W', 'W', 'B']],
  [['W', 'B', 'W'], ['B', 'W', 'B'], ['W', 'W', 'W']],
  [['B', 'W', 'B', 'W'], ['W', 'W', 'W', 'W'], ['B', 'W', 'W', 'W']],
]

test('every representative picture matches the row-and-column oracle', () => {
  for (const picture of CASES) {
    const run = buildTrace(parseInput(JSON.stringify(picture)))
    assert.equal(run.result, oracle(picture), JSON.stringify(picture))
  }
})

test('frames name known phases and existing pseudocode lines; the final frame reports the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const picture of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(picture))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).lonely, run.result)
  }
})

test('lonely count in frames never decreases and each frame owns its copies', () => {
  const run = buildTrace(CASES[3])
  run.frames.forEach((frame, index) => {
    if (index > 0) assert.ok(frame.lonely >= run.frames[index - 1].lonely)
  })
  assert.notEqual(run.frames[0].rowCount, run.frames.at(-1).rowCount)
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(CASES[3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects ragged rows, bad cells and empty pictures', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[["B","W"],["W"]]'), /same length/)
  assert.throws(() => parseInput('[["B","X"]]'), /"B"/)
  assert.throws(() => parseInput('[[]]'), /non-empty array/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json, sys\nprint(json.dumps([find_lonely_pixel(p) for p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const answers = JSON.parse(out)
  CASES.forEach((picture, index) => assert.equal(answers[index], oracle(picture), JSON.stringify(picture)))
})
