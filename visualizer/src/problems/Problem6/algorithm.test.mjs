import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the zigzag row of index i has period 2(numRows - 1), so no simulation is needed.
function oracle(s, numRows) {
  if (numRows === 1 || numRows >= s.length) return s
  const period = 2 * (numRows - 1)
  const buckets = Array.from({ length: numRows }, () => '')
  for (let i = 0; i < s.length; i++) {
    const r = i % period
    const row = r < numRows ? r : period - r
    buckets[row] += s[i]
  }
  return buckets.join('')
}

function* samples(seed, count) {
  let state = seed
  const alphabet = 'abcXYZ,.'
  for (let k = 0; k < count; k++) {
    state = (state * 1103515245 + 12345) % 2147483648
    const length = 1 + (state % 30)
    let text = ''
    for (let i = 0; i < length; i++) {
      state = (state * 1103515245 + 12345) % 2147483648
      text += alphabet[state % alphabet.length]
    }
    state = (state * 1103515245 + 12345) % 2147483648
    yield { s: text, numRows: 1 + (state % 12) }
  }
}

test('matches the index-arithmetic oracle on the fixed examples and seeded samples', () => {
  const fixed = [
    { s: 'PAYPALISHIRING', numRows: 3 }, { s: 'PAYPALISHIRING', numRows: 4 },
    { s: 'A', numRows: 1 }, { s: 'AB', numRows: 1 }, { s: 'AB', numRows: 5 }, { s: 'ABCDE', numRows: 5 },
  ]
  for (const input of [...fixed, ...samples(3, 400)]) {
    assert.equal(buildTrace(input).result, oracle(input.s, input.numRows), JSON.stringify(input))
  }
})

test('rejects out-of-constraint strings and row counts', () => {
  assert.throws(() => parseInput('\n3'), /between 1 and 1000/)
  assert.throws(() => parseInput('ab1\n3'), /only English letters/)
  assert.throws(() => parseInput('abc\n0'), /between 1 and 1000/)
  assert.throws(() => parseInput('abc\n1001'), /between 1 and 1000/)
  assert.throws(() => parseInput('abc'), /second line/)
  assert.deepEqual(parseInput('PAYPALISHIRING\n3'), { s: 'PAYPALISHIRING', numRows: 3 })
})

test('frames use known phases and existing pseudocode lines, and the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ s: 'PAYPALISHIRING', numRows: 3 }, { s: 'AB', numRows: 1 }, { s: 'MOSS', numRows: 7 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.answer, run.result)
    run.frames.forEach(frame => assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`))
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...samples(9, 80), { s: 'PAYPALISHIRING', numRows: 3 }, { s: 'A', numRows: 1 }]
  const script = `${python}\nimport json,sys\nprint(json.dumps([Solution().convert(p["s"], p["numRows"]) for p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(p => oracle(p.s, p.numRows)))
})
