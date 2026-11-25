import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the built-in radix formatter, applied to the absolute value and signed afterwards.
function oracle(num) {
  return num < 0 ? `-${Math.abs(num).toString(7)}` : num.toString(7)
}

const BOUNDARY = [0, 1, 6, 7, 48, 49, -1, -7, -49, 2358, -782, 2401, 10000000, -10000000]

test('every integer in a small window and the boundary values match the radix oracle', () => {
  for (let num = -2000; num <= 2000; num += 1) {
    assert.equal(buildTrace(parseInput(String(num))).result, oracle(num), `num=${num}`)
  }
  for (const num of BOUNDARY) {
    assert.equal(buildTrace(parseInput(String(num))).result, oracle(num), `num=${num}`)
  }
})

test('rejects non-integers and official constraint violations', () => {
  assert.throws(() => parseInput('1.5'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.throws(() => parseInput('10000001'), /10\^7/)
  assert.throws(() => parseInput('-10000001'), /10\^7/)
})

test('frames name known phases and existing pseudocode lines, with a final frame equal to the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const num of BOUNDARY) {
    const run = assertWorkspaceRun(algorithm, buildTrace(num))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(-782).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the radix oracle', () => {
  const inputs = [...BOUNDARY, ...Array.from({ length: 200 }, (_, k) => k * 3517 - 350000)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([convert_to_base7(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((num, index) => assert.equal(results[index], oracle(num), `num=${num}`))
})
