import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every colouring with no two adjacent houses sharing a colour.
function oracle(costs) {
  if (costs.length === 0) return 0
  const colors = costs[0].length
  let best = Infinity
  const walk = (house, previous, total) => {
    if (house === costs.length) { best = Math.min(best, total); return }
    for (let color = 0; color < colors; color += 1) {
      if (color === previous) continue
      walk(house + 1, color, total + costs[house][color])
    }
  }
  walk(0, -1, 0)
  return best
}

// Deterministic small matrices: 0-4 houses, 2-3 colors, costs 1-9.
function sampleMatrices() {
  const out = [[]]
  let seed = 7
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
  for (let trial = 0; trial < 120; trial += 1) {
    const houses = next() % 5
    const colors = 2 + (next() % 2)
    out.push(Array.from({ length: houses }, () => Array.from({ length: colors }, () => 1 + (next() % 9))))
  }
  return out
}

test('dynamic programming matches the enumerate-all-colourings oracle', () => {
  for (const costs of sampleMatrices()) {
    const run = buildTrace(parseInput(JSON.stringify(costs)))
    assert.equal(run.result, oracle(costs), JSON.stringify(costs))
  }
})

test('rejects ragged rows and a single colour when several houses exist', () => {
  assert.throws(() => parseInput('[[1,2],[3]]'), /same number of colors/)
  assert.throws(() => parseInput('[[1],[2]]'), /at least two colors/)
  assert.throws(() => parseInput('[[1,"x"]]'), /integer costs/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[[8,3,11]]', '[[4,9,7],[8,3,6],[5,11,2]]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[1,2],[3,4],[5,6]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = sampleMatrices().slice(0, 60)
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_cost_ii(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((costs, index) => assert.equal(results[index], oracle(costs), JSON.stringify(costs)))
})
