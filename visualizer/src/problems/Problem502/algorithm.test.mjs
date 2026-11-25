import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, code, python, pythonLineMap, parseInput, buildTrace } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/ipo.js'

// Independent oracle: exhaustive search over every ordered choice of up to k distinct projects.
// Each project must be affordable at the moment it is chosen; the best final capital is returned.
function oracle({ k, w, profits, capital }) {
  const n = profits.length
  function best(capitalNow, used, roundsLeft) {
    let answer = capitalNow
    if (roundsLeft === 0) return answer
    for (let j = 0; j < n; j++) {
      if (used & (1 << j)) continue
      if (capital[j] > capitalNow) continue
      answer = Math.max(answer, best(capitalNow + profits[j], used | (1 << j), roundsLeft - 1))
    }
    return answer
  }
  return best(w, 0, k)
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomCase(random) {
  const n = 1 + Math.floor(random() * 6)
  const profits = Array.from({ length: n }, () => Math.floor(random() * 11))
  const capital = Array.from({ length: n }, () => Math.floor(random() * 11))
  return { k: Math.floor(random() * 5), w: Math.floor(random() * 11), profits, capital }
}

test('authored presets match the exhaustive oracle', () => {
  for (const preset of presets) {
    const input = { k: preset.k, w: preset.w, profits: preset.profits, capital: preset.capital }
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input), preset.label)
  }
})

test('random small instances match the exhaustive oracle', () => {
  const random = seeded(502)
  for (let trial = 0; trial < 300; trial++) {
    const input = randomCase(random)
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input), JSON.stringify(input))
  }
})

test('rejects missing fields, mismatched lengths and out-of-range values', () => {
  assert.throws(() => parseInput('nope'), /JSON object/)
  assert.throws(() => parseInput('{"k":-1,"w":0,"profits":[1],"capital":[0]}'), /k must be/)
  assert.throws(() => parseInput('{"k":1,"w":-5,"profits":[1],"capital":[0]}'), /w must be/)
  assert.throws(() => parseInput('{"k":1,"w":0,"profits":[1,2],"capital":[0]}'), /same length/)
  assert.throws(() => parseInput('{"k":1,"w":0,"profits":[],"capital":[]}'), /between 1 and 10\^5/)
  assert.throws(() => parseInput('{"k":1,"w":0,"profits":[10001],"capital":[0]}'), /profits\[0\]/)
  assert.throws(() => parseInput('{"k":1,"w":0,"profits":[1],"capital":[1000000001]}'), /capital\[0\]/)
})

test('every frame uses a known phase, a real pseudocode line, and never shrinks the capital', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const input = { k: preset.k, w: preset.w, profits: preset.profits, capital: preset.capital }
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).w, run.result)
    let previous = -Infinity
    for (const frame of run.frames) {
      assert.ok(frame.w >= previous, 'capital never decreases')
      previous = frame.w
    }
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const preset = presets[0]
  const used = new Set(buildTrace(parseInput(JSON.stringify({ k: preset.k, w: preset.w, profits: preset.profits, capital: preset.capital }))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random instances', () => {
  const random = seeded(9)
  const inputs = presets.map(preset => ({ k: preset.k, w: preset.w, profits: preset.profits, capital: preset.capital }))
  for (let trial = 0; trial < 60; trial++) inputs.push(randomCase(random))
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([find_maximized_capital(c['k'], c['w'], c['profits'], c['capital']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => assert.equal(results[index], oracle(input), JSON.stringify(input)))
})
