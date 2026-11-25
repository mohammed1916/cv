import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the answer is the file's first n characters, however read4 splits them.
const oracle = (file, n) => file.slice(0, n)

const SAMPLE_CASES = [
  ['lanterns_by_the_river', 13], ['cedar', 12], ['pinewood', 8], ['meadow', 0], ['', 5],
  ['a', 1], ['kestrel', 7], ['rivermoonlightwillow', 30], ['birchwoodglade', 30],
]

test('preset-style cases match the first-n-characters oracle', () => {
  for (const [file, n] of SAMPLE_CASES) {
    assert.equal(buildTrace({ file, n }).result, oracle(file, n), `${file} ${n}`)
  }
})

test('random files and request sizes match the oracle', () => {
  let state = 157
  const rand = m => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % m }
  const alphabet = 'abcdefghijklmnopqrstuvwxyz_'
  for (let t = 0; t < 300; t++) {
    const file = Array.from({ length: rand(41) }, () => alphabet[rand(alphabet.length)]).join('')
    const n = rand(41)
    assert.equal(buildTrace({ file, n }).result, oracle(file, n), `${file} ${n}`)
  }
})

test('frames name known phases and existing pseudocode lines, and finish with done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [file, n] of SAMPLE_CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ file, n }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).answer, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace({ file: 'stonefish', n: 9 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput accepts the documented shape and rejects malformed input', () => {
  assert.deepEqual(parseInput('{"file":"rhythm","n":4}'), { file: 'rhythm', n: 4 })
  assert.throws(() => parseInput('[1,2]'), /object/)
  assert.throws(() => parseInput('{"file":"AB","n":2}'), /lowercase/)
  assert.throws(() => parseInput('{"file":"ab","n":41}'), /0 to 40/)
})

test('Python read() agrees with the oracle when driven by a read4 simulator', () => {
  const cases = [...SAMPLE_CASES, ['abcdefgh', 3], ['abcdefgh', 8], ['abcdefgh', 12]]
  const harness = `${python}
import json, sys
cases = json.loads(sys.argv[1])
out = []
for file, n in cases:
    state = {'pos': 0}
    def read4(buf4, file=file, state=state):
        chunk = file[state['pos']:state['pos'] + 4]
        for i, ch in enumerate(chunk):
            buf4[i] = ch
        state['pos'] += len(chunk)
        return len(chunk)
    buf = []
    read(buf, n)
    out.append(''.join(buf))
print(json.dumps(out))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-c', harness, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  cases.forEach(([file, n], index) => assert.equal(results[index], oracle(file, n), `${file} ${n}`))
})
