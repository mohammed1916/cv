import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--875.js'

// Independent oracle: try every speed from 1 upward and return the first one that finishes in time.
function oracle({ piles, h }) {
  for (let speed = 1; speed <= Math.max(...piles); speed++) {
    const hours = piles.reduce((sum, pile) => sum + Math.ceil(pile / speed), 0)
    if (hours <= h) return speed
  }
  return Math.max(...piles)
}

function lcg(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

function randomInput(seed) {
  const rand = lcg(seed)
  const count = 1 + Math.floor(rand() * 6)
  const piles = Array.from({ length: count }, () => 1 + Math.floor(rand() * 30))
  const h = count + Math.floor(rand() * 40)
  return { piles, h }
}

test('random inputs and the authored presets match the linear-scan oracle', () => {
  for (let seed = 1; seed <= 120; seed++) {
    const parsed = parseInput(JSON.stringify(randomInput(seed)))
    assert.equal(buildTrace(parsed).result, oracle(parsed), `seed=${seed}`)
  }
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify(preset.input))
    assert.equal(buildTrace(parsed).result, oracle(parsed), preset.label)
  }
})

test('boundary cases: one pile at one hour per pile, and one pile over many hours', () => {
  assert.equal(buildTrace(parseInput('{"piles":[4,7,9],"h":3}')).result, 9)
  assert.equal(buildTrace(parseInput('{"piles":[173],"h":19}')).result, 10)
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('{"piles":[],"h":1}'), /1 to 10000/)
  assert.throws(() => parseInput('{"piles":[3,4],"h":1}'), /from 2 to/)
  assert.throws(() => parseInput('{"piles":[0],"h":1}'), /integer from 1/)
  assert.throws(() => parseInput('[1,2]'), /piles and h/)
})

test('frames use known phases and pseudocode lines, and the search range only narrows', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const parsed = parseInput(JSON.stringify(presets[0].input))
  const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
  assert.equal(run.frames.at(-1).phase, 'done')
  let previous = null
  for (const frame of run.frames) {
    if (frame.phase === 'search' && previous) {
      assert.ok(frame.lo >= previous.lo && frame.hi <= previous.hi, 'range widened')
    }
    if (frame.phase === 'search') previous = frame
  }
})

test('every pseudocode line highlighted by a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0].input))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random inputs', () => {
  const cases = [...presets.map(p => ({ piles: p.piles, h: p.h })), ...Array.from({ length: 40 }, (_, i) => randomInput(i + 1))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([min_eating_speed(c['piles'], c['h']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c), `case ${index}`))
})
