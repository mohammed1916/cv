import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a graph on n nodes is a tree exactly when it is connected and has n - 1 edges.
// Connectivity is checked with a breadth-first search, a different method from union-find.
function oracle(n, edges) {
  if (edges.length !== n - 1) return false
  const adjacency = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) {
    adjacency[a].push(b)
    adjacency[b].push(a)
  }
  const seen = new Set([0])
  const queue = [0]
  while (queue.length) {
    const node = queue.shift()
    for (const next of adjacency[node]) {
      if (!seen.has(next)) {
        seen.add(next)
        queue.push(next)
      }
    }
  }
  return seen.size === n
}

// Deterministic random graphs, including self-loops and repeated edges, to exercise the rejection paths.
function makeCase(seed) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state
  }
  const n = 1 + (next() % 7)
  const m = next() % (n + 2)
  const edges = Array.from({ length: m }, () => [next() % n, next() % n])
  return [n, edges]
}

const PRESETS = [
  [7, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [5, 6]]],
  [4, [[0, 1], [1, 2], [2, 0], [2, 3]]],
  [5, [[0, 1], [1, 2], [3, 4]]],
  [1, []],
]

test('presets and generated graphs match the BFS connectivity oracle', () => {
  for (const [n, edges] of PRESETS) {
    assert.equal(buildTrace(parseInput(JSON.stringify([n, edges]))).result, oracle(n, edges), JSON.stringify([n, edges]))
  }
  for (let seed = 1; seed <= 500; seed++) {
    const [n, edges] = makeCase(seed)
    const run = buildTrace(parseInput(JSON.stringify([n, edges])))
    assert.equal(run.result, oracle(n, edges), `seed=${seed} ${JSON.stringify([n, edges])}`)
  }
})

test('rejects malformed or out-of-range input', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[3]'), /two-item array/)
  assert.throws(() => parseInput('[0, []]'), /n must be an integer/)
  assert.throws(() => parseInput('[2, [[0]]]'), /pair/)
  assert.throws(() => parseInput('[2, [[0, 2]]]'), /from 0 to 1/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const parsed of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(PRESETS.flatMap(parsed => buildTrace(parsed).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...PRESETS]
  for (let seed = 1; seed <= 200; seed++) cases.push(makeCase(seed))
  const script = `${python}\nimport json,sys\nprint(json.dumps([valid_tree(n, e) for n, e in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([n, edges], index) => {
    assert.equal(results[index], oracle(n, edges), JSON.stringify([n, edges]))
  })
})
