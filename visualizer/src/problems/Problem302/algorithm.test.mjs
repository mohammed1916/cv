import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: scan every pixel, take the bounding box of the black ones, and return its area.
function oracle(image) {
  let top = Infinity
  let bottom = -Infinity
  let left = Infinity
  let right = -Infinity
  image.forEach((row, r) => [...row].forEach((value, c) => {
    if (value !== '1') return
    top = Math.min(top, r)
    bottom = Math.max(bottom, r)
    left = Math.min(left, c)
    right = Math.max(right, c)
  }))
  return (bottom - top + 1) * (right - left + 1)
}

// Deterministic connected blob: grow from a seed cell by adding random neighbours.
function blob(seed, rows, cols, size) {
  let state = seed >>> 0
  const next = () => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0
    return state >>> 8
  }
  const grid = Array.from({ length: rows }, () => Array(cols).fill('0'))
  const cells = [[next() % rows, next() % cols]]
  grid[cells[0][0]][cells[0][1]] = '1'
  const target = Math.min(size, rows * cols)
  for (let attempt = 0; cells.length < target && attempt < 100000; attempt += 1) {
    const [r, c] = cells[next() % cells.length]
    const options = [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]
      .filter(([nr, nc]) => nr >= 0 && nc >= 0 && nr < rows && nc < cols && grid[nr][nc] === '0')
    if (options.length === 0) continue
    const [nr, nc] = options[next() % options.length]
    grid[nr][nc] = '1'
    cells.push([nr, nc])
  }
  const image = grid.map(row => row.join(''))
  const black = cells[0]
  return { image, x: black[0], y: black[1] }
}

const PRESETS = [
  { image: ['000000', '001100', '011110', '000100', '000000'], x: 2, y: 2 },
  { image: ['000', '010', '000'], x: 1, y: 1 },
  { image: ['1111', '1111', '1111'], x: 1, y: 2 },
  { image: ['0', '1', '1', '1', '0'], x: 2, y: 0 },
]

test('matches the bounding-box oracle on presets and seeded connected images', () => {
  const cases = [...PRESETS]
  for (let seed = 1; seed <= 80; seed += 1) cases.push(blob(seed, 2 + (seed % 7), 2 + ((seed * 3) % 8), 1 + (seed % 15)))
  for (const input of cases) {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(run.result, oracle(input.image), JSON.stringify(input))
  }
})

test('rejects malformed images, out-of-range coordinates, white seeds and disconnected black pixels', () => {
  assert.throws(() => parseInput('{"image":[],"x":0,"y":0}'), /binary image rows/)
  assert.throws(() => parseInput('{"image":["01","1"],"x":0,"y":1}'), /binary image rows/)
  assert.throws(() => parseInput('{"image":["01"],"x":0,"y":5}'), /inside the image/)
  assert.throws(() => parseInput('{"image":["00"],"x":0,"y":0}'), /must be black/)
  assert.throws(() => parseInput('{"image":["101"],"x":0,"y":0}'), /connected/)
})

test('frames name known phases, existing pseudocode lines, and a final area', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.ok(Object.values(last.bounds).every(value => value !== null))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...PRESETS, blob(5, 6, 7, 12), blob(9, 8, 5, 14)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_area(c['image'], c['x'], c['y']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(input => oracle(input.image)))
})
