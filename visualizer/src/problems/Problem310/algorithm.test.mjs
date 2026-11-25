import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/minimum-height-trees.js'

// Independent oracle: try every node as the root, measure the height by BFS, keep the minimum.
function oracle(n, edges) {
  if (n === 1) return [0]
  const adj = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a) }
  const heights = []
  for (let root = 0; root < n; root++) {
    const dist = Array(n).fill(-1)
    dist[root] = 0
    const queue = [root]
    for (let head = 0; head < queue.length; head++) {
      const node = queue[head]
      for (const next of adj[node]) if (dist[next] < 0) { dist[next] = dist[node] + 1; queue.push(next) }
    }
    heights.push(Math.max(...dist))
  }
  const best = Math.min(...heights)
  return heights.map((h, i) => (h === best ? i : -1)).filter(i => i >= 0)
}

// Random trees: each node i>0 attaches to a random earlier node.
function randomTree(n, seed) {
  let state = seed
  const rand = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
  const edges = []
  for (let i = 1; i < n; i++) edges.push(rand() < 0.5 ? [i, Math.floor(rand() * i)] : [Math.floor(rand() * i), i])
  return { n, edges }
}

test('presets and random trees match the BFS-from-every-root oracle', () => {
  for (const example of authoredExamples) {
    const run = buildTrace(parseInput(JSON.stringify(example)))
    assert.deepEqual(run.result, oracle(example.n, example.edges), example.label)
  }
  for (let n = 1; n <= 14; n++) {
    for (let seed = 1; seed <= 6; seed++) {
      const tree = randomTree(n, seed * 97 + n)
      const run = buildTrace(parseInput(JSON.stringify(tree)))
      assert.deepEqual(run.result, oracle(tree.n, tree.edges), `n=${n} seed=${seed}`)
    }
  }
})

test('rejects non-trees and out-of-range input', () => {
  assert.throws(() => parseInput('{"n":3,"edges":[[0,1]]}'), /exactly n − 1/)
  assert.throws(() => parseInput('{"n":3,"edges":[[0,1],[1,0]]}'), /cycle|exactly/)
  assert.throws(() => parseInput('{"n":3,"edges":[[0,5],[1,2]]}'), /0\.\.n−1/)
  assert.throws(() => parseInput('{"n":4,"edges":[[0,1],[0,1],[2,3]]}'), /cycle/)
  assert.throws(() => parseInput('{"n":0,"edges":[]}'), /between 1 and/)
  assert.throws(() => parseInput('{"n":61,"edges":[]}'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the centres', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.leaves, run.result)
    assert.ok(run.frames.every(frame => frame.removed.length === example.n))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(authoredExamples[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const cases = [...authoredExamples.map(({ n, edges }) => ({ n, edges })), ...[3, 7, 12].map(n => randomTree(n, n * 31))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([sorted(find_min_height_trees(c['n'], c['edges'])) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], oracle(c.n, c.edges), `case ${i}`))
})
