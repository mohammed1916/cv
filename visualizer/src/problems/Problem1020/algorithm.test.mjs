import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

const solve = grid => buildTrace({ grid }).result

// Oracle: for each land cell, search every land cell reachable from it and check whether one sits on the edge.
function oracle(grid) {
  const m = grid.length
  const n = grid[0].length
  let count = 0
  for (let si = 0; si < m; si += 1) {
    for (let sj = 0; sj < n; sj += 1) {
      if (grid[si][sj] !== 1) continue
      const seen = new Set([`${si},${sj}`])
      const stack = [[si, sj]]
      let escapes = false
      while (stack.length) {
        const [i, j] = stack.pop()
        if (i === 0 || j === 0 || i === m - 1 || j === n - 1) escapes = true
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ni = i + di
          const nj = j + dj
          if (ni < 0 || nj < 0 || ni >= m || nj >= n || grid[ni][nj] !== 1 || seen.has(`${ni},${nj}`)) continue
          seen.add(`${ni},${nj}`)
          stack.push([ni, nj])
        }
      }
      if (!escapes) count += 1
    }
  }
  return count
}

test('1020 hand-checked grids', () => {
  assert.equal(solve([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 1)
  assert.equal(solve([[1, 0, 1], [0, 1, 0], [1, 0, 1]]), 1)
  assert.equal(solve([[0, 0], [0, 0]]), 0)
  assert.equal(solve([[1, 1], [1, 1]]), 0)
})

test('1020 parser rejects ragged rows and other values', () => {
  assert.throws(() => parseInput('{"grid":[[0,1],[1]]}'))
  assert.throws(() => parseInput('{"grid":[[0,2]]}'))
})

test('1020 spread matches a per-cell search on random grids', () => {
  let seed = 1020
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const m = 1 + rnd(6)
    const n = 1 + rnd(6)
    const grid = Array.from({ length: m }, () => Array.from({ length: n }, () => rnd(2)))
    assert.equal(solve(grid), oracle(grid), JSON.stringify(grid))
  }
})

test('1020 frames end with the count and every frame has a reason', () => {
  const run = buildTrace({ grid: [[0, 1], [1, 1]] })
  assert.equal(run.frames.at(-1).count, run.result)
  assert.ok(run.frames.every(f => typeof f.message === 'string' && f.message.length > 0))
})
