import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the closed form i XOR (i >> 1) over every index.
function oracle(n) {
  return Array.from({ length: 1 << n }, (_, i) => i ^ (i >> 1))
}

const oneBitApart = (a, b) => { const diff = a ^ b; return diff !== 0 && (diff & (diff - 1)) === 0 }

test('the reflection solver equals the closed form for every n from 0 to 8', () => {
  for (let n = 0; n <= 8; n++) {
    assert.deepEqual(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('each neighbour differs by exactly one bit, and the codes are all n-bit values exactly once', () => {
  for (let n = 1; n <= 8; n++) {
    const { result } = buildTrace(n)
    for (let index = 1; index < result.length; index++) {
      assert.ok(oneBitApart(result[index - 1], result[index]), `n=${n} index=${index}`)
    }
    assert.deepEqual([...result].sort((a, b) => a - b), Array.from({ length: 1 << n }, (_, i) => i))
  }
})

test('rejects input outside the official range and labels the visual limit', () => {
  assert.throws(() => parseInput('0'), /1 to 16/)
  assert.throws(() => parseInput('17'), /1 to 16/)
  assert.throws(() => parseInput('-1'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.throws(() => parseInput('9'), /Visual limit/)
  assert.equal(parseInput(' 3 '), 3)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 2, 3, 4]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a non-blank Python line', () => {
  const pythonLines = python.split('\n')
  const used = new Set(buildTrace(3).frames.map(frame => frame.activeLine))
  for (const line of used) {
    const target = pythonLineMap[line]
    assert.ok(target, `missing map for line ${line}`)
    assert.ok(pythonLines[target - 1]?.trim(), `python line ${target} is blank`)
  }
})

test('Python solution agrees with the closed form for n from 0 to 8', () => {
  const script = `${python}
import json, sys
print(json.dumps({str(n): gray_code(n) for n in range(9)}))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-I', '-c', script], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  for (let n = 0; n <= 8; n++) assert.deepEqual(results[String(n)], oracle(n), `n=${n}`)
})
