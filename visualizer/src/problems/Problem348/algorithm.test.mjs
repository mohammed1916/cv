import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep a board and, after each move, scan only the row, column and
// diagonals through the played cell for a full line of that player's marks.
function oracle(n, moves) {
  const board = Array.from({ length: n }, () => Array(n).fill(0))
  return moves.map(([row, col, player]) => {
    board[row][col] = player
    const lines = [
      Array.from({ length: n }, (_, c) => board[row][c]),
      Array.from({ length: n }, (_, r) => board[r][col]),
    ]
    if (row === col) lines.push(Array.from({ length: n }, (_, i) => board[i][i]))
    if (row + col === n - 1) lines.push(Array.from({ length: n }, (_, i) => board[i][n - 1 - i]))
    return lines.some(line => line.every(v => v === player)) ? player : 0
  })
}

test('presets match the full-line oracle', () => {
  const cases = [
    { n: 4, moves: [[0, 0, 1], [1, 0, 2], [1, 1, 1], [0, 3, 2], [2, 2, 1], [2, 0, 2], [3, 3, 1]] },
    { n: 3, moves: [[0, 0, 1], [0, 2, 2], [1, 0, 1], [1, 2, 2], [2, 1, 1], [2, 2, 2]] },
    { n: 3, moves: [[0, 0, 1], [1, 1, 2], [2, 2, 1]] },
    { n: 2, moves: [[0, 1, 2], [1, 1, 1], [1, 0, 2], [0, 0, 1]] },
  ]
  for (const c of cases) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(c))).result, oracle(c.n, c.moves), JSON.stringify(c))
  }
})

test('every full game on a 3 x 3 board matches the oracle, including wins that stop the game early', () => {
  const cells = []
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push([r, c])
  // Play the first k cells in several fixed orders, alternating players starting with 1.
  const orders = [
    cells,
    [...cells].reverse(),
    [0, 4, 1, 2, 5, 3, 6, 8, 7].map(i => cells[i]),
    [2, 4, 6, 0, 8, 1, 3, 5, 7].map(i => cells[i]),
  ]
  for (const order of orders) {
    for (let k = 1; k <= order.length; k++) {
      const moves = order.slice(0, k).map(([r, c], i) => [r, c, i % 2 === 0 ? 1 : 2])
      assert.deepEqual(buildTrace({ n: 3, moves }).result, oracle(3, moves), `k=${k} order=${order.slice(0, 3)}`)
    }
  }
})

test('rejects bad shape, occupied cells, out-of-board cells and over-visual-limit boards', () => {
  assert.throws(() => parseInput('{"n":1,"moves":[]}'), /at least 2/)
  assert.throws(() => parseInput('{"n":3,"moves":[[0,0]]}'), /\[row, col, player\]/)
  assert.throws(() => parseInput('{"n":3,"moves":[[3,0,1]]}'), /outside/)
  assert.throws(() => parseInput('{"n":3,"moves":[[0,0,3]]}'), /1 or 2/)
  assert.throws(() => parseInput('{"n":3,"moves":[[0,0,1],[0,0,2]]}'), /already taken/)
  assert.throws(() => parseInput(JSON.stringify({ n: 9, moves: [] })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; each move records one result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const parsed = parseInput('{"n":3,"moves":[[0,0,1],[0,2,2],[1,0,1],[1,2,2],[2,1,1],[2,2,2]]}')
  const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
  assert.deepEqual(run.frames.at(-1).results, run.result)
  assert.equal(run.result.length, 6)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"n":3,"moves":[[0,0,1],[1,1,2],[0,1,1]]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [
    { n: 4, moves: [[0, 0, 1], [1, 0, 2], [1, 1, 1], [0, 3, 2], [2, 2, 1], [2, 0, 2], [3, 3, 1]] },
    { n: 3, moves: [[0, 0, 1], [0, 2, 2], [1, 0, 1], [1, 2, 2], [2, 1, 1], [2, 2, 2]] },
    { n: 2, moves: [[0, 1, 2], [1, 1, 1], [1, 0, 2], [0, 0, 1]] },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([solve(c['n'], c['moves']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], oracle(c.n, c.moves), `python case ${i}`))
})
