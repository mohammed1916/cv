import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: mark every second covered by any attack window [t, t + duration), then count marks.
function oracle(timeSeries, duration) {
  const poisoned = new Set()
  for (const t of timeSeries) {
    for (let second = t; second < t + duration; second++) poisoned.add(second)
  }
  return poisoned.size
}

function seededCases(seed, count, maxAttacks, maxTime, maxDuration) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
  const cases = []
  for (let k = 0; k < count; k++) {
    const length = 1 + Math.floor(next() * maxAttacks)
    const timeSeries = Array.from({ length }, () => Math.floor(next() * maxTime)).sort((a, b) => a - b)
    cases.push({ timeSeries, duration: Math.floor(next() * (maxDuration + 1)) })
  }
  return cases
}

test('authored presets match the set-of-seconds oracle', () => {
  const presets = [
    { timeSeries: [2, 4, 5, 11, 14, 15, 22], duration: 4 },
    { timeSeries: [1, 5, 9], duration: 4 },
    { timeSeries: [7], duration: 6 },
    { timeSeries: [3, 8, 12], duration: 0 },
  ]
  for (const preset of presets) {
    assert.equal(buildTrace(preset).result, oracle(preset.timeSeries, preset.duration), JSON.stringify(preset))
  }
})

test('random sorted cases, including repeated times and zero duration, agree with the oracle', () => {
  for (const { timeSeries, duration } of seededCases(3, 300, VISUAL_LIMIT, 60, 12)) {
    assert.equal(buildTrace({ timeSeries, duration }).result, oracle(timeSeries, duration), `${JSON.stringify(timeSeries)} ${duration}`)
  }
})

test('parser enforces sorted order and official bounds', () => {
  assert.deepEqual(parseInput('{"timeSeries":[1,4],"duration":2}'), { timeSeries: [1, 4], duration: 2 })
  assert.throws(() => parseInput('{"timeSeries":[],"duration":2}'), /between 1 and 10,000/)
  assert.throws(() => parseInput('{"timeSeries":[4,1],"duration":2}'), /non-decreasing/)
  assert.throws(() => parseInput('{"timeSeries":[-1],"duration":2}'), /between 0 and 10,000,000/)
  assert.throws(() => parseInput('{"timeSeries":[1],"duration":-1}'), /duration must be/)
  assert.throws(() => buildTrace({ timeSeries: Array.from({ length: VISUAL_LIMIT + 1 }, (_, i) => i), duration: 1 }), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ timeSeries: [1, 4], duration: 2 }, { timeSeries: [2, 4, 5, 11, 14, 15, 22], duration: 4 }, { timeSeries: [1], duration: 3 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.total, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ timeSeries: [1, 2, 9], duration: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random cases', () => {
  const cases = [
    { timeSeries: [2, 4, 5, 11, 14, 15, 22], duration: 4 },
    { timeSeries: [1, 5, 9], duration: 4 },
    { timeSeries: [7], duration: 6 },
    { timeSeries: [3, 8, 12], duration: 0 },
    ...seededCases(23, 80, 40, 200, 30),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_poisoned_duration(c['timeSeries'], c['duration']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.timeSeries, c.duration), JSON.stringify(c)))
})
