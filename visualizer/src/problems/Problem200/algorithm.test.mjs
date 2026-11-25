import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: union-find over land cells, joining 4-neighbours; islands = number of roots.
function oracle(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const parent = Array.from({ length: rows * cols }, (_, i) => i)
  const find = i => (parent[i] === i ? i : (parent[i] = find(parent[i])))
  const union = (a, b) => { parent[find(a)] = find(b) }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== '1') continue
      if (r + 1 < rows && grid[r + 1][c] === '1') union(r * cols + c, (r + 1) * cols + c)
      if (c + 1 < cols && grid[r][c + 1] === '1') union(r * cols + c, r * cols + c + 1)
    }
  }
  const roots = new Set()
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c] === '1') roots.add(find(r * cols + c))
  return roots.size
}

function randomGrid(rows, cols, seed) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state }
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() % 3 === 0 ? '0' : '1')).join(''))
}

test('BFS island count matches the union-find oracle on presets and random grids', () => {
  const presets = [
    '110010\n100110\n001001\n111011\n010000', '000\n000', '111\n111', '101\n010\n101', '1',
  ]
  const grids = [...presets, ...Array.from({ length: 40 }, (_, i) => randomGrid(1 + (i % 6), 1 + ((i * 7) % 6), 100 + i)).map(rows => rows.join('\n'))]
  for (const text of grids) {
    const grid = parseInput(text)
    assert.equal(buildTrace(grid).result, oracle(grid), text)
  }
})

test('parseInput enforces the grid shape and cell alphabet', () => {
  assert.deepEqual(parseInput('10\n01'), ['10', '01'])
  assert.throws(() => parseInput(''), /one grid row/)
  assert.throws(() => parseInput('10\n1'), /Row 2 has 1 cells/)
  assert.throws(() => parseInput('12'), /only 0 \(water\) and 1/)
})

test('buildTrace states the visual limit for grids too large to draw', () => {
  const big = Array.from({ length: 21 }, () => '1'.repeat(20)).join('\n')
  assert.throws(() => buildTrace(parseInput(big)), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the count', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('110\n010\n001')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).count, run.result)
  for (const frame of run.frames) assert.equal(frame.labels.length, frame.rows * frame.cols)
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('11\n01')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const grids = ['110010\n100110\n001001\n111011\n010000', '000\n000', '111\n111', '101\n010\n101', '1']
    .concat(Array.from({ length: 15 }, (_, i) => randomGrid(1 + (i % 5), 2 + (i % 4), 500 + i).join('\n')))
  const inputs = grids.map(text => text.split('\n'))
  const script = `${python}\nimport json,sys\nprint(json.dumps([num_islands(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(rows => oracle(rows)))
})
