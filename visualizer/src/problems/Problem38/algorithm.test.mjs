import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: rewrite the whole term with a regular expression that replaces each run of one character.
function oracle(n) {
  let term = '1'
  for (let k = 2; k <= n; k++) term = term.replace(/(.)\1*/g, run => `${run.length}${run[0]}`)
  return term
}

test('every n from 1 to 30 matches the regular-expression oracle', () => {
  for (let n = 1; n <= 30; n++) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('known early terms are produced exactly', () => {
  assert.equal(buildTrace(1).result, '1')
  assert.equal(buildTrace(2).result, '11')
  assert.equal(buildTrace(3).result, '21')
  assert.equal(buildTrace(4).result, '1211')
  assert.equal(buildTrace(5).result, '111221')
})

test('parseInput accepts whole numbers from 1 to 30 and rejects everything else', () => {
  assert.equal(parseInput(' 7 '), 7)
  assert.throws(() => parseInput('0'), /between 1 and 30/)
  assert.throws(() => parseInput('31'), /between 1 and 30/)
  assert.throws(() => parseInput('-2'), /whole number/)
  assert.throws(() => parseInput('3.5'), /whole number/)
  assert.throws(() => parseInput(''), /whole number/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 5, 12]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.source, run.result)
  }
  // Each count frame's run really is a maximal run in the source term.
  const run = buildTrace(6)
  for (const frame of run.frames.filter(item => item.phase === 'count_digit')) {
    const { source, i, j, digit } = frame
    assert.ok(source.slice(i, j).split('').every(ch => ch === digit), 'run is uniform')
    assert.ok(j === source.length || source[j] !== digit, 'run is maximal')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(8).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const ns = [1, 2, 3, 4, 5, 7, 10, 15, 20]
  const script = `${python}\nimport json, sys\nprint(json.dumps([count_and_say(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(ns)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  ns.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
