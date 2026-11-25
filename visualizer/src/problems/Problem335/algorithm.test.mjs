import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { parseInput, buildTrace, isSelfCrossing, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const HAS_PYTHON = spawnSync('python3', ['--version']).status === 0

// Independent oracle: build the path and test every pair of moves at least two apart for a shared point.
// Moves are axis-aligned, so two closed segments meet exactly when their bounding boxes overlap.
function oracle(x) {
  const pts = [{ x: 0, y: 0 }]
  const dirs = [[0, 1], [-1, 0], [0, -1], [1, 0]]
  x.forEach((d, i) => {
    const [dx, dy] = dirs[i % 4]
    const p = pts.at(-1)
    pts.push({ x: p.x + dx * d, y: p.y + dy * d })
  })
  const box = k => ({
    x0: Math.min(pts[k].x, pts[k + 1].x), x1: Math.max(pts[k].x, pts[k + 1].x),
    y0: Math.min(pts[k].y, pts[k + 1].y), y1: Math.max(pts[k].y, pts[k + 1].y),
  })
  for (let i = 0; i < x.length; i++) {
    for (let j = i + 2; j < x.length; j++) {
      const a = box(i)
      const b = box(j)
      if (Math.max(a.x0, b.x0) <= Math.min(a.x1, b.x1) && Math.max(a.y0, b.y0) <= Math.min(a.y1, b.y1)) return true
    }
  }
  return false
}

function randomCase(seed, length, max) {
  let s = seed
  return Array.from({ length }, () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return 1 + ((s >>> 16) % max)
  })
}

test('solver matches the geometric oracle on the worked examples', () => {
  const cases = [[2, 1, 1, 2], [1, 2, 3, 4], [1, 1, 1, 1], [2, 1, 1, 2, 1], [3, 3, 3, 2, 1], [3, 3, 4, 2, 2], [4, 7, 9], [1], [3, 3, 3, 3]]
  for (const x of cases) assert.equal(isSelfCrossing(x), oracle(x), JSON.stringify(x))
})

test('solver matches the oracle on many generated paths', () => {
  for (let seed = 1; seed <= 3000; seed++) {
    const length = 1 + (seed % 12)
    const x = randomCase(seed, length, 6)
    assert.equal(isSelfCrossing(x), oracle(x), JSON.stringify(x))
  }
})

test('trace result matches the oracle for every visual-range preset shape', () => {
  for (const x of [[3, 5, 7, 9, 8, 6, 4, 2], [2, 4, 6, 8, 10, 12], [3, 3, 3, 3], [4, 7, 9]]) {
    assert.equal(buildTrace(parseInput(JSON.stringify(x))).result, oracle(x), JSON.stringify(x))
  }
})

test('parseInput rejects malformed input and values above the visual limit', () => {
  assert.throws(() => parseInput('[1,'), /JSON/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput('[0,1]'), /positive integer/)
  assert.throws(() => parseInput('[1.5]'), /positive integer/)
  assert.throws(() => parseInput(JSON.stringify(Array(VISUAL_LIMIT + 1).fill(1))), /Visual limit/)
})

test('frames name known phases and existing lines, and the last frame has the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const x of [[2, 1, 1, 2], [1, 2, 3, 4], [4, 7, 9], [3, 3, 3, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(x))
    const last = run.frames.at(-1)
    assert.equal(last.phase, last.crossing || run.result ? 'crossing' : 'done', JSON.stringify(x))
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', { skip: !HAS_PYTHON }, () => {
  const inputs = [[2, 1, 1, 2], [1, 2, 3, 4], [1, 1, 1, 1], [3, 3, 4, 2, 2], [4, 7, 9]]
  for (let seed = 50; seed < 250; seed++) inputs.push(randomCase(seed, 1 + (seed % 9), 5))
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_self_crossing(x) for x in json.loads(sys.argv[1])]))`
  const results = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' }))
  inputs.forEach((x, index) => assert.equal(results[index], oracle(x), JSON.stringify(x)))
})
