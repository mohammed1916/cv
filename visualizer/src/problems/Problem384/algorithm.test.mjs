import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, mulberry32, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a shuffle must keep exactly the same multiset of values.
function sameMultiset(a, b) {
  return JSON.stringify([...a].sort((x, y) => x - y)) === JSON.stringify([...b].sort((x, y) => x - y))
}

test('every shuffle keeps the multiset of values, for a range of sizes and seeds', () => {
  for (let n = 0; n <= 12; n++) {
    const nums = Array.from({ length: n }, (_, k) => k * 7 - 20)
    for (let seed = 1; seed <= 25; seed++) {
      const run = buildTrace(nums, seed)
      assert.ok(sameMultiset(run.result, nums), `n=${n} seed=${seed}`)
    }
  }
})

test('j is always inside [0, i] and each swap is the one the frame describes', () => {
  const nums = [5, 9, 2, 7, 1, 8]
  const run = buildTrace(nums, 99)
  const selects = run.frames.filter(frame => frame.phase === 'select')
  assert.equal(selects.length, nums.length - 1)
  selects.forEach(frame => assert.ok(frame.j >= 0 && frame.j <= frame.i, `i=${frame.i} j=${frame.j}`))
  // Replay the swaps with a separate, simpler loop that uses the recorded j values.
  const replay = [...nums]
  selects.forEach(frame => { [replay[frame.i], replay[frame.j]] = [replay[frame.j], replay[frame.i]] })
  assert.deepEqual(replay, run.result)
})

test('the trace is a valid workspace run and finalised positions never change again', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[], [14], [-6, 0, 4, 11, 18], [12, 5, 19, 3, 8, 24, 7, 16]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums, 384))
    assert.equal(run.frames.at(-1).phase, 'complete')
    run.frames.forEach((frame, index) => {
      // Once a position is final (index >= lockedFrom), every later frame must hold the same value there.
      for (let k = frame.lockedFrom; k < frame.array.length; k++) {
        run.frames.slice(index).forEach(later => assert.equal(later.array[k], frame.array[k], `pos ${k} changed after frame ${index}`))
      }
    })
  }
})

test('seeded generator is deterministic and uniform over the 6 orderings of three values', () => {
  const counts = new Map()
  for (let seed = 1; seed <= 6000; seed++) {
    const key = buildTrace([1, 2, 3], seed).result.join(',')
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  assert.equal(counts.size, 6)
  for (const count of counts.values()) assert.ok(Math.abs(count - 1000) < 150, `count ${count}`)
  assert.deepEqual(buildTrace([1, 2, 3], 7).result, buildTrace([1, 2, 3], 7).result)
  assert.ok(typeof mulberry32(1)() === 'number')
})

test('parseInput enforces the official shape and reports bad input', () => {
  assert.deepEqual(parseInput('[12, 5, 19]'), [12, 5, 19])
  assert.throws(() => parseInput('[1,1]'), /distinct/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[1000001]'), /-1000000/)
  assert.throws(() => parseInput('[1,'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 51 }, (_, k) => k))), /at most 50/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([3, 1, 2], 5).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python shuffle, driven by the trace j values, reproduces the trace result', () => {
  const cases = [[], [7], [4, 9, 1], [12, 5, 19, 3, 8, 24, 7, 16]].map(nums => {
    const run = buildTrace(nums, 384)
    return { nums, js: run.frames.filter(frame => frame.phase === 'select').map(frame => frame.j), expected: run.result }
  })
  const script = `${python}
import json, sys
random = __import__('random')
cases = json.loads(sys.argv[1])
out = []
for case in cases:
    it = iter(case['js'])
    random.randint = lambda a, b: next(it)
    out.append(Solution(case['nums']).shuffle())
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  JSON.parse(out).forEach((result, index) => assert.deepEqual(result, cases[index].expected, `case ${index}`))
})
