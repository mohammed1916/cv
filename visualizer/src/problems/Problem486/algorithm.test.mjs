import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: explicit turn-by-turn minimax that tracks both players' scores.
// It does not use the score-difference recurrence or any memo table.
function finalScores(nums, l, r, turn, scores) {
  if (l > r) return scores
  let best = null
  for (const [value, nl, nr] of [[nums[l], l + 1, r], [nums[r], l, r - 1]]) {
    const next = [...scores]
    next[turn] += value
    const final = finalScores(nums, nl, nr, 1 - turn, next)
    if (best === null || final[turn] - final[1 - turn] > best[turn] - best[1 - turn]) best = final
  }
  return best
}

function oracle(nums) {
  const [player1, player2] = finalScores(nums, 0, nums.length - 1, 0, [0, 0])
  return player1 >= player2
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state
  }
}

test('random arrays up to eight numbers match the explicit minimax oracle', () => {
  const next = lcg(486)
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + (next() % 8)
    const nums = Array.from({ length }, () => next() % 21)
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('named boundary cases match the oracle', () => {
  const cases = [[13], [6, 6, 6, 6], [2, 19, 4], [1, 5, 233, 7], [0, 0], [0, 7], [5, 12, 3, 8, 7, 9]]
  for (const nums of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('rejects inputs outside the official shape and value range', () => {
  assert.throws(() => parseInput('[]'), /between 1 and 20/)
  assert.throws(() => parseInput('[1,-2]'), /0 to 10\^7/)
  assert.throws(() => parseInput('[1.5]'), /0 to 10\^7/)
  assert.throws(() => parseInput('{"nums":[1]}'), /must be an array/)
  assert.throws(() => parseInput('[' + Array(21).fill(1).join(',') + ']'), /between 1 and 20/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and snapshots never see later memo entries', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[13], [8, 3, 15, 6, 2, 11, 4], [5, 12, 3, 8, 7, 9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.winner, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.memo.length >= previous, 'memo never shrinks across frames')
      previous = frame.memo.length
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([8, 3, 15, 6]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the same random and named inputs', () => {
  const next = lcg(4860)
  const inputs = [[13], [6, 6, 6, 6], [2, 19, 4], [0, 7]]
  for (let trial = 0; trial < 60; trial++) {
    const length = 1 + (next() % 8)
    inputs.push(Array.from({ length }, () => next() % 21))
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([predict_the_winner(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
