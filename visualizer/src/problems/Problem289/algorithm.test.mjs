import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: collect the live cells as a set of coordinates and apply the rules to each cell.
function oracle(board) {
  const rows = board.length
  const cols = board[0].length
  const live = new Set()
  board.forEach((row, r) => row.forEach((value, c) => { if (value === 1) live.add(`${r},${c}`) }))
  return board.map((row, r) => row.map((_, c) => {
    let count = 0
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if ((dr || dc) && live.has(`${r + dr},${c + dc}`)) count += 1
      }
    }
    const isLive = live.has(`${r},${c}`)
    return (isLive && (count === 2 || count === 3)) || (!isLive && count === 3) ? 1 : 0
  }))
}

const solve = board => buildTrace(parseInput(JSON.stringify(board))).result

const PRESETS = [
  [[0, 1, 0, 0, 0], [0, 0, 1, 1, 0], [1, 1, 1, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]],
  [[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]],
  [[0, 1, 0], [0, 1, 0], [0, 1, 0]],
  [[1]],
]

test('preset boards match the oracle', () => {
  for (const board of PRESETS) assert.deepEqual(solve(board), oracle(board))
})

test('blinker oscillates and a block is stable', () => {
  assert.deepEqual(solve([[0, 1, 0], [0, 1, 0], [0, 1, 0]]), [[0, 0, 0], [1, 1, 1], [0, 0, 0]])
  assert.deepEqual(solve([[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]), [[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]])
})

test('random boards match the oracle, including edge and corner cells', () => {
  let state = 11
  const rnd = n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 16) % n }
  for (let t = 0; t < 200; t++) {
    const rows = 1 + rnd(7)
    const cols = 1 + rnd(7)
    const board = Array.from({ length: rows }, () => Array.from({ length: cols }, () => rnd(2)))
    assert.deepEqual(solve(board), oracle(board), JSON.stringify(board))
  }
})

test('the input board is not changed by the trace', () => {
  const board = [[0, 1, 0], [0, 1, 0], [0, 1, 0]]
  buildTrace(parseInput(JSON.stringify(board)))
  assert.deepEqual(board, [[0, 1, 0], [0, 1, 0], [0, 1, 0]])
})

test('rejects boards outside the official shape', () => {
  assert.throws(() => parseInput('nope'), /JSON/)
  assert.throws(() => parseInput('[]'), /between 1 and 25 rows/)
  assert.throws(() => parseInput('[[0,1],[1]]'), /same length/)
  assert.throws(() => parseInput('[[0,2]]'), /0 \(dead\) or 1 \(live\)/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 26 }, () => [0]))), /25 rows/)
})

test('frames name known phases and existing pseudocode lines, and finish with the next generation', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(PRESETS[0]))))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).next, run.result)
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle', t => {
  try {
    execFileSync('python3', ['--version'], { stdio: 'ignore' })
  } catch {
    t.skip('python3 is not installed')
    return
  }
  const cases = [...PRESETS, [[1, 1], [1, 1]], [[1, 0, 1, 0, 1, 0]]]
  const script = `${python}\nimport json, sys\nfor board in json.loads(sys.argv[1]):\n    game_of_life(board)\n    print(json.dumps(board))`
  const lines = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }).trim().split('\n')
  cases.forEach((board, index) => assert.deepEqual(JSON.parse(lines[index]), oracle(board), `case ${index}`))
})
