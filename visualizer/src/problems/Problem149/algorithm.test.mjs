import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const solve = points => buildTrace(points).result

// Independent oracle: test every pair of points for a line, then count the points whose cross product is zero.
function oracle(points) {
  const n = points.length
  if (n <= 2) return n
  let best = 2
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      let count = 0
      for (const [xk, yk] of points) {
        const cross = (points[j][0] - points[i][0]) * (yk - points[i][1]) - (points[j][1] - points[i][1]) * (xk - points[i][0])
        if (cross === 0) count++
      }
      best = Math.max(best, count)
    }
  }
  return best
}

test('single, two and collinear point sets', () => {
  assert.equal(solve([[4, 0]]), 1)
  assert.equal(solve([[0, 0], [5, 5]]), 2)
  assert.equal(solve([[1, 1], [2, 2], [3, 3], [0, 5]]), 3)
  assert.equal(solve([[3, -4], [3, 0], [3, 5], [3, 9]]), 4)
})

test('random small point sets match the cross-product oracle', () => {
  let seed = 41
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const count = 1 + rnd(9)
    const seen = new Set()
    const points = []
    while (points.length < count) {
      const p = [rnd(7) - 3, rnd(7) - 3]
      if (seen.has(p.join(','))) continue
      seen.add(p.join(','))
      points.push(p)
    }
    assert.equal(solve(points), oracle(points), JSON.stringify(points))
  }
})

test('parseInput accepts the array or object form and rejects duplicates and bad pairs', () => {
  assert.deepEqual(parseInput('[[1,2],[3,4]]'), [[1, 2], [3, 4]])
  assert.deepEqual(parseInput('{"points":[[1,2]]}'), [[1, 2]])
  assert.throws(() => parseInput('[[1,1],[1,1]]'), /unique/)
  assert.throws(() => parseInput('[[1]]'), /integer coordinates/)
  assert.throws(() => parseInput('[[1.5,1]]'), /integer coordinates/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 31 }, (_, k) => [k, 0]))), /Visual limit/)
})

test('frames name known phases, real pseudocode lines and mapped Python lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([[0, 0], [1, 1], [2, 2], [1, 0]]))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).best, run.result)
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[[1, 1], [2, 2], [3, 3], [0, 5]], [[0, 0], [1, 2], [2, 1], [3, 3]], [[3, -4], [3, 0], [3, 5]], [[0, 0]], [[-2, 0], [0, 0], [2, 1], [4, 2]]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_points(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(oracle))
})
