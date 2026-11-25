import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: splits with a plain indexed lookup, not the solver's loop.
function oracle(file) {
  const lines = file === '' ? [] : file.endsWith('\n') ? file.slice(0, -1).split('\n') : file.split('\n')
  return lines.length >= 10 ? lines[9] : null
}

const samples = [
  Array.from({ length: 14 }, (_, i) => `field note ${i + 1}`).join('\n'),
  'oak\npine\ncedar',
  Array.from({ length: 10 }, (_, i) => `entry ${i + 1}`).join('\n'),
  Array.from({ length: 9 }, (_, i) => `row ${i + 1}`).join('\n') + '\n',
  Array.from({ length: 10 }, (_, i) => `r${i + 1}`).join('\n') + '\n',
  '',
  Array.from({ length: 11 }, (_, i) => (i === 9 ? '' : `x${i}`)).join('\n'),
]

test('the printed line matches the indexed oracle', () => {
  for (const file of samples) {
    const expected = oracle(file)
    assert.deepEqual(buildTrace(parseInput(file)).result, expected === null ? [] : [expected], JSON.stringify(file))
  }
})

test('frames pass the workspace contract and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const file of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(file)))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('the scan stops at line 10 and never reads later lines', () => {
  const run = buildTrace(parseInput(samples[0]))
  const reads = run.frames.filter(frame => frame.phase === 'read')
  assert.equal(reads.length, 10)
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(samples[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle (skipped if python3 is missing)', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([tenth_line(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const outputs = JSON.parse(out)
  samples.forEach((file, index) => assert.equal(outputs[index], oracle(file), JSON.stringify(file)))
})
