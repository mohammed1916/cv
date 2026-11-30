import test from 'node:test'
import assert from 'node:assert/strict'
import { makeMaster, findShortestPath, parseInput, buildTrace } from './algorithm.js'

const solve = grid => findShortestPath(makeMaster(grid))
const trace = grid => buildTrace({ grid })

test('1778 a detour around blocked cells', () => {
  assert.equal(solve([[-1, 1, 0], [1, 0, 1], [1, 1, 2]]), 4)
})

test('1778 a target two cells down a straight corridor', () => {
  assert.equal(solve([[-1, 1, 2]]), 2)
})

test('1778 a target sealed off behind a wall column', () => {
  assert.equal(solve([[2, 0, -1], [0, 1, 1]]), -1)
})

test('1778 the master only answers local questions', () => {
  const master = makeMaster([[-1, 1], [1, 2]])
  assert.equal(master.canMove('U'), false)
  assert.equal(master.canMove('R'), true)
  master.move('R')
  assert.equal(master.isTarget(), false)
  master.move('D')
  assert.equal(master.isTarget(), true)
})

test('1778 trace result matches the solver on a winding route', () => {
  const grid = [[-1, 1, 1, 0], [0, 0, 1, 0], [1, 1, 1, 2], [0, 0, 0, 1]]
  assert.equal(trace(grid).result, 5)
  assert.equal(trace(grid).result, solve(grid))
})

test('1778 trace result matches the solver on sealed and straight grids', () => {
  assert.equal(trace([[2, 0, -1], [0, 1, 1]]).result, -1)
  assert.equal(trace([[-1, 1, 2]]).result, 2)
})

test('1778 trace result matches the solver on random grids', () => {
  let seed = 7
  const rand = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n }
  for (let t = 0; t < 200; t++) {
    const rows = 1 + rand(5), cols = 1 + rand(5)
    if (rows * cols < 2) continue
    const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (rand(4) === 0 ? 0 : 1)))
    const cells = []
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) cells.push([i, j])
    const [a, b] = [cells[0], cells[cells.length - 1]]
    grid[a[0]][a[1]] = -1
    grid[b[0]][b[1]] = 2
    assert.equal(trace(grid).result, solve(grid), JSON.stringify(grid))
  }
})

test('1778 every frame explains itself and every comparison is well formed', () => {
  const { frames } = trace([[-1, 1, 0], [1, 0, 1], [1, 1, 2]])
  const ops = new Set(['<', '<=', '>', '>=', '=', '≠'])
  assert.ok(frames.length > 0)
  for (const frame of frames) {
    assert.equal(typeof frame.why, 'string')
    assert.ok(frame.why.split(' ').length < 25, frame.why)
    assert.ok(frame.activeLine >= 1)
    assert.ok(frame.pythonLine >= 1)
    if (frame.compare) {
      assert.ok(frame.compare.left && frame.compare.right)
      assert.ok(ops.has(frame.compare.op))
      assert.equal(typeof frame.compare.verdict, 'string')
    }
  }
  assert.ok(frames.some(frame => frame.compare))
})

test('1778 the last frame carries the result', () => {
  const { frames, result } = trace([[-1, 1, 2]])
  assert.equal(frames.at(-1).phase, 'done')
  assert.equal(frames.at(-1).result, result)
})

test('1778 parseInput rejects malformed grids', () => {
  assert.throws(() => parseInput('not json'))
  assert.throws(() => parseInput('{"grid":[[-1,1],[2]]}'))
  assert.throws(() => parseInput('{"grid":[[-1,1,3]]}'))
  assert.throws(() => parseInput('{"grid":[[1,1,2]]}'))
  assert.throws(() => parseInput('{"grid":[[-1,2,2]]}'))
  assert.deepEqual(parseInput('{"grid":[[-1,1,2]]}'), { grid: [[-1, 1, 2]] })
})
