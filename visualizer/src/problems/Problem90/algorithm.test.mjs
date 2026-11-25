import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: every bitmask picks a subset; distinct subsets are kept by their sorted content.
function oracleKeys(nums) {
  const keys = new Set()
  for (let mask = 0; mask < 1 << nums.length; mask++) {
    const subset = nums.filter((_, index) => (mask >> index) & 1).sort((a, b) => a - b)
    keys.add(JSON.stringify(subset))
  }
  return [...keys].sort()
}

const keysOf = subsets => subsets.map(subset => JSON.stringify([...subset].sort((a, b) => a - b))).sort()

function allLists(maxLength, values) {
  const out = [[]]
  let frontier = [[]]
  for (let length = 1; length <= maxLength; length++) {
    frontier = frontier.flatMap(prefix => values.map(value => [...prefix, value]))
    out.push(...frontier)
  }
  return out
}

test('every list of up to five values from {-1,0,1,2} yields exactly the distinct subsets', () => {
  for (const nums of allLists(5, [-1, 0, 1, 2])) {
    // The solver itself has no size limit; parseInput enforces the official range separately.
    const run = buildTrace(nums)
    assert.deepEqual(keysOf(run.result), oracleKeys(nums), `nums=${JSON.stringify(nums)}`)
    assert.equal(new Set(keysOf(run.result)).size, run.result.length, `duplicate subset for ${JSON.stringify(nums)}`)
  }
})

test('rejects input outside the official constraints and labels the visual limit', () => {
  assert.throws(() => parseInput('[]'), /1 to 10/)
  assert.throws(() => parseInput('[11]'), /-10 to 10/)
  assert.throws(() => parseInput('[1.5]'), /-10 to 10/)
  assert.throws(() => parseInput('{"nums":[1]}'), /JSON array/)
  assert.throws(() => parseInput('[1,2,3,4,5,6,7,8,9]'), /Visual limit/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[2, 2, 5, 5, 8], [6, 6, 6, 6], [3, 7, 11], [9], [-4, 1, 6]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.res, run.result)
    assert.deepEqual(keysOf(run.result), oracleKeys(nums))
  }
})

test('every pseudocode line used in a frame has a non-blank Python line', () => {
  const pythonLines = python.split('\n')
  const used = new Set(buildTrace([1, 2, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) {
    const target = pythonLineMap[line]
    assert.ok(target, `missing map for line ${line}`)
    assert.ok(pythonLines[target - 1]?.trim(), `python line ${target} is blank`)
  }
})

test('Python solution agrees with the oracle on the walkthrough presets and exhaustive small lists', () => {
  const cases = [[2, 2, 5, 5, 8], [6, 6, 6, 6], [3, 7, 11], [9], []]
  cases.push(...allLists(4, [-1, 0, 1, 2]).filter(list => list.length > 0))
  const script = `${python}
import json, sys
print(json.dumps([subsets_with_dup(list(case)) for case in json.loads(sys.argv[1])]))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  cases.forEach((nums, index) => assert.deepEqual(keysOf(results[index]), oracleKeys(nums), `nums=${JSON.stringify(nums)}`))
})
