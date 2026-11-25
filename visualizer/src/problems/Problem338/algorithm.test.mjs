import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { parseInput, buildTrace, countBits, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const HAS_PYTHON = spawnSync('python3', ['--version']).status === 0

// Independent oracle: count the '1' characters in each index's binary string.
function oracle(n) {
  return Array.from({ length: n + 1 }, (_, i) => i.toString(2).split('').filter(bit => bit === '1').length)
}

test('solver matches the binary-string oracle for n up to 300', () => {
  for (let n = 0; n <= 300; n++) assert.deepEqual(countBits(n), oracle(n), `n=${n}`)
})

test('trace result matches the oracle across the visual range', () => {
  for (let n = 0; n <= VISUAL_LIMIT; n++) assert.deepEqual(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
})

test('parseInput rejects invalid text and values above the visual limit', () => {
  assert.throws(() => parseInput('-1'), /non-negative/)
  assert.throws(() => parseInput('2.5'), /non-negative/)
  assert.throws(() => parseInput(String(VISUAL_LIMIT + 1)), /Visual limit/)
})

test('frames name known phases and existing lines, and the last frame is complete', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 5, 16, 37]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.deepEqual(run.frames.at(-1).dp, oracle(n), `n=${n}`)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', { skip: !HAS_PYTHON }, () => {
  const inputs = [0, 1, 2, 15, 16, 37, 100]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): count_bits(n) for n in json.loads(sys.argv[1])}))`
  const results = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' }))
  for (const n of inputs) assert.deepEqual(results[String(n)], oracle(n), `n=${n}`)
})
