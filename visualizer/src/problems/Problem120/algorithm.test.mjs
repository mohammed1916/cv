import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every top-to-bottom path (adjacent steps only).
function bruteForce(triangle) {
  let best = Infinity
  function walk(r, c, sum) {
    const total = sum + triangle[r][c]
    if (r === triangle.length - 1) {
      best = Math.min(best, total)
      return
    }
    walk(r + 1, c, total)
    walk(r + 1, c + 1, total)
  }
  walk(0, 0, 0)
  return best
}

// Seeded generator so failures reproduce.
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}

function randomTriangle(rows, random, bound) {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: r + 1 }, () => Math.round((random() * 2 - 1) * bound)))
}

test('fixed triangles match brute-force enumeration of every path', () => {
  const cases = [
    [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]],
    [[-1], [2, 3], [1, -1, -3]],
    [[17]],
    [[0], [0, 0], [0, 0, 0]],
    [[-3], [4, -2], [-5, 7, -6], [2, -1, 3, 4]],
  ]
  for (const triangle of cases) {
    assert.equal(buildTrace(parseInput(triangle)).result, bruteForce(triangle), JSON.stringify(triangle))
  }
})

test('random small triangles match brute-force enumeration', () => {
  const random = rng(42)
  for (let trial = 0; trial < 300; trial++) {
    const rows = 1 + Math.floor(random() * 9)
    const triangle = randomTriangle(rows, random, 10000)
    assert.equal(buildTrace(parseInput(triangle)).result, bruteForce(triangle), JSON.stringify(triangle))
  }
})

test('the highlighted route is a valid adjacent path whose sum equals the result', () => {
  const random = rng(7)
  for (let trial = 0; trial < 100; trial++) {
    const triangle = randomTriangle(1 + Math.floor(random() * 12), random, 500)
    const run = buildTrace(parseInput(triangle))
    const route = run.bestPath
    assert.equal(route.length, triangle.length)
    let sum = 0
    route.forEach((cell, r) => {
      assert.equal(cell.row, r)
      if (r > 0) assert.ok(cell.col === route[r - 1].col || cell.col === route[r - 1].col + 1)
      sum += triangle[cell.row][cell.col]
    })
    assert.equal(sum, run.result)
  }
})

test('rejects malformed triangles and official-constraint violations', () => {
  assert.throws(() => parseInput(''), /JSON array/)
  assert.throws(() => parseInput('[[1],[2]]'), /exactly 2 values/)
  assert.throws(() => parseInput('[[1.5]]'), /integer/)
  assert.throws(() => parseInput('[[10001]]'), /between -10000 and 10000/)
  assert.throws(() => parseInput('[]'), /at least one row/)
})

test('frames use known phases, existing pseudocode lines and complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[[2],[3,4],[6,5,7],[4,1,8,3]]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).dp[0], run.result)
  // The first frame's dp is the bottom row only; earlier frames never show later values.
  assert.deepEqual(run.frames[0].dp, [4, 1, 8, 3])
  for (const frame of run.frames) {
    for (const line of [frame.activeLine]) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
  }
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [
    [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]],
    [[-1], [2, 3], [1, -1, -3]],
    [[17]],
    [[-3], [4, -2], [-5, 7, -6], [2, -1, 3, 4]],
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([minimum_total(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((triangle, index) => assert.equal(results[index], bruteForce(triangle)))
})
