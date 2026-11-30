import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'

const solve = (grid, target) => buildTrace({ grid, target }).result

// Oracle: plain Dijkstra over the whole grid, entering a cell costs its digit, start costs nothing.
function oracle(grid, target) {
  const rows = grid.length, cols = grid[0].length
  const dist = new Map([['0,0', 0]])
  const done = new Set()
  for (;;) {
    let cur = null
    for (const [k, d] of dist) if (!done.has(k) && (cur === null || d < dist.get(cur))) cur = k
    if (cur === null) return -1
    if (cur === `${target[0]},${target[1]}`) return dist.get(cur)
    done.add(cur)
    const [r, c] = cur.split(',').map(Number)
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const nr = r + dr, nc = c + dc
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc] === 0) continue
      const k = `${nr},${nc}`
      const candidate = dist.get(cur) + grid[nr][nc]
      if (!done.has(k) && (!dist.has(k) || candidate < dist.get(k))) dist.set(k, candidate)
    }
  }
}

test('1810 hand-checked presets', () => {
  assert.equal(solve([[1, 9, 1], [1, 0, 1], [1, 1, 1]], [0, 2]), 6)
  assert.equal(solve([[1, 3, 1], [0, 2, 9], [4, 1, 1]], [2, 2]), 7)
  assert.equal(solve([[1, 0], [0, 5]], [1, 1]), -1)
  assert.equal(solve([[5]], [0, 0]), 0)
})

test('1810 matches the oracle on random grids', () => {
  let seed = 7
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n }
  for (let t = 0; t < 300; t++) {
    const rows = 1 + rnd(6), cols = 1 + rnd(6)
    const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (rnd(4) === 0 ? 0 : 1 + rnd(9))))
    grid[0][0] = 1 + rnd(9)
    const target = [rnd(rows), rnd(cols)]
    if (grid[target[0]][target[1]] === 0) grid[target[0]][target[1]] = 1
    assert.equal(solve(grid, target), oracle(grid, target), JSON.stringify({ grid, target }))
  }
})

test('1810 frames carry why text, compare objects and valid lines', () => {
  const run = buildTrace({ grid: [[1, 3, 1], [0, 2, 9], [4, 1, 1]], target: [2, 2] })
  assert.equal(run.result, 7)
  const phaseIds = new Set(phases.map(p => p.id))
  assert.ok(run.frames.length > 0)
  for (const frame of run.frames) {
    assert.ok(phaseIds.has(frame.phase))
    assert.ok(frame.why, `missing why at ${frame.phase}`)
    assert.ok(frame.activeLine >= 1 && frame.activeLine <= code.length)
    assert.ok(frame.pythonLine >= 1 && frame.pythonLine <= python.split('\n').length)
    assert.equal(frame.pythonLine, pythonLineMap[frame.activeLine])
  }
  assert.ok(run.frames.some(f => f.phase === 'reach'))
  assert.ok(run.frames.some(f => f.compare && f.compare.op === '>='), 'a not-cheaper relax frame exists')
})

test('1810 parser rejects bad input', () => {
  assert.throws(() => parseInput('{"grid":[[0,1]],"target":[0,1]}'))
  assert.throws(() => parseInput('{"grid":[[1,1]],"target":[0,5]}'))
  assert.throws(() => parseInput('not json'))
  assert.deepEqual(parseInput('{"grid":[[1,2],[3,4]],"target":[1,1]}').target, [1, 1])
})
