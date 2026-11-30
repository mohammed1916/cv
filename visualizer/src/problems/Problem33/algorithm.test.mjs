import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a linear scan. It does not use the sorted-half reasoning under test.
function oracle(nums, target) {
  return nums.indexOf(target)
}

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
const json = (nums, target) => JSON.stringify({ nums, target })

// Every rotation of a sorted distinct array, with targets inside, between and outside the values.
function rotatedCases() {
  const cases = []
  for (let size = 1; size <= 7; size++) {
    const base = Array.from({ length: size }, (_, k) => k * 3 - 5)
    for (let rotation = 0; rotation < size; rotation++) {
      const nums = [...base.slice(rotation), ...base.slice(0, rotation)]
      for (let target = -8; target <= 3 * size; target++) cases.push({ nums, target })
    }
  }
  return cases
}

test('every rotation of small sorted arrays with every target matches the linear oracle', () => {
  for (const { nums, target } of rotatedCases()) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(json(nums, target))))
    assert.equal(run.result, oracle(nums, target), `nums=${JSON.stringify(nums)} target=${target}`)
    const last = run.frames.at(-1)
    assert.ok(last.phase === 'found' || last.phase === 'not_found', `last phase ${last.phase}`)
    assert.equal(last.result, run.result)
  }
})

test('frames keep the search window inside the array', () => {
  const nums = [4, 5, 6, 7, 0, 1, 2]
  const run = buildTrace(parseInput(json(nums, 0)))
  assert.equal(run.result, 4)
  for (const frame of run.frames) {
    assert.ok(frame.lo >= 0 && frame.hi < nums.length, 'window stays in range')
  }
})

test('named frames carry the half and range decisions', () => {
  const run = buildTrace(parseInput(json([5, 6, 1, 2, 3, 4], 4)))
  const halves = run.frames.map(frame => frame.half).filter(Boolean)
  assert.ok(halves.includes('left') && halves.includes('right'))
  assert.ok(run.frames.some(frame => frame.phase === 'move_lo' || frame.phase === 'move_hi'))
})

test('rejects invalid input and the visual limit is labelled', () => {
  assert.throws(() => parseInput(json([], 1)), /1 to 5000/)
  assert.throws(() => parseInput(json([1, 1], 1)), /distinct/)
  assert.throws(() => parseInput(json([1.5], 1)), /integer/)
  assert.throws(() => parseInput(json([1], 10001)), /target/)
  assert.throws(() => parseInput(json(Array.from({ length: 15 }, (_, k) => k), 1)), /Visual limit/)
  assert.throws(() => parseInput('[1,2]'), /object/)
})

test('a short unrotated and rotated array follows the same contract', () => {
  const nums = [3, 4, 5, 1, 2]
  assert.equal(buildTrace(parseInput(json(nums, 2))).result, oracle(nums, 2))
})

test('Python solution agrees with the oracle on rotated cases', () => {
  const cases = rotatedCases().slice(0, 400)
  const probe = 'import json,sys\np=json.load(sys.stdin)\nexec(p["source"])\nprint(json.dumps([search(c["nums"], c["target"]) for c in p["cases"]]))'
  const result = spawnSync(process.env.PYTHON || 'python3', ['-c', probe], {
    input: JSON.stringify({ source: python, cases }), encoding: 'utf8',
  })
  if (result.error?.code === 'ENOENT') return // python3 is unavailable on this machine
  assert.equal(result.status, 0, result.stderr || result.error?.message)
  assert.deepEqual(JSON.parse(result.stdout), cases.map(({ nums, target }) => oracle(nums, target)))
})

test('each step explains itself with its own window and values', () => {
  const run = buildTrace(parseInput(json([4, 5, 6, 7, 0, 1, 2], 0)))
  const checks = run.frames.filter(frame => frame.phase === 'check_loop').map(frame => frame.why)
  assert.equal(new Set(checks).size, checks.length)
  const mids = run.frames.filter(frame => frame.phase === 'calc_mid').map(frame => frame.why)
  assert.equal(new Set(mids).size, mids.length)
})

