import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: index-based matrix transpose over the non-empty rows.
function oracle(file) {
  const rows = file.split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split(/\s+/))
  if (rows.length === 0) return []
  return rows[0].map((_, col) => rows.map(row => row[col]).join(' '))
}

const samples = [
  'name season score\nMira autumn 17\nOren spring 23\nTara winter 19',
  'oak pine birch cedar',
  'moss\nreed\nfern',
  'a b\nc d',
  '',
  '1 2 3\n4 5 6\n7 8 9\n10 11 12',
]

test('transposed output matches the matrix-index oracle', () => {
  for (const file of samples) {
    assert.deepEqual(buildTrace(parseInput(file)).result, oracle(file), JSON.stringify(file))
  }
})

test('frames pass the workspace contract and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const file of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(file)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.printed, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(samples[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput rejects ragged rows and oversize tables', () => {
  assert.throws(() => parseInput('a b\nc'), /same number of fields/)
  assert.throws(() => parseInput(Array(13).fill('1').join('\n')), /at most 12 rows/)
})

test('Python solution agrees with the oracle (skipped if python3 is missing)', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([transpose(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const outputs = JSON.parse(out)
  samples.forEach((file, index) => assert.deepEqual(outputs[index], oracle(file), JSON.stringify(file)))
})
