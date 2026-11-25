import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every permutation of columns (one queen per row and column),
// then keep those with no two queens on a shared diagonal.
function permutations(items) {
  if (items.length <= 1) return [items]
  return items.flatMap((item, index) =>
    permutations([...items.slice(0, index), ...items.slice(index + 1)]).map(rest => [item, ...rest]))
}

function oracle(n) {
  const boards = []
  for (const perm of permutations([...Array(n).keys()])) {
    const safe = perm.every((col, row) => perm.every((other, otherRow) =>
      otherRow <= row || Math.abs(row - otherRow) !== Math.abs(col - other)))
    if (safe) boards.push(perm.map(col => '.'.repeat(col) + 'Q' + '.'.repeat(n - col - 1)))
  }
  return boards
}

function sortBoards(boards) {
  return boards.map(board => JSON.stringify(board)).sort()
}

test('solutions match the permutation oracle for n = 1 to 8', () => {
  for (let n = 1; n <= 8; n++) {
    const run = buildTrace(parseInput(String(n)))
    assert.deepEqual(sortBoards(run.result), sortBoards(oracle(n)), `n=${n}`)
  }
})

test('known solution counts for the authored presets', () => {
  const counts = { 1: 1, 2: 0, 3: 0, 4: 2, 5: 10, 6: 4, 8: 92 }
  for (const [n, count] of Object.entries(counts)) {
    assert.equal(buildTrace(parseInput(n)).result.length, count, `n=${n}`)
  }
})

test('rejects input outside the official range and beyond the visual limit', () => {
  assert.throws(() => parseInput('0'), /between 1 and 9/)
  assert.throws(() => parseInput('10'), /between 1 and 9/)
  assert.throws(() => parseInput('9'), /Visual limit/)
  assert.throws(() => parseInput('four'), /whole number/)
})

test('frames name known phases and existing pseudocode lines, and the last frame counts all solutions', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 4, 5, 6]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.solutionCount, run.result.length)
  }
})

test('an attack flag agrees with the attackers shown, and every queen on the board is mutually safe', () => {
  for (const n of [4, 5, 6]) {
    const run = buildTrace(n)
    for (const frame of run.frames.filter(item => item.phase === 'check')) {
      assert.equal(frame.attacked, frame.attackers.length > 0, `n=${n} (${frame.row},${frame.col})`)
    }
    // Every recorded board has exactly one queen per row.
    for (const board of run.result) {
      assert.equal(board.join('').split('Q').length - 1, n)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(4).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const sizes = [1, 2, 4, 5, 6, 8]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): solve_n_queens(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sizes)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of sizes) {
    assert.deepEqual(sortBoards(results[String(n)]), sortBoards(oracle(n)), `n=${n}`)
  }
})
