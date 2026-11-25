import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: checks each character position instead of using a regular expression.
function oracleValid(line) {
  const digitAt = (s, positions) => positions.every(p => p < s.length && s[p] >= '0' && s[p] <= '9')
  if (line.length === 14) {
    return line[0] === '(' && digitAt(line, [1, 2, 3]) && line[4] === ')' && line[5] === ' '
      && digitAt(line, [6, 7, 8]) && line[9] === '-' && digitAt(line, [10, 11, 12, 13])
  }
  if (line.length === 12) {
    return digitAt(line, [0, 1, 2]) && line[3] === '-' && digitAt(line, [4, 5, 6]) && line[7] === '-' && digitAt(line, [8, 9, 10, 11])
  }
  return false
}

const samples = [
  '415-738-2096\n(628) 471-8302\n628 471 8302\n(415)738-2096\n415-73-2096',
  '(312) 640-9758',
  '12345\nphone unavailable',
  '000-000-0000\n(999) 999-9999\n 123-456-7890\n123-456-7890 ',
  '(123) 456-789\n1234-567-8901\n123-4567-890',
  '',
]

test('printed lines match the character-level oracle', () => {
  for (const file of samples) {
    const expected = file === '' ? [] : file.split('\n').filter(oracleValid)
    assert.deepEqual(buildTrace(parseInput(file)).result, expected, JSON.stringify(file))
  }
})

test('frames pass the workspace contract and finish with the result', () => {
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

test('parseInput rejects inputs beyond the visual line limit', () => {
  assert.throws(() => parseInput(Array(41).fill('555-555-5555').join('\n')), /at most 40 lines/)
})

test('Python solution agrees with the oracle (skipped if python3 is missing)', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([valid_phone_numbers(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const outputs = JSON.parse(out)
  samples.forEach((file, index) => {
    const expected = file === '' ? [] : file.split('\n').filter(oracleValid)
    assert.deepEqual(outputs[index], expected, JSON.stringify(file))
  })
})
