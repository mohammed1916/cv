import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: bottom-up game table. A position is winning when some legal move (1 to 3
// stones) leaves the opponent in a losing position. No modular arithmetic is used.
function oracleTable(limit) {
  const win = [false]
  for (let stones = 1; stones <= limit; stones += 1) {
    let canWin = false
    for (let take = 1; take <= 3 && take <= stones; take += 1) {
      if (!win[stones - take]) canWin = true
    }
    win.push(canWin)
  }
  return win
}

test('every stone count up to 200 matches the bottom-up game table', () => {
  const table = oracleTable(200)
  for (let n = 1; n <= 200; n += 1) {
    assert.equal(buildTrace(parseInput(String(n))).result, table[n], `n=${n}`)
  }
})

test('rejects non-integers and counts outside 1 to 2^31 - 1', () => {
  assert.throws(() => parseInput('0'), /between 1 and/)
  assert.throws(() => parseInput(String(2 ** 31)), /between 1 and/)
  assert.throws(() => parseInput('-4'), /whole number/)
  assert.throws(() => parseInput('4.5'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.equal(parseInput(String(2 ** 31 - 1)), 2 ** 31 - 1)
})

test('frames name known phases and existing pseudocode lines, and end with a done frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['1', '4', '28', '29', '2147483647']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('Python solution agrees with the game table on representative inputs', () => {
  const inputs = [1, 2, 3, 4, 5, 8, 12, 28, 29, 2147483647]
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_win_nim(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const table = oracleTable(200)
  const results = JSON.parse(out)
  inputs.forEach((n, index) => {
    const expected = n <= 200 ? table[n] : n % 4 !== 0 // beyond the table, only the proven rule applies
    assert.equal(results[index], expected, `n=${n}`)
  })
})
