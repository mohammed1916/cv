import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: Kahn's algorithm. Repeatedly remove courses with no unfinished prerequisites;
// every course can be finished exactly when all of them get removed.
function oracle(numCourses, prerequisites) {
  const indegree = Array(numCourses).fill(0)
  const dependents = Array.from({ length: numCourses }, () => [])
  for (const [course, prereq] of prerequisites) {
    indegree[course]++
    dependents[prereq].push(course)
  }
  const queue = []
  indegree.forEach((count, course) => { if (count === 0) queue.push(course) })
  let removed = 0
  while (queue.length > 0) {
    const course = queue.shift()
    removed++
    for (const next of dependents[course]) {
      indegree[next]--
      if (indegree[next] === 0) queue.push(next)
    }
  }
  return removed === numCourses
}

const presets = [
  { numCourses: 8, prerequisites: [[1, 0], [2, 0], [3, 1], [4, 1], [4, 2], [5, 3], [6, 4], [7, 5], [7, 6]] },
  { numCourses: 5, prerequisites: [[1, 0], [2, 1], [3, 2], [1, 3], [4, 0]] },
  { numCourses: 5, prerequisites: [] },
  { numCourses: 6, prerequisites: [[1, 0], [2, 1], [4, 3], [5, 4]] },
  { numCourses: 1, prerequisites: [] },
  { numCourses: 2, prerequisites: [[0, 0]] },
  { numCourses: 3, prerequisites: [[0, 1], [1, 2], [2, 0]] },
]

// Deterministic pseudo-random graphs (unique pairs, self-loops allowed) for broader coverage.
function randomCases(count, seed) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state
  }
  const cases = []
  for (let c = 0; c < count; c++) {
    const numCourses = 1 + (next() % 7)
    const seen = new Set()
    const prerequisites = []
    const pairs = next() % 10
    for (let p = 0; p < pairs; p++) {
      const course = next() % numCourses
      const prereq = next() % numCourses
      const key = `${course},${prereq}`
      if (seen.has(key)) continue
      seen.add(key)
      prerequisites.push([course, prereq])
    }
    cases.push({ numCourses, prerequisites })
  }
  return cases
}

test('solver result matches the Kahn oracle on the presets', () => {
  for (const { numCourses, prerequisites } of presets) {
    assert.equal(buildTrace({ numCourses, prerequisites }).result, oracle(numCourses, prerequisites), JSON.stringify(prerequisites))
  }
})

test('solver result matches the Kahn oracle on deterministic random graphs', () => {
  for (const { numCourses, prerequisites } of randomCases(400, 2024)) {
    assert.equal(buildTrace({ numCourses, prerequisites }).result, oracle(numCourses, prerequisites), JSON.stringify({ numCourses, prerequisites }))
  }
})

test('input parsing accepts the two-line format and rejects invalid input', () => {
  assert.deepEqual(parseInput('3\n[[1,0],[2,1]]'), { numCourses: 3, prerequisites: [[1, 0], [2, 1]] })
  assert.deepEqual(parseInput('2\n[]\n'), { numCourses: 2, prerequisites: [] })
  assert.throws(() => parseInput('3'), /line 2/)
  assert.throws(() => parseInput('0\n[]'), /positive whole number/)
  assert.throws(() => parseInput('3\n[[1]]'), /pairs must be/)
  assert.throws(() => parseInput('3\n[[1,3]]'), /0 to numCourses - 1/)
  assert.throws(() => parseInput('3\n[[1,0],[1,0]]'), /unique/)
  assert.throws(() => parseInput('13\n[]'), /up to 12 courses/)
  const many = JSON.stringify(Array.from({ length: 21 }, (_, i) => [1, i % 2]).map((p, i) => [p[0], p[1]]))
  assert.throws(() => parseInput(`3\n${many}`), /up to 20 pairs|unique/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { numCourses, prerequisites } of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ numCourses, prerequisites }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    run.frames.forEach(frame => assert.equal(frame.state.length, numCourses))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random graphs', () => {
  const cases = [...presets, ...randomCases(150, 99)]
  const script = `${python}\nimport json, sys\nprint(json.dumps([can_finish(n, p) for n, p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases.map(c => [c.numCourses, c.prerequisites]))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.numCourses, c.prerequisites), JSON.stringify(c)))
})
