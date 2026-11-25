import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every integer sum s in [2*min, 2*max] and accept if some s makes the
// point set closed under x -> s - x. This does not use the min+max shortcut the solver relies on.
function oracle(points) {
  if (points.length === 0) return true
  const xs = points.map(p => p[0])
  const lo = 2 * Math.min(...xs)
  const hi = 2 * Math.max(...xs)
  for (let s = lo; s <= hi; s++) {
    const set = new Set(points.map(([x, y]) => `${x},${y}`))
    if (points.every(([x, y]) => set.has(`${s - x},${y}`))) return true
  }
  return false
}

const PRESETS = [
  [[1, 2], [9, 2], [3, 5], [7, 5], [5, 8], [2, -1], [8, -1]],
  [[1, 2], [9, 2], [3, 5]],
  [[4, 1], [4, 5], [4, 9]],
  [[2, 3], [8, 3], [2, 3]],
  [],
]

function randomPoints(count) {
  let seed = 777
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  const cases = []
  for (let c = 0; c < count; c++) {
    const n = 1 + (next() % 7)
    cases.push(Array.from({ length: n }, () => [next() % 7, next() % 3]))
  }
  // Mirror-symmetric cases so the true answer is often "yes".
  for (let c = 0; c < count; c++) {
    const base = Array.from({ length: 1 + (next() % 4) }, () => [next() % 6, next() % 3])
    const sum = 6
    cases.push([...base, ...base.map(([x, y]) => [sum - x, y])])
  }
  return cases
}

const toText = points => points.map(([x, y]) => `${x},${y}`).join('; ')

test('the min+max answer equals the all-sums oracle on presets and generated cases', () => {
  const cases = [...PRESETS, ...randomPoints(150)]
  for (const points of cases) {
    const run = buildTrace(points)
    assert.equal(run.result, oracle(points), toText(points))
  }
})

test('parser accepts the presets text and rejects malformed input', () => {
  assert.deepEqual(parseInput('1,2; 9,2'), [[1, 2], [9, 2]])
  assert.deepEqual(parseInput(''), [])
  assert.throws(() => parseInput('1;2'), /x,y/)
  assert.throws(() => parseInput('1,2.5'), /x,y/)
  assert.throws(() => parseInput('20000,1'), /within/)
})

test('frames name known phases and existing pseudocode lines; last frame holds the verdict', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const points of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(points))
    assert.ok(['done', 'missing'].includes(run.frames.at(-1).phase), run.frames.at(-1).phase)
    assert.equal(run.frames.at(-1).valid, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...PRESETS, ...randomPoints(60)]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([isReflected([tuple(p) for p in c]) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((points, index) => assert.equal(results[index], oracle(points), `case ${index}`))
})
