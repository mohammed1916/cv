import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: test every ordered triple (i, j, k) directly with squared distances.
function oracle(points) {
  let count = 0
  const dist = (a, b) => (points[a][0] - points[b][0]) ** 2 + (points[a][1] - points[b][1]) ** 2
  for (let i = 0; i < points.length; i++) {
    for (let j = 0; j < points.length; j++) {
      for (let k = 0; k < points.length; k++) {
        if (i !== j && i !== k && j !== k && dist(i, j) === dist(i, k)) count++
      }
    }
  }
  return count
}

// Deterministic sample of small grids with unique points so distance ties are common.
function sampleSets(count) {
  let seed = 20260447
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const sets = []
  while (sets.length < count) {
    const size = 1 + Math.floor(next() * 9)
    const seen = new Set()
    const points = []
    while (points.length < size) {
      const point = [Math.floor(next() * 7) - 3, Math.floor(next() * 7) - 3]
      if (!seen.has(point.join(','))) {
        seen.add(point.join(','))
        points.push(point)
      }
    }
    sets.push(points)
  }
  return sets
}

test('random unique point sets match the ordered-triple oracle', () => {
  for (const points of sampleSets(200)) {
    assert.equal(buildTrace(points).result, oracle(points), `points=${JSON.stringify(points)}`)
  }
})

test('authored inputs match the oracle, including lines and a single point', () => {
  const inputs = [
    [[0, 0], [2, 2], [4, 4], [6, 6], [2, 0], [2, 4], [0, 4], [4, 0]],
    [[3, -4], [3, 0], [3, 5], [3, 9]],
    [[-5, 2], [0, 2], [4, 2], [9, 2]],
    [[7, 11]],
  ]
  for (const points of inputs) assert.equal(buildTrace(points).result, oracle(points))
})

test('rejects malformed points, duplicates and official constraint violations', () => {
  assert.throws(() => parseInput('[[0,0],[0,0]]'), /unique/)
  assert.throws(() => parseInput('[[0]]'), /pair/)
  assert.throws(() => parseInput('[[10001,0]]'), /-10000 to 10000/)
  assert.throws(() => parseInput('[]'), /1 to 500/)
  assert.throws(() => parseInput('nope'), /JSON/)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([[0, 0], [1, 0], [2, 0]]))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).ans, run.result)
  assert.equal(run.result, 2)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[0, 0], [1, 0], [0, 1]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = sampleSets(60)
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([number_of_boomerangs(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((points, index) => assert.equal(results[index], oracle(points), `points=${JSON.stringify(points)}`))
})
