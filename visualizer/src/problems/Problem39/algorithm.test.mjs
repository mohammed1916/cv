import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/combination-sum.js'

// Independent oracle: enumerate how many times each sorted candidate is used,
// then keep the count vectors whose weighted sum equals the target.
function oracle(candidates, target) {
  const sorted = [...candidates].sort((a, b) => a - b)
  const out = []
  function counts(k, remaining, combo) {
    if (k === sorted.length) {
      if (remaining === 0) out.push([...combo])
      return
    }
    for (let c = 0; c * sorted[k] <= remaining; c++) {
      counts(k + 1, remaining - c * sorted[k], [...combo, ...Array(c).fill(sorted[k])])
    }
  }
  counts(0, target, [])
  return out
}

const normalise = combos => combos.map(combo => [...combo].sort((a, b) => a - b).join(',')).sort()

test('preset cases match the count-vector oracle as unordered sets', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(`${JSON.stringify(preset.candidates)}, ${preset.target}`))
    assert.deepEqual(normalise(run.result), normalise(oracle(preset.candidates, preset.target)), preset.label)
    assert.equal(new Set(normalise(run.result)).size, run.result.length, `${preset.label} has duplicates`)
  }
})

test('small exhaustive cases agree with the oracle', () => {
  const sets = [[2, 3], [2, 3, 5], [3, 4, 7], [2, 5, 9, 11]]
  for (const candidates of sets) {
    for (let target = 1; target <= 24; target++) {
      const run = buildTrace(parseInput(`${JSON.stringify(candidates)}, ${target}`))
      assert.deepEqual(normalise(run.result), normalise(oracle(candidates, target)), `${candidates} target ${target}`)
    }
  }
})

test('rejects inputs outside the official alphabet and size', () => {
  assert.throws(() => parseInput('[1,2], 5'), /2 to 40/)
  assert.throws(() => parseInput('[2,2,3], 5'), /distinct/)
  assert.throws(() => parseInput('[2,3], 41'), /1 to 40/)
  assert.throws(() => parseInput('[], 5'), /between 1 and 30/)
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
  const used = new Set(buildTrace(parseInput('[2,3,5], 8')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the presets', () => {
  const cases = presets.map(preset => ({ candidates: preset.candidates, target: preset.target }))
  const script = `${python}\nimport json,sys\nprint(json.dumps([combination_sum(c['candidates'], c['target']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => {
    assert.deepEqual(normalise(results[index]), normalise(oracle(c.candidates, c.target)), `case ${index}`)
  })
})
