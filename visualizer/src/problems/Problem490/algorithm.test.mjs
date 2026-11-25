import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: fixed-point closure. Start with the set {start}, and keep adding the stopping
// cell of every roll from every known stop until nothing new appears. No queue, no BFS order.
function oracle(maze, start, destination) {
  const rows = maze.length
  const cols = maze[0].length
  const reachable = new Set([start.join(',')])
  let grew = true
  while (grew) {
    grew = false
    for (const key of [...reachable]) {
      const [r0, c0] = key.split(',').map(Number)
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        let r = r0
        let c = c0
        while (true) {
          const nr = r + dr
          const nc = c + dc
          if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || maze[nr][nc] !== 0) break
          r = nr
          c = nc
        }
        const stop = `${r},${c}`
        if (!reachable.has(stop)) {
          reachable.add(stop)
          grew = true
        }
      }
    }
  }
  return reachable.has(destination.join(','))
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state
  }
}

function randomCase(next) {
  const rows = 1 + (next() % 6)
  const cols = 1 + (next() % 6)
  const maze = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() % 100 < 35 ? 1 : 0)))
  const start = [next() % rows, next() % cols]
  const destination = [next() % rows, next() % cols]
  return { maze, start, destination }
}

const named = [
  { maze: [[0, 0, 0, 1, 0], [0, 1, 0, 0, 0], [0, 0, 0, 1, 0], [1, 0, 1, 0, 0], [0, 0, 0, 0, 0]], start: [0, 0], destination: [4, 4] },
  { maze: [[0, 0, 0, 0, 0]], start: [0, 0], destination: [0, 2] },
  { maze: [[0, 1, 0], [0, 1, 0], [0, 1, 0]], start: [0, 0], destination: [2, 2] },
  { maze: [[0, 0], [0, 0]], start: [0, 0], destination: [0, 0] },
]

test('random and named mazes: stopping-cell reachability matches the fixed-point oracle', () => {
  const next = lcg(490)
  const cases = [...named]
  for (let trial = 0; trial < 300; trial++) cases.push(randomCase(next))
  for (const testCase of cases) {
    const run = buildTrace(testCase)
    assert.equal(run.result, oracle(testCase.maze, testCase.start, testCase.destination), JSON.stringify(testCase))
  }
})

test('a pass-through is not a stop: the ball must stop on the destination', () => {
  // The ball rolls over (0, 2) on the way to the wall at (0, 4); it does not stop there.
  const run = buildTrace({ maze: [[0, 0, 0, 0, 0]], start: [0, 0], destination: [0, 2] })
  assert.equal(run.result, false)
})

test('rejects malformed or out-of-range input, and the visual cell cap is labelled', () => {
  assert.throws(() => parseInput('[]'), /maze, start and destination|must be a non-empty|JSON object/)
  assert.throws(() => parseInput('{"maze":[[0,1],[0]],"start":[0,0],"destination":[0,0]}'), /rectangular/)
  assert.throws(() => parseInput('{"maze":[[0,2]],"start":[0,0],"destination":[0,0]}'), /only 0 \(empty\) and 1/)
  assert.throws(() => parseInput('{"maze":[[0,0]],"start":[0,5],"destination":[0,0]}'), /start must be/)
  assert.throws(() => parseInput('{"maze":[[0,0]],"start":[0,0],"destination":[1,0]}'), /destination must be/)
  const big = { maze: Array.from({ length: 21 }, () => Array(20).fill(0)), start: [0, 0], destination: [0, 1] }
  assert.throws(() => parseInput(JSON.stringify(big)), /VISUAL LIMIT/)
})

test('frames name known phases and existing pseudocode lines, and the last frame decides', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const testCase of named) {
    const run = assertWorkspaceRun(algorithm, buildTrace(testCase))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.winner, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(named[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on named and random mazes', () => {
  const next = lcg(4900)
  const cases = [...named]
  for (let trial = 0; trial < 120; trial++) cases.push(randomCase(next))
  const script = `${python}\nimport json,sys\nprint(json.dumps([has_path(c['maze'], c['start'], c['destination']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((testCase, index) => assert.equal(results[index], oracle(testCase.maze, testCase.start, testCase.destination), JSON.stringify(testCase)))
})
