import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--405.js'

// Independent oracle: BigInt modulo 2^32 gives the unsigned 32-bit value, then base-16 text.
function oracle(num) {
  return BigInt.asUintN(32, BigInt(num)).toString(16)
}

function makeRng(seed) {
  let state = seed >>> 0
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32
}

test('presets agree with the BigInt oracle', () => {
  for (const preset of presets) {
    assert.equal(buildTrace(parseInput(String(preset.num))).result, oracle(preset.num), preset.label)
  }
})

test('boundaries and small values agree with the oracle', () => {
  const values = [0, 1, -1, 9, 10, 15, 16, -16, 255, -256, 2 ** 31 - 1, -(2 ** 31), -(2 ** 31) + 1]
  for (const value of values) {
    assert.equal(buildTrace(parseInput(String(value))).result, oracle(value), String(value))
  }
})

test('random 32-bit values agree with the oracle', () => {
  const rand = makeRng(405)
  for (let trial = 0; trial < 500; trial++) {
    const value = Math.floor(rand() * 2 ** 32) - 2 ** 31
    assert.equal(buildTrace(parseInput(String(value))).result, oracle(value), String(value))
  }
})

test('rejects non-integers and values outside the signed 32-bit range', () => {
  assert.throws(() => parseInput('1.5'), /whole number/)
  assert.throws(() => parseInput(''), /whole number/)
  assert.throws(() => parseInput('2147483648'), /between/)
  assert.throws(() => parseInput('-2147483649'), /between/)
})

test('frames name known phases and pseudocode lines; each digit frame shows the nibble it takes', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const value of [0, -482, -(2 ** 31), 731045]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(value))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).out.join('') || '0', run.result)
    run.frames.filter(frame => frame.phase === 'digit').forEach(frame => {
      assert.equal(frame.digit, '0123456789abcdef'[frame.value % 16])
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(-482).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [0, 1, 26, -1, -482, 731045, 2 ** 31 - 1, -(2 ** 31)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([to_hex(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((value, i) => assert.equal(results[i], oracle(value), String(value)))
})
