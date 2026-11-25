import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/rotting-oranges.js'

// Independent oracle: simulate minute by minute over the whole grid, with no queue.
// Each minute, every fresh orange next to a rotten one rots; stop when nothing changes.
function oracle(grid) {
  const g = grid.map(row => row.slice())
  const rows = g.length
  const cols = g[0].length
  let minutes = 0
  for (;;) {
    const toRot = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (g[r][c] !== 1) continue
        const touching = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dr, dc]) => {
          const nr = r + dr
          const nc = c + dc
          return nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] === 2
        })
        if (touching) toRot.push([r, c])
      }
    }
    if (toRot.length === 0) break
    for (const [r, c] of toRot) g[r][c] = 2
    minutes++
  }
  const stillFresh = g.some(row => row.includes(1))
  return stillFresh ? -1 : minutes
}

function lcg(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

function randomGrid(seed) {
  const rand = lcg(seed)
  const rows = 1 + Math.floor(rand() * 5)
  const cols = 1 + Math.floor(rand() * 5)
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => {
    const roll = rand()
    return roll < 0.5 ? 1 : roll < 0.8 ? 0 : 2
  }))
}

test('random grids and the authored presets match the minute-by-minute oracle', () => {
  for (let seed = 1; seed <= 120; seed++) {
    const grid = parseInput(JSON.stringify(randomGrid(seed)))
    assert.equal(buildTrace(grid).result, oracle(grid), `seed=${seed}`)
  }
  for (const preset of presets) {
    const grid = parseInput(JSON.stringify(preset.grid))
    assert.equal(buildTrace(grid).result, oracle(grid), preset.label)
  }
})

test('boundary cases: no fresh orange returns 0, and an isolated fresh orange returns -1', () => {
  assert.equal(buildTrace([[2, 0, 2], [0, 2, 0]]).result, 0)
  assert.equal(buildTrace([[1, 1], [1, 1]]).result, -1)
  assert.equal(buildTrace([[2, 1, 0]]).result, 1)
})

test('rejects grids outside the official constraints', () => {
  assert.throws(() => parseInput('[[0,1],[2]]'), /same length/)
  assert.throws(() => parseInput('[[0,3]]'), /0 \(empty\), 1 \(fresh\) or 2/)
  assert.throws(() => parseInput('[]'), /1 to 10 rows/)
  assert.throws(() => parseInput('not json'), /JSON grid/)
})

test('frames use known phases and pseudocode lines, and grid values only rot, never revert', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(presets[0].grid))
  assert.equal(run.frames.at(-1).phase, 'done')
  run.frames.forEach((frame, index) => {
    if (index === 0) return
    const before = run.frames[index - 1].grid
    before.forEach((row, r) => row.forEach((cell, c) => {
      if (cell === 2) assert.equal(frame.grid[r][c], 2, `frame ${index} reverted (${r}, ${c})`)
    }))
    assert.notEqual(frame.grid, before, `grid shared at frame ${index}`)
  })
})

test('every pseudocode line highlighted by a frame has a Python line', () => {
  const used = new Set(buildTrace(presets[0].grid).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random grids', () => {
  const cases = [...presets.map(p => p.grid), ...Array.from({ length: 40 }, (_, i) => randomGrid(i + 1))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([oranges_rotting(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((grid, index) => assert.equal(results[index], oracle(grid), `case ${index}`))
})
