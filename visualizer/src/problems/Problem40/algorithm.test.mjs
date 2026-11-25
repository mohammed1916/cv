import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/combination-sum-ii.js'

// Independent oracle: every subset of indices (bitmask), keep those whose sum is the target,
// and deduplicate by the sorted multiset of values.
function oracle(candidates, target) {
  const seen = new Set()
  const out = []
  for (let mask = 1; mask < 1 << candidates.length; mask++) {
    const chosen = candidates.filter((_, index) => mask & (1 << index))
    if (chosen.reduce((a, b) => a + b, 0) !== target) continue
    const key = [...chosen].sort((a, b) => a - b).join(',')
    if (!seen.has(key)) {
      seen.add(key)
      out.push(key)
    }
  }
  return out.sort()
}

const normalise = combos => combos.map(combo => [...combo].sort((a, b) => a - b).join(',')).sort()

test('preset cases match the subset oracle exactly, with no duplicate combinations', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(`${JSON.stringify(preset.candidates)}, ${preset.target}`))
    const keys = normalise(run.result)
    assert.deepEqual(keys, oracle(preset.candidates, preset.target), preset.label)
    assert.equal(new Set(keys).size, keys.length, `${preset.label} has duplicates`)
  }
})

test('random small multisets agree with the oracle', () => {
  let seed = 7
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  for (let trial = 0; trial < 60; trial++) {
    const size = 1 + Math.floor(next() * 8)
    const candidates = Array.from({ length: size }, () => 1 + Math.floor(next() * 6))
    const target = 1 + Math.floor(next() * 14)
    const run = buildTrace(parseInput(`${JSON.stringify(candidates)}, ${target}`))
    assert.deepEqual(normalise(run.result), oracle(candidates, target), `${candidates} target ${target}`)
  }
})

test('rejects inputs outside the official limits', () => {
  assert.throws(() => parseInput('[0,1], 2'), /1 to 50/)
  assert.throws(() => parseInput('[1,2], 31'), /1 to 30/)
  assert.throws(() => parseInput('[], 3'), /between 1 and 100/)
})

test('frames name known phases and existing pseudocode lines, and record each result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${JSON.stringify(preset.candidates)}, ${preset.target}`)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.res, run.result)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.res.length <= run.result.length, `frame ${index} shows a later result`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[2,2,3,3], 6')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the presets', () => {
  const cases = presets.map(preset => ({ candidates: preset.candidates, target: preset.target }))
  const script = `${python}\nimport json,sys\nprint(json.dumps([combination_sum2(c['candidates'], c['target']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => {
    assert.deepEqual(normalise(results[index]), oracle(c.candidates, c.target), `case ${index}`)
  })
})
