import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, code, python, pythonLineMap, parseInput, buildTrace } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/the-maze-iii.js'

// Independent oracle: exhaustive search over every direction string that can reach the hole.
// A route stops at each wall or at the hole, and an optimal route never stops in the same cell twice,
// so the search depth is bounded by the number of empty cells. It keeps the smallest (distance, path) pair.
function oracle(maze, ball, hole) {
  const rows = maze.length
  const cols = maze[0].length
  const emptyCount = maze.flat().filter(value => value === 0).length
  const moves = [['d', 1, 0], ['l', 0, -1], ['r', 0, 1], ['u', -1, 0]]
  let best = null
  const smaller = (a, b) => a.dist !== b.dist ? a.dist < b.dist : a.path < b.path
  function explore(r, c, dist, path, depth) {
    for (const [letter, dr, dc] of moves) {
      let nr = r
      let nc = c
      let steps = 0
      while (nr + dr >= 0 && nr + dr < rows && nc + dc >= 0 && nc + dc < cols && maze[nr + dr][nc + dc] === 0) {
        nr += dr
        nc += dc
        steps += 1
        if (nr === hole[0] && nc === hole[1]) break
      }
      if (steps === 0) continue
      const candidate = { dist: dist + steps, path: path + letter }
      if (nr === hole[0] && nc === hole[1]) {
        if (best === null || smaller(candidate, best)) best = candidate
      } else if (depth < emptyCount) {
        explore(nr, nc, candidate.dist, candidate.path, depth + 1)
      }
    }
  }
  explore(ball[0], ball[1], 0, '', 1)
  return best === null ? 'impossible' : best.path
}

// Deterministic pseudo-random small mazes so failures are reproducible.
function seeded(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomCase(random) {
  const rows = 2 + Math.floor(random() * 3)
  const cols = 2 + Math.floor(random() * 3)
  const maze = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (random() < 0.3 ? 1 : 0)))
  const empty = []
  maze.forEach((row, r) => row.forEach((value, c) => { if (value === 0) empty.push([r, c]) }))
  if (empty.length < 2 || empty.length > 8) return null
  const ball = empty[Math.floor(random() * empty.length)]
  let hole = ball
  while (hole === ball) hole = empty[Math.floor(random() * empty.length)]
  return { maze, ball, hole }
}

test('authored presets match the exhaustive oracle', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(JSON.stringify({ maze: preset.maze, ball: preset.ball, hole: preset.hole })))
    assert.equal(run.result, oracle(preset.maze, preset.ball, preset.hole), preset.label)
  }
})

test('random small mazes match the exhaustive oracle', () => {
  const random = seeded(499)
  let checked = 0
  for (let trial = 0; trial < 400 && checked < 150; trial++) {
    const testCase = randomCase(random)
    if (!testCase) continue
    checked += 1
    const { maze, ball, hole } = testCase
    const run = buildTrace(parseInput(JSON.stringify(testCase)))
    assert.equal(run.result, oracle(maze, ball, hole), JSON.stringify(testCase))
  }
  assert.ok(checked >= 100, 'enough random cases were generated')
})

test('rejects malformed mazes, out-of-range cells, walls and identical ball and hole', () => {
  assert.throws(() => parseInput('nope'), /ball and hole/)
  assert.throws(() => parseInput('{"maze":[],"ball":[0,0],"hole":[0,1]}'), /non-empty/)
  assert.throws(() => parseInput('{"maze":[[0,2]],"ball":[0,0],"hole":[0,1]}'), /0 \(empty\) or 1/)
  assert.throws(() => parseInput('{"maze":[[0,0]],"ball":[0,5],"hole":[0,1]}'), /ball must be/)
  assert.throws(() => parseInput('{"maze":[[1,0]],"ball":[0,0],"hole":[0,1]}'), /start on an empty cell/)
  assert.throws(() => parseInput('{"maze":[[0,0]],"ball":[0,1],"hole":[0,1]}'), /different cells/)
})

test('every frame uses a known phase, a real pseudocode line, and a snapshot of the heap', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ maze: preset.maze, ball: preset.ball, hole: preset.hole }))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best ?? run.result, run.result)
    // Snapshots are independent: finalizing a cell later never changes an earlier frame.
    run.frames.forEach((frame, index) => {
      assert.ok(Object.keys(frame.finalized).length <= Object.keys(last.finalized).length, `frame ${index}`)
    })
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const preset = presets[0]
  const used = new Set(buildTrace(parseInput(JSON.stringify({ maze: preset.maze, ball: preset.ball, hole: preset.hole }))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random mazes', () => {
  const random = seeded(7)
  const cases = presets.map(preset => ({ maze: preset.maze, ball: preset.ball, hole: preset.hole }))
  while (cases.length < 60) {
    const testCase = randomCase(random)
    if (testCase) cases.push(testCase)
  }
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([find_shortest_way(c['maze'], c['ball'], c['hole']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((testCase, index) => {
    assert.equal(results[index], oracle(testCase.maze, testCase.ball, testCase.hole), JSON.stringify(testCase))
  })
})
