import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a DFS three-colour cycle check. It answers "is there a valid order?" without Kahn's queue.
// It returns null on a cycle, otherwise the set of courses (every course is reachable in some valid order).
function hasValidOrder(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => [])
  for (const [course, pre] of prerequisites) adj[pre].push(course)
  const colour = Array(numCourses).fill(0) // 0 unvisited, 1 on stack, 2 finished
  const visit = node => {
    if (colour[node] === 1) return false
    if (colour[node] === 2) return true
    colour[node] = 1
    for (const next of adj[node]) if (!visit(next)) return false
    colour[node] = 2
    return true
  }
  for (let node = 0; node < numCourses; node++) if (!visit(node)) return false
  return true
}

// Checks that an answer is a permutation of all courses that places every prerequisite first.
function isValidOrder(numCourses, prerequisites, order) {
  if (order.length !== numCourses || new Set(order).size !== numCourses) return false
  const position = new Map(order.map((course, index) => [course, index]))
  return prerequisites.every(([course, pre]) => position.get(pre) < position.get(course))
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('random small graphs: answer is [] exactly when the oracle finds a cycle, and valid otherwise', () => {
  const random = seeded(210)
  for (let trial = 0; trial < 400; trial++) {
    const numCourses = 1 + Math.floor(random() * 7)
    const edgeCount = Math.floor(random() * 10)
    const prerequisites = []
    for (let e = 0; e < edgeCount; e++) {
      const course = Math.floor(random() * numCourses)
      const pre = Math.floor(random() * numCourses)
      if (course !== pre) prerequisites.push([course, pre])
    }
    const text = `${numCourses}, ${JSON.stringify(prerequisites)}`
    const run = buildTrace(parseInput(text))
    if (hasValidOrder(numCourses, prerequisites)) {
      assert.ok(isValidOrder(numCourses, prerequisites, run.result), text)
    } else {
      assert.deepEqual(run.result, [], text)
    }
  }
})

test('hand-picked cases: merged branches, a cycle, independent courses and a single course', () => {
  const cases = [
    { numCourses: 8, prerequisites: [[1, 0], [2, 0], [3, 1], [4, 1], [4, 2], [5, 3], [6, 4], [7, 5], [7, 6]] },
    { numCourses: 5, prerequisites: [[1, 0], [2, 1], [3, 2], [1, 3], [4, 0]] },
    { numCourses: 5, prerequisites: [] },
    { numCourses: 1, prerequisites: [] },
  ]
  for (const { numCourses, prerequisites } of cases) {
    const run = buildTrace({ numCourses, prerequisites })
    if (hasValidOrder(numCourses, prerequisites)) assert.ok(isValidOrder(numCourses, prerequisites, run.result))
    else assert.deepEqual(run.result, [])
  }
  assert.deepEqual(buildTrace(parseInput('5, [[1,0],[2,1],[3,2],[1,3],[4,0]]')).result, [])
})

test('parseInput accepts the documented form and rejects invalid values', () => {
  assert.deepEqual(parseInput('3, [[1,0],[2,1]]'), { numCourses: 3, prerequisites: [[1, 0], [2, 1]] })
  assert.throws(() => parseInput('3 [[1,0]]'), /Use the form/)
  assert.throws(() => parseInput('0, []'), /positive integer/)
  assert.throws(() => parseInput('3, [[1,0]'), /JSON array/)
  assert.throws(() => parseInput('3, [[1]]'), /pair of integers/)
  assert.throws(() => parseInput('3, [[0,3]]'), /from 0 to 2/)
  assert.throws(() => parseInput('3, [[1,1]]'), /precede itself/)
  assert.throws(() => parseInput(`15, []`), /at most 14/)
})

test('frames name known phases and existing pseudocode lines, and each snapshot is independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['8, [[1,0],[2,0],[3,1],[4,1],[4,2],[5,3],[6,4],[7,5],[7,6]]', '5, [[1,0],[2,1],[3,2],[1,3],[4,0]]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.order, run.result.length ? run.result : last.order)
    const orderLengths = run.frames.map(frame => frame.order.length)
    for (let index = 1; index < orderLengths.length; index++) assert.ok(orderLengths[index] >= orderLengths[index - 1])
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('3, [[1,0],[2,1]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle and with the trace result on representative inputs', () => {
  const cases = [
    { numCourses: 8, prerequisites: [[1, 0], [2, 0], [3, 1], [4, 1], [4, 2], [5, 3], [6, 4], [7, 5], [7, 6]] },
    { numCourses: 5, prerequisites: [[1, 0], [2, 1], [3, 2], [1, 3], [4, 0]] },
    { numCourses: 5, prerequisites: [] },
    { numCourses: 6, prerequisites: [[1, 0], [2, 1], [4, 3], [5, 4]] },
    { numCourses: 1, prerequisites: [] },
  ]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([find_order(c['numCourses'], c['prerequisites']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => {
    const expected = buildTrace(c).result
    assert.deepEqual(results[index], expected, `case ${index}`)
    if (hasValidOrder(c.numCourses, c.prerequisites)) assert.ok(isValidOrder(c.numCourses, c.prerequisites, results[index]))
    else assert.deepEqual(results[index], [])
  })
})
