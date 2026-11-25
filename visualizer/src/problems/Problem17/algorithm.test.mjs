import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const KEYS = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' }

// Independent oracle: the Cartesian product of the keypad letters, built digit by digit.
function oracle(digits) {
  if (digits === '') return []
  let combos = ['']
  for (const digit of digits) {
    combos = combos.flatMap(prefix => [...KEYS[digit]].map(letter => prefix + letter))
  }
  return combos
}

test('every digit string up to four digits matches the Cartesian-product oracle', () => {
  const digitChoices = ['2', '3', '4', '5', '6', '7', '8', '9']
  const strings = ['']
  for (let length = 1; length <= 4; length++) {
    for (const prefix of strings.filter(s => s.length === length - 1)) {
      for (const digit of digitChoices) strings.push(prefix + digit)
    }
  }
  for (const digits of strings) {
    const run = buildTrace(parseInput(digits))
    assert.deepEqual(run.result, oracle(digits), `digits=${digits}`)
  }
})

test('rejects inputs outside the official alphabet and length', () => {
  assert.throws(() => parseInput('1'), /2 through 9/)
  assert.throws(() => parseInput('0'), /2 through 9/)
  assert.throws(() => parseInput('23456'), /at most four/)
})

test('frames name known phases and existing pseudocode lines, and record each result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const digits of ['', '2', '23', '274', '9999']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(digits)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.res, run.result)
    // Snapshots are independent: an earlier frame never shows a later result.
    run.frames.forEach((frame, index) => {
      assert.ok(frame.res.length <= run.result.length, `frame ${index}`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('79')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = ['', '2', '9', '79', '274', '2222', '9999']
  const script = `${python}\nimport json,sys\nprint(json.dumps({d: letter_combinations(d) for d in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const digits of inputs) assert.deepEqual(results[digits], oracle(digits), `digits=${digits}`)
})
