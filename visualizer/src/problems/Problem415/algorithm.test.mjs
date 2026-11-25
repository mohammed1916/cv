import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solve, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--415.js'

// Independent oracle: arbitrary-precision integer addition.
function oracle(num1, num2) {
  return (BigInt(num1) + BigInt(num2)).toString()
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomNumber(random, maxLength) {
  const length = 1 + Math.floor(random() * maxLength)
  let digits = String(1 + Math.floor(random() * 9))
  for (let k = 1; k < length; k++) digits += String(Math.floor(random() * 10))
  return digits
}

test('solver and trace match BigInt addition on random numbers of different lengths', () => {
  const random = seeded(415)
  for (let trial = 0; trial < 400; trial++) {
    const pair = [randomNumber(random, 14), randomNumber(random, 14)]
    assert.equal(solve(...pair), oracle(...pair), `solve ${pair}`)
    assert.equal(buildTrace(pair).result, oracle(...pair), `trace ${pair}`)
  }
})

test('carry chains, zero and unequal lengths match the oracle', () => {
  const pairs = [['0', '0'], ['0', '918273'], ['9999', '999'], ['9', '9'], ['83017', '6'], ['70839', '4067'], ['52741', '1']]
  for (const pair of pairs) assert.equal(buildTrace(pair).result, oracle(...pair), `pair ${pair}`)
})

test('authored presets agree with the oracle and produce valid workspace runs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const pair = parseInput(JSON.stringify([preset.num1, preset.num2]))
    const run = assertWorkspaceRun(algorithm, buildTrace(pair))
    assert.equal(run.result, oracle(preset.num1, preset.num2), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('parseInput rejects malformed numbers and official-constraint violations', () => {
  assert.throws(() => parseInput('["12a","3"]'), /only the digits/)
  assert.throws(() => parseInput('["012","3"]'), /leading zeros/)
  assert.throws(() => parseInput('["1"]'), /two digit strings/)
  assert.throws(() => parseInput('[1,2]'), /two digit strings/)
  assert.throws(() => parseInput(JSON.stringify(['', '1'])), /between 1 and 10000/)
  assert.throws(() => parseInput(JSON.stringify(['1'.repeat(10001), '1'])), /between 1 and 10000/)
})

test('every frame names a known phase and an existing pseudocode line', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const pair of [['0', '0'], ['9', '1'], ['999', '9']]) {
    assertWorkspaceRun(algorithm, buildTrace(pair))
  }
  const used = new Set(buildTrace(['12', '34']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing Python map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [['0', '0'], ['11', '123'], ['456', '77'], ['9999', '999'], ['70839', '4067']]
  const script = `${python}\nimport json,sys\nprint(json.dumps([add_strings(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(([a, b]) => oracle(a, b)))
})
