import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: recompute each query from scratch. Every vertex's candidate values are
// collected in full, sorted, and the top three kept, instead of inserting one value at a time.
function top3(values) {
  const sorted = [...values].sort((a, b) => b - a)
  return [sorted[0] ?? 0, sorted[1] ?? 0, sorted[2] ?? 0]
}

function oracle(parentValues) {
  return parentValues.map((_, q) => {
    const size = q + 2
    const parent = [0, ...parentValues.slice(0, q + 1).map(v => v - 1)]
    const received = Array(size).fill(null) // value a vertex gets from its parent in pass 2
    const childValues = v => Array.from({ length: size - 1 }, (_, i) => i + 1)
      .filter(c => parent[c] === v)
    const down = Array(size).fill(0)
    for (let v = size - 1; v >= 0; v--) {
      // Children are processed before their parents, so their values are final here.
      down[v] = top3(childValues(v).map(c => down[c] + 1))[1]
    }
    let best = 0
    for (let v = 1; v < size; v++) {
      const p = parent[v]
      const own = top3([...childValues(p).map(c => down[c] + 1), ...(received[p] === null ? [] : [received[p]])])
      const from = own[1] <= down[v] + 1 ? own[2] : own[1]
      received[v] = from + 1
    }
    for (let v = 0; v < size; v++) {
      const all = [...childValues(v).map(c => down[c] + 1), ...(received[v] === null ? [] : [received[v]])]
      best = Math.max(best, top3(all)[1])
    }
    return best + 1
  })
}

test('sample sequence from the original test is reproduced', () => {
  assert.deepEqual(buildTrace([1, 1, 3, 3, 1, 2, 1, 2, 8]).result, [1, 2, 2, 2, 2, 2, 2, 3, 3])
})

test('chain and star inputs match the oracle', () => {
  for (const values of [[1, 2, 3, 4, 5, 6, 7, 8], [1, 1, 1, 1, 1, 1, 1, 1]]) {
    assert.deepEqual(buildTrace(values).result, oracle(values))
  }
})

test('random growing trees match the oracle after every query', () => {
  let state = 9
  const rand = m => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % m }
  for (let t = 0; t < 300; t++) {
    const q = 1 + rand(12)
    const parents = Array.from({ length: q }, (_, i) => 1 + rand(i + 1))
    assert.deepEqual(buildTrace(parents).result, oracle(parents), JSON.stringify(parents))
  }
})

test('frames use known phases and existing pseudocode lines, and every run passes the shared checks', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const parents of [[1], [1, 1, 3, 3, 1, 2, 1, 2, 8], [1, 2, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parents))
    assert.equal(run.frames.at(-1).phase, 'result')
    assert.equal(run.frames.at(-1).chapter, 'Result')
  }
})

test('each query ends with a score frame whose value equals the result', () => {
  const run = buildTrace([1, 2, 3])
  const scores = run.frames.filter(f => f.phase === 'score').map(f => f.scene.scoreOfQuery)
  assert.deepEqual(scores, run.result)
})

test('every pseudocode line a frame can highlight has a Python line', () => {
  const used = new Set(buildTrace([1, 1, 3, 3, 1, 2, 1, 2, 8]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('invalid parents are rejected with a readable message', () => {
  assert.throws(() => parseInput('[2]'), /Query 1/)
  assert.throws(() => parseInput('[1,1,4]'), /Query 3/)
  assert.throws(() => parseInput('[]'))
  assert.throws(() => parseInput(JSON.stringify(Array(31).fill(1))), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[1], [1, 1, 3, 3, 1, 2, 1, 2, 8], [1, 2, 3, 4, 5, 6, 7, 8], [1, 1, 1, 1, 1, 1, 1, 1], [1, 2, 1, 3, 2]]
  const script = `${python}\nimport json,sys\nprint(json.dumps(scores_after_each_query(json.loads(sys.argv[1]))))`
  for (const values of inputs) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify(values)], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') return // python3 is unavailable on this machine
      throw error
    }
    assert.deepEqual(JSON.parse(out), oracle(values), JSON.stringify(values))
  }
})
