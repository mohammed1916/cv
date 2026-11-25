import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: coverage on doubled integer points. Each closed interval [s, e] covers the
// doubled points 2s..2e; contiguous covered runs are the merged blocks. Touching intervals share a
// doubled point, so they join, while a real gap such as (2, 3) keeps blocks apart.
function oracle(intervals) {
  const covered = new Set()
  for (const [s, e] of intervals) for (let p = 2 * s; p <= 2 * e; p++) covered.add(p)
  const points = [...covered].sort((a, b) => a - b)
  const blocks = []
  for (const p of points) {
    const last = blocks[blocks.length - 1]
    if (last && p === last[1] + 1) last[1] = p
    else blocks.push([p, p])
  }
  return blocks.map(([a, b]) => [a / 2, b / 2])
}

function sampleLists() {
  let seed = 777
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const lists = []
  for (let k = 0; k < 300; k++) {
    const count = 1 + Math.floor(next() * 6)
    lists.push(Array.from({ length: count }, () => {
      const s = Math.floor(next() * 15)
      return [s, s + Math.floor(next() * 6)]
    }))
  }
  return lists
}

test('merged blocks match the doubled-point oracle on deterministic random lists', () => {
  for (const intervals of sampleLists()) {
    const run = buildTrace(parseInput(JSON.stringify(intervals)))
    assert.deepEqual(run.result, oracle(intervals), JSON.stringify(intervals))
  }
})

test('authored presets agree with the oracle and touching ends merge', () => {
  const presets = [
    [[12, 17], [2, 6], [5, 9], [20, 24], [9, 13], [27, 31], [23, 26]],
    [[2, 20], [4, 7], [8, 12], [3, 18]],
    [[1, 3], [6, 8], [11, 15]],
    [[4, 9]],
    [[1, 4], [4, 5]],
  ]
  for (const intervals of presets) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(intervals))).result, oracle(intervals))
  }
  assert.deepEqual(buildTrace([[1, 4], [4, 5]]).result, [[1, 5]])
  assert.deepEqual(buildTrace([[1, 2], [3, 4]]).result, [[1, 2], [3, 4]])
})

test('does not mutate the parsed input', () => {
  const parsed = parseInput('[[5,6],[1,3]]')
  buildTrace(parsed)
  assert.deepEqual(parsed, [[5, 6], [1, 3]])
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[[1,2,3]]'), /pair of integers/)
  assert.throws(() => parseInput('[[1.5,2]]'), /pair of integers/)
  assert.throws(() => parseInput('[[5,2]]'), /cannot be greater/)
  assert.throws(() => parseInput('[[-1,2]]'), /non-negative/)
  assert.throws(() => parseInput('oops'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const intervals of [[[1, 3]], [[2, 6], [1, 3], [8, 10], [15, 18]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(intervals))
    assert.deepEqual(run.frames.at(-1).merged, run.result)
  }
})

test('earlier frames keep their own snapshot of the merged list', () => {
  const run = buildTrace([[1, 3], [2, 6], [8, 10]])
  const firstAppend = run.frames.find(frame => frame.phase === 'append')
  assert.deepEqual(firstAppend.merged, [[1, 3]])
  assert.deepEqual(run.result, [[1, 6], [8, 10]])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[1, 3], [2, 6]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[[1, 4]], [[1, 4], [4, 5]], [[1, 4], [0, 4]], [[1, 2], [3, 4]], [[2, 20], [4, 7], [8, 12], [3, 18]], [[5, 6], [1, 3], [2, 4]]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([merge(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
