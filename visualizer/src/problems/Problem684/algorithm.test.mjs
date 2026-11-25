import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: remove each edge in turn and keep the last edge whose removal leaves a connected tree.
function connectedWithout(n, edges, skip) {
  const adjacency = Array.from({ length: n + 1 }, () => [])
  edges.forEach(([a, b], index) => {
    if (index === skip) return
    adjacency[a].push(b)
    adjacency[b].push(a)
  })
  const seen = new Set([1])
  const queue = [1]
  while (queue.length) {
    const node = queue.shift()
    for (const next of adjacency[node]) if (!seen.has(next)) { seen.add(next); queue.push(next) }
  }
  return seen.size === n
}

function oracle(edges) {
  const n = edges.length
  let answer = null
  edges.forEach(([a, b], index) => {
    if (connectedWithout(n, edges, index)) answer = [a, b]
  })
  return answer
}

// Deterministic generator: a random tree on n nodes plus one extra non-tree edge (n edges on n nodes).
function makeCase(seed, n) {
  let state = seed >>> 0
  const random = (limit) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state % limit
  }
  const tree = []
  for (let node = 2; node <= n; node++) tree.push([random(node - 1) + 1, node])
  const present = new Set(tree.map(([a, b]) => `${a},${b}`))
  const free = []
  for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (!present.has(`${a},${b}`)) free.push([a, b])
  const edges = [...tree, free[random(free.length)]]
  // Shuffle the order so the redundant edge can appear anywhere in the input.
  for (let i = edges.length - 1; i > 0; i--) {
    const j = random(i + 1)
    ;[edges[i], edges[j]] = [edges[j], edges[i]]
  }
  return edges
}

test('solver answer matches the remove-and-check oracle on hand-written and generated graphs', () => {
  const fixed = [
    [[1, 2], [1, 3], [2, 3]],
    [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]],
    [[1, 2], [2, 3], [1, 3]],
    [[1, 2], [1, 3], [1, 4], [2, 3], [4, 5]],
  ]
  for (const edges of fixed) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(edges))).result, oracle(edges))
  }
  for (let seed = 1; seed <= 40; seed++) {
    const n = 3 + (seed % 9)
    const edges = makeCase(seed, n)
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(edges))).result, oracle(edges), `seed=${seed}`)
  }
})

test('rejects input outside the official shape and constraints', () => {
  assert.throws(() => parseInput('{"a":1}'), /2D array|JSON array/)
  assert.throws(() => parseInput('[[1,2],[2,3]]'), /between 3 and 1000/)
  assert.throws(() => parseInput('[[1,2],[2,3],[3,1,4]]'), /pair of integers/)
  assert.throws(() => parseInput('[[2,1],[2,3],[1,3]]'), /1 <= a < b/)
  assert.throws(() => parseInput('[[1,2],[2,3],[1,9]]'), /1 <= a < b/)
})

test('frames name known phases and existing pseudocode lines, and every frame is a full snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const edges of [[[1, 2], [1, 3], [2, 3]], [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(edges))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).redundant, run.result)
    const first = run.frames[0].parent
    assert.equal(first.length, edges.length + 1)
    // Earlier frames keep their own arrays; a later union must not change them.
    assert.notStrictEqual(run.frames[0].parent, run.frames[1].parent)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[1,2],[2,3],[1,3]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on hand-written and generated graphs', () => {
  const cases = [
    [[1, 2], [1, 3], [2, 3]],
    [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]],
    ...Array.from({ length: 12 }, (_, k) => makeCase(100 + k, 3 + k)),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_redundant_connection(e) for e in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((edges, index) => assert.deepEqual(results[index], oracle(edges), `case ${index}`))
})

test('every authored preset parses, builds, and matches the oracle', async () => {
  const { default: presets } = await import('../../config/examples/redundant-connection.js')
  for (const preset of presets) {
    const edges = preset.edges.map(([a, b]) => (a < b ? [a, b] : [b, a]))
    const run = buildTrace(parseInput(JSON.stringify(edges)))
    assert.deepEqual(run.result, oracle(edges), preset.label)
  }
})
