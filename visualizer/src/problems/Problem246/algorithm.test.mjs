import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/strobogrammatic-number.js'

// Independent oracle: rotate the whole string (reverse it, then rotate each digit) and compare.
function oracle(num) {
  const flip = { 0: '0', 1: '1', 6: '9', 8: '8', 9: '6' }
  let rotated = ''
  for (let k = num.length - 1; k >= 0; k--) {
    if (flip[num[k]] === undefined) return false
    rotated += flip[num[k]]
  }
  return rotated === num
}

test('every digit string of length 1 to 4 matches the rotate-and-compare oracle', () => {
  const strings = ['']
  for (let length = 1; length <= 4; length++) {
    const previous = strings.filter(s => s.length === length - 1)
    for (const prefix of previous) for (let d = 0; d <= 9; d++) strings.push(prefix + d)
  }
  for (const num of strings.filter(s => s !== '')) {
    assert.equal(buildTrace(parseInput(num)).result, oracle(num), `num=${num}`)
  }
})

test('the authored presets match the oracle, including the invalid-digit and zero cases', () => {
  for (const example of authoredExamples) {
    const num = example.input[0]
    assert.equal(buildTrace(parseInput(num)).result, oracle(num), example.label)
  }
})

test('rejects non-digit text', () => {
  assert.throws(() => parseInput('6a9'), /digits 0 to 9/)
  assert.throws(() => parseInput(''), /digits 0 to 9/)
})

test('frames name known phases and existing pseudocode lines, and the final frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const num of ['619080619', '619018619', '12321', '0', '69']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(num)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.ok, run.result)
  }
})

test('every pseudocode line a frame highlights has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('619080619')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python is_strobogrammatic agrees with the oracle on all digit strings up to length 4', () => {
  const strings = []
  for (let length = 1; length <= 4; length++) {
    const max = 10 ** length
    for (let value = 0; value < max; value++) strings.push(String(value).padStart(length, '0'))
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_strobogrammatic(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(strings)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  strings.forEach((num, index) => assert.equal(results[index], oracle(num), `num=${num}`))
})
