import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: repeatedly delete adjacent matching pairs. The string is valid exactly
// when nothing is left. This is a different method from the stack, so agreement is meaningful.
function oracle(s) {
  let text = s
  let previous
  do {
    previous = text
    text = text.replaceAll('()', '').replaceAll('[]', '').replaceAll('{}', '')
  } while (text !== previous)
  return text.length === 0
}

const ALPHABET = ['(', ')', '[', ']', '{', '}']

function allStrings(maxLength) {
  const out = ['']
  let frontier = ['']
  for (let length = 1; length <= maxLength; length++) {
    frontier = frontier.flatMap(prefix => ALPHABET.map(char => prefix + char))
    out.push(...frontier)
  }
  return out
}

test('every string over the six bracket characters up to length 6 matches the pair-deletion oracle', () => {
  for (const s of allStrings(6)) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('presets: nested, wrong order, unclosed, closer first, and empty', () => {
  const cases = [
    ['{[()()]([])}([]{})', true],
    ['{[(])}', false],
    ['(([]{})', false],
    ['](', false],
    ['', true],
  ]
  for (const [s, expected] of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.result, expected, `s=${s}`)
    assert.equal(run.frames.at(-1).phase, run.result ? 'valid' : 'invalid')
  }
})

test('rejects characters outside the bracket set and the official length limit', () => {
  assert.throws(() => parseInput('(a)'), /Use only/)
  assert.throws(() => parseInput('()'.repeat(5001)), /10\^4/)
  assert.throws(() => parseInput('('.repeat(201)), /Visual limit/)
})

test('stack snapshots are independent copies and contain only openers', () => {
  const run = buildTrace('([{')
  const sizes = run.frames.map(frame => frame.stack.length)
  assert.deepEqual(sizes.slice(-1), [3])
  run.frames.forEach(frame => frame.stack.forEach(char => assert.ok('([{'.includes(char))))
  assert.notEqual(run.frames[1].stack, run.frames[2].stack)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('(){}').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on every string up to length 5', t => {
  const strings = allStrings(5)
  const script = `${python}
import json, sys
print(json.dumps([is_valid(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(strings)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return t.skip('python3 is not installed')
    throw error
  }
  const results = JSON.parse(out)
  strings.forEach((s, index) => assert.equal(results[index], oracle(s), `s=${s}`))
})
