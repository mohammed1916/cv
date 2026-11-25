import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: rasterise every unit cell of the bounding box and count how many rectangles cover it.
// A perfect cover means every cell is covered exactly once.
function oracle(rectangles) {
  if (rectangles.length === 0) return false
  const minX = Math.min(...rectangles.map(r => r[0]))
  const minY = Math.min(...rectangles.map(r => r[1]))
  const maxX = Math.max(...rectangles.map(r => r[2]))
  const maxY = Math.max(...rectangles.map(r => r[3]))
  for (let x = minX; x < maxX; x++) {
    for (let y = minY; y < maxY; y++) {
      let count = 0
      for (const [x1, y1, x2, y2] of rectangles) {
        if (x >= x1 && x < x2 && y >= y1 && y < y2) count++
      }
      if (count !== 1) return false
    }
  }
  return true
}

function seeded(seed) {
  let state = seed
  return max => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % max }
}

// Cut the box into tiles with random guillotine splits: always a perfect cover.
function randomTiling(seed, width, height) {
  const next = seeded(seed)
  const tiles = []
  const split = (x1, y1, x2, y2, depth) => {
    const canX = x2 - x1 > 1
    const canY = y2 - y1 > 1
    if (depth === 0 || (!canX && !canY) || next(3) === 0) {
      tiles.push([x1, y1, x2, y2])
      return
    }
    if (canX && (!canY || next(2) === 0)) {
      const cut = x1 + 1 + next(x2 - x1 - 1)
      split(x1, y1, cut, y2, depth - 1); split(cut, y1, x2, y2, depth - 1)
    } else {
      const cut = y1 + 1 + next(y2 - y1 - 1)
      split(x1, y1, x2, cut, depth - 1); split(x1, cut, x2, y2, depth - 1)
    }
  }
  split(0, 0, width, height, 4)
  return tiles
}

test('presets: a perfect tiling, a gap, an overlap, and a single rectangle', () => {
  const tiling = [[0, 0, 2, 3], [2, 0, 5, 1], [2, 1, 4, 3], [4, 1, 5, 3], [0, 3, 5, 5]]
  assert.equal(buildTrace(parseInput(JSON.stringify(tiling))).result, true)
  assert.equal(buildTrace(parseInput(JSON.stringify([[0, 0, 2, 3], [3, 0, 5, 3]]))).result, false)
  assert.equal(buildTrace(parseInput(JSON.stringify([[0, 0, 3, 3], [2, 0, 5, 3]]))).result, false)
  assert.equal(buildTrace(parseInput(JSON.stringify([[2, 4, 7, 9]]))).result, true)
})

test('seeded perfect tilings are accepted and agree with the raster oracle', () => {
  for (let seed = 1; seed <= 120; seed++) {
    const tiles = randomTiling(seed, 2 + (seed % 7), 2 + (seed % 5))
    const shuffled = [...tiles].reverse()
    assert.equal(oracle(shuffled), true, `oracle seed=${seed}`)
    assert.equal(buildTrace(parseInput(JSON.stringify(shuffled))).result, true, `seed=${seed}`)
  }
})

test('seeded perturbed tilings (shrunk, duplicated, or shifted tiles) agree with the raster oracle', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const next = seeded(seed * 7 + 3)
    const tiles = randomTiling(seed, 3 + (seed % 6), 3 + (seed % 4)).map(t => [...t])
    const pick = next(tiles.length)
    const mode = next(3)
    if (mode === 0) tiles[pick][2] -= 1 // leaves a gap (or invalid if width 1; oracle still decides)
    else if (mode === 1) tiles.push([...tiles[pick]]) // duplicate overlaps
    else tiles[pick][0] += 1 // shifts a tile
    const valid = tiles.every(([x1, y1, x2, y2]) => x1 < x2 && y1 < y2)
    if (!valid) continue
    assert.equal(buildTrace(parseInput(JSON.stringify(tiles))).result, oracle(tiles), `seed=${seed} mode=${mode}`)
  }
})

test('rejects non-arrays, wrong shapes, degenerate rectangles, and out-of-range coordinates', () => {
  assert.throws(() => parseInput('{}'), /array/)
  assert.throws(() => parseInput('[]'), /between 1 and/)
  assert.throws(() => parseInput('[[0,0,1]]'), /four integers/)
  assert.throws(() => parseInput('[[1,0,1,2]]'), /x1 < x2/)
  assert.throws(() => parseInput('[[0,0,200000,1]]'), /outside/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rectangles of [[[0, 0, 2, 3], [2, 0, 5, 1]], [[0, 0, 3, 3], [2, 0, 5, 3]], [[1, 1, 2, 2]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(rectangles))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('Python solution agrees with the oracle (skipped when python3 is absent)', () => {
  const cases = []
  for (let seed = 1; seed <= 40; seed++) cases.push(randomTiling(seed, 2 + (seed % 6), 2 + (seed % 4)))
  cases.push([[0, 0, 3, 3], [2, 0, 5, 3]], [[0, 0, 2, 3], [3, 0, 5, 3]], [[1, 1, 2, 2]])
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_rectangle_cover(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c), `case ${index}`))
})
