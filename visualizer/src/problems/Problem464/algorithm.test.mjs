import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT_NUMBERS } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: plain minimax over arrays of remaining numbers, with no memo and no bitmask.
// Outcomes are 'win', 'loss' or 'draw'. If every number is used without reaching the target, nobody
// wins, so that position is a draw and the first player does not force a win.
function oracle(maxChoosable, desiredTotal) {
  if (desiredTotal <= 0) return true
  const outcome = (remaining, total) => {
    if (remaining.length === 0) return 'draw'
    let sawDraw = false
    for (const n of remaining) {
      if (total + n >= desiredTotal) return 'win'
      const reply = outcome(remaining.filter(value => value !== n), total + n)
      if (reply === 'loss') return 'win'
      if (reply === 'draw') sawDraw = true
    }
    return sawDraw ? 'draw' : 'loss'
  }
  return outcome(Array.from({ length: maxChoosable }, (_, index) => index + 1), 0) === 'win'
}

const presets = [[8, 22], [7, 6], [6, 23], [5, 0], [1, 1], [4, 10], [5, 15], [6, 21], [7, 28], [8, 36]]
const sampled = []
for (let m = 1; m <= 7; m++) {
  for (let d = 0; d <= m * (m + 1) / 2 + 1; d++) sampled.push([m, d])
}

test('trace result matches the unmemoised minimax oracle for small and boundary states', () => {
  for (const [m, d] of [...presets, ...sampled]) {
    const run = buildTrace(parseInput(`${m}, ${d}`))
    assert.equal(run.result, oracle(m, d), `maxChoosable=${m} desiredTotal=${d}`)
  }
})

test('rejects values outside the official ranges', () => {
  assert.throws(() => parseInput('0, 5'), /between 1 and 20/)
  assert.throws(() => parseInput('21, 5'), /between 1 and 20/)
  assert.throws(() => parseInput('5, 301'), /between 0 and 300/)
  assert.throws(() => parseInput('5'), /for example/)
})

test('the visual limit is labelled and applies only to the search trace', () => {
  assert.throws(() => buildTrace({ maxChoosable: VISUAL_LIMIT_NUMBERS + 1, desiredTotal: 20 }), /Visual limit/)
  // Early returns need no search, so they are not limited.
  assert.equal(buildTrace({ maxChoosable: 20, desiredTotal: 0 }).result, true)
  assert.equal(buildTrace({ maxChoosable: 20, desiredTotal: 300 }).result, false)
})

test('frames name known phases and existing pseudocode lines, and end on the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [m, d] of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ maxChoosable: m, desiredTotal: d }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.outcome, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ maxChoosable: 8, desiredTotal: 22 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('memo snapshots never shrink and each frame stores its own copy', () => {
  const run = buildTrace({ maxChoosable: 8, desiredTotal: 22 })
  let previous = 0
  run.frames.forEach((frame, index) => {
    assert.ok(frame.memo.length >= previous, `frame ${index}`)
    previous = frame.memo.length
  })
  assert.notEqual(run.frames[0].memo, run.frames.at(-1).memo)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...presets, ...sampled.slice(0, 80)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_i_win(m, d) for m, d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach(([m, d], index) => assert.equal(results[index], oracle(m, d), `maxChoosable=${m} desiredTotal=${d}`))
})
