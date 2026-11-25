import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/multiply-strings.js'

// Independent oracle: arbitrary-precision multiplication with BigInt.
const oracle = (a, b) => (BigInt(a) * BigInt(b)).toString()

test('preset cases match the BigInt oracle', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(`${preset.num1}, ${preset.num2}`))
    assert.equal(run.result, oracle(preset.num1, preset.num2), preset.label)
  }
})

test('random digit strings, including carry chains and zeros, agree with the oracle', () => {
  let seed = 3
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  const digits = length => {
    let out = String(1 + Math.floor(next() * 9))
    for (let k = 1; k < length; k++) out += String(Math.floor(next() * 10))
    return out
  }
  for (let trial = 0; trial < 150; trial++) {
    const a = trial % 10 === 0 ? '0' : digits(1 + Math.floor(next() * 8))
    const b = digits(1 + Math.floor(next() * 8))
    const run = buildTrace(parseInput(`${a}, ${b}`))
    assert.equal(run.result, oracle(a, b), `${a} × ${b}`)
  }
  assert.equal(buildTrace(parseInput('999, 999')).result, '998001')
})

test('rejects inputs outside the official shape', () => {
  assert.throws(() => parseInput('12'), /two digit strings/)
  assert.throws(() => parseInput('01, 2'), /leading zeros/)
  assert.throws(() => parseInput(`${'1'.repeat(201)}, 2`), /1 and 200 digits/)
})

test('frames name known phases and existing pseudocode lines, and record the final string', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${preset.num1}, ${preset.num2}`)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.result, oracle(preset.num1, preset.num2))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('12, 34')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and boundary pairs', () => {
  const pairs = [...presets.map(p => [p.num1, p.num2]), ['0', '0'], ['1', '1'], ['10', '10'], ['9', '9']]
  const script = `${python}\nimport json,sys\nprint(json.dumps([multiply(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([a, b], index) => assert.equal(results[index], oracle(a, b), `${a} × ${b}`))
})
