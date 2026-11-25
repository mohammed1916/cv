import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: interleave by position (first value of each vector, then second, ...).
function oracle([v1, v2]) {
  const out = []
  for (let i = 0; i < Math.max(v1.length, v2.length); i++) {
    if (i < v1.length) out.push(v1[i])
    if (i < v2.length) out.push(v2[i])
  }
  return out
}

test('the trace output matches the position-interleaving oracle for presets and random vectors', () => {
  const presets = [[[3, 7, 11, 15, 19], [2, 6, 10]], [[], [4, 8, 12]], [[], []], [[5], [9]]]
  for (const input of presets) assert.deepEqual(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input))
  let seed = 281
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  for (let trial = 0; trial < 200; trial++) {
    const make = () => Array.from({ length: Math.floor(next() * 7) }, () => Math.floor(next() * 100))
    const input = [make(), make()]
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input), JSON.stringify(input))
  }
})

test('parseInput rejects malformed shapes and oversized input', () => {
  assert.throws(() => parseInput('[1,2]'), /exactly two arrays/)
  assert.throws(() => parseInput('[[1],[2],[3]]'), /exactly two arrays/)
  assert.throws(() => parseInput('[[1.5],[2]]'), /integer/)
  assert.throws(() => parseInput(JSON.stringify([Array(300).fill(1), Array(101).fill(1)])), /up to 400/)
})

test('frames name known phases and existing pseudocode lines; the final frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [[[], []], [[1], []], [[3, 7, 11, 15, 19], [2, 6, 10]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[1, 2], [3]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python iterator agrees with the oracle on presets and boundary vectors', () => {
  const inputs = [[[1, 2, 3], [4, 5]], [[], [4, 8, 12]], [[], []], [[5], [9]], [[1, 2, 3, 4], [5]]]
  const driver = [
    'import json,sys',
    'out = []',
    'for v1, v2 in json.loads(sys.argv[1]):',
    '    it = ZigzagIterator(v1, v2)',
    '    seq = []',
    '    while it.hasNext():',
    '        seq.append(it.next())',
    '    out.append(seq)',
    'print(json.dumps(out))',
  ].join('\n')
  let out
  try {
    out = execFileSync('python3', ['-c', `${python}\n${driver}`, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => assert.deepEqual(results[index], oracle(input), JSON.stringify(input)))
})
