import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: BigInt arithmetic on the decimal strings, then back to digits (most significant first).
function oracle(l1, l2) {
  return (BigInt(l1.join('')) + BigInt(l2.join(''))).toString().split('').map(Number)
}

// Deterministic generator of valid digit lists (no leading zeros, 1..12 digits each).
function samples(count, seed) {
  let state = seed
  const rand = m => { state = (state * 1103515245 + 12345) % 2147483648; return state % m }
  const number = () => {
    const len = 1 + rand(12)
    const digits = [1 + rand(9)]
    for (let i = 1; i < len; i++) digits.push(rand(10))
    return digits
  }
  return Array.from({ length: count }, () => ({ l1: number(), l2: number() }))
}

test('digit result matches the BigInt oracle on presets, carry chains and generated numbers', () => {
  const presets = [
    { l1: [7, 9, 9, 4, 8, 6, 2], l2: [8, 6, 5, 9] },
    { l1: [9, 9, 9, 9, 9], l2: [1] },
    { l1: [0], l2: [4, 8, 3, 2] },
    { l1: [0], l2: [0] },
    { l1: [1, 2, 3, 1], l2: [2, 1, 2, 2] },
  ]
  for (const input of [...presets, ...samples(300, 21)]) {
    const run = buildTrace(parseInput(input))
    assert.deepEqual(run.result, oracle(input.l1, input.l2), JSON.stringify(input))
  }
})

test('rejects invalid digits, empty lists, and leading zeros', () => {
  assert.throws(() => parseInput({ l1: [10], l2: [1] }), /0 to 9/)
  assert.throws(() => parseInput({ l1: [], l2: [1] }), /between 1 and 100/)
  assert.throws(() => parseInput({ l1: [0, 1], l2: [1] }), /leading zeros/)
})

test('frames name known phases and existing lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ l1: [9, 9, 9, 9, 9], l2: [1] }))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).result, run.result)
  assert.deepEqual(run.frames.at(-1).result, [1, 0, 0, 0, 0, 0])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ l1: [7, 9, 9], l2: [8, 6] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and generated numbers', () => {
  const inputs = [{ l1: [0], l2: [0] }, { l1: [9, 9, 9, 9, 9], l2: [1] }, { l1: [7, 9, 9, 4, 8, 6, 2], l2: [8, 6, 5, 9] }, ...samples(60, 8)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([add_two_numbers(d['l1'], d['l2']) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => assert.deepEqual(results[index], oracle(input.l1, input.l2), JSON.stringify(input)))
})
