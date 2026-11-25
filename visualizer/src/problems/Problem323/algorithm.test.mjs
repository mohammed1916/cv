import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: label components by repeatedly relaxing a minimum node id over the edges
// (a fixed-point pass, not DFS). The number of distinct labels is the component count.
function oracle(n, edges) {
  const label = Array.from({ length: n }, (_, i) => i)
  let changed = true
  while (changed) {
    changed = false
    for (const [u, v] of edges) {
      const low = Math.min(label[u], label[v])
      if (label[u] !== low) { label[u] = low; changed = true }
      if (label[v] !== low) { label[v] = low; changed = true }
    }
  }
  return new Set(label).size
}

const CASES = [
  { n: 9, edges: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [6, 7]] },
  { n: 5, edges: [] },
  { n: 6, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
  { n: 1, edges: [] },
  { n: 4, edges: [[0, 1], [0, 1], [2, 3], [3, 2]] },
  { n: 5, edges: [[4, 0], [0, 4], [1, 3]] },
]

function randomCases(count, seed) {
  let state = seed
  const next = max => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % max
  }
  const cases = []
  for (let c = 0; c < count; c += 1) {
    const n = 1 + next(12)
    const edges = Array.from({ length: next(n + 3) }, () => [next(n), next(n)])
    cases.push({ n, edges })
  }
  return cases
}

test('the DFS count matches the label-propagation oracle', () => {
  for (const data of [...CASES, ...randomCases(200, 3)]) {
    const run = buildTrace(parseInput(JSON.stringify(data)))
    assert.equal(run.result, oracle(data.n, data.edges), JSON.stringify(data))
  }
})

test('rejects malformed input, out-of-range nodes and the visual node cap', () => {
  assert.throws(() => parseInput('[]'), /Use \{/)
  assert.throws(() => parseInput('{"n":3,"edges":[[0,3]]}'), /from 0 to 2/)
  assert.throws(() => parseInput('{"n":3,"edges":[[0]]}'), /two node numbers/)
  assert.throws(() => parseInput('{"n":13,"edges":[]}'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and componentOf is a snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const data of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(data))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.components, run.result)
    // An earlier frame never shows a component number that is only assigned later.
    run.frames.forEach((frame, index) => {
      assert.ok(frame.components <= run.result, `frame ${index}`)
    })
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(CASES[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...CASES, ...randomCases(60, 21)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([count_components(d['n'], d['edges']) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((data, index) => assert.equal(results[index], oracle(data.n, data.edges), JSON.stringify(data)))
})
