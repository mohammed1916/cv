import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the file is consumed in order, so call i returns the next calls[i] characters.
function oracle(file, calls) {
  let pos = 0
  return calls.map(n => {
    const piece = file.slice(pos, pos + n)
    pos += piece.length
    return piece
  })
}

const SAMPLE_CASES = [
  ['lanterns_by_the_river', [3, 2, 6, 1, 9, 4]],
  ['cedar', [4, 4, 2]],
  ['pinewood', [0, 3, 0, 5]],
  ['', [1, 4]],
  ['x', [1]],
  ['tidewater', [10, 10, 10, 10, 10, 10, 10, 10]],
  ['abcdefghijklmnopqrstuvwxyzabcdefghijklmn', [3, 7, 2, 9, 1, 8, 4, 6]],
]

test('own sample runs match the sequential-slice oracle', () => {
  assert.deepEqual(buildTrace({ file: 'abcdefghij', calls: [3, 5, 2, 9] }).result, ['abc', 'defgh', 'ij', ''])
  assert.deepEqual(buildTrace({ file: 'hi', calls: [1, 5] }).result, ['h', 'i'])
  for (const [file, calls] of SAMPLE_CASES) {
    assert.deepEqual(buildTrace({ file, calls }).result, oracle(file, calls), `${file} ${calls}`)
  }
})

test('cached characters are reused when calls split a four-character chunk', () => {
  assert.deepEqual(buildTrace({ file: 'abcdefgh', calls: [1, 1, 1, 1, 1, 1, 1, 1] }).result, ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'])
  assert.deepEqual(buildTrace({ file: 'abcdefgh', calls: [2, 6] }).result, ['ab', 'cdefgh'])
})

test('random files and call sequences match the oracle', () => {
  let seed = 158
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  const alphabet = 'abcdefghijklmnopqrstuvwxyz_'
  for (let t = 0; t < 300; t++) {
    const file = Array.from({ length: rnd(41) }, () => alphabet[rnd(alphabet.length)]).join('')
    const calls = Array.from({ length: 1 + rnd(8) }, () => rnd(11))
    assert.deepEqual(buildTrace({ file, calls }).result, oracle(file, calls), `${file} ${calls}`)
  }
})

test('frames name known phases and existing pseudocode lines, and each done frame records its output', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [file, calls] of SAMPLE_CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ file, calls }))
    const doneFrames = run.frames.filter(frame => frame.phase === 'done')
    assert.equal(doneFrames.length, calls.length)
    doneFrames.forEach((frame, index) => assert.equal(frame.out, run.result[index]))
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace({ file: 'abcdefghij', calls: [3, 5, 2, 9] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput accepts the documented shape and rejects bad input', () => {
  assert.deepEqual(parseInput('{"file":"abc","calls":[0,2]}'), { file: 'abc', calls: [0, 2] })
  assert.throws(() => parseInput('{"file":"Ab","calls":[1]}'), /lowercase/)
  assert.throws(() => parseInput('{"file":"ab","calls":[]}'), /1 to 8/)
  assert.throws(() => parseInput('{"file":"ab","calls":[11]}'), /0 to 10/)
})

test('Python Reader agrees with the oracle across sequential calls', () => {
  const cases = SAMPLE_CASES
  const harness = `${python}
import json, sys
cases = json.loads(sys.argv[1])
out = []
for file, calls in cases:
    reader = Reader(file)
    out.append([reader.read(n) for n in calls])
print(json.dumps(out))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-c', harness, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  cases.forEach(([file, calls], index) => assert.deepEqual(results[index], oracle(file, calls), `${file} ${calls}`))
})
