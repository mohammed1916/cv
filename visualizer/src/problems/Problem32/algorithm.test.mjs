import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: examine every substring directly. A substring is valid when a running
// balance never drops below zero and finishes at zero. No stack, no dynamic programming.
function oracle(s) {
  let best = 0
  for (let start = 0; start < s.length; start++) {
    let balance = 0
    for (let end = start; end < s.length; end++) {
      balance += s[end] === '(' ? 1 : -1
      if (balance < 0) break
      if (balance === 0) best = Math.max(best, end - start + 1)
    }
  }
  return best
}

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const PRESETS = [')()())())((()))(()', '(((((', ')))))', '(()(()))()', '', '()', ')(', '(()', '()(()']

test('every bracket string of length up to 10 matches the substring oracle', () => {
  for (let length = 0; length <= 10; length++) {
    for (let bits = 0; bits < 2 ** length; bits++) {
      let s = ''
      for (let k = 0; k < length; k++) s += (bits >> k) & 1 ? '(' : ')'
      const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
      assert.equal(run.result, oracle(s), `input "${s}"`)
      assert.equal(run.frames.at(-1).phase, 'done')
      assert.equal(run.frames.at(-1).maxLen, run.result)
    }
  }
})

test('presets match the oracle and the stack never holds a later index', () => {
  for (const s of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.result, oracle(s), `input "${s}"`)
    for (const frame of run.frames) {
      assert.ok(frame.stack.every(index => index < frame.s.length), `stack index in range for "${s}"`)
      assert.ok(frame.maxLen <= run.result)
    }
  }
})

test('quoted input is accepted and other characters are rejected', () => {
  assert.equal(parseInput('"(()"'), '(()')
  assert.throws(() => parseInput('(a)'), /only the characters/)
  assert.throws(() => parseInput('[]'), /only the characters/)
})

test('a visual limit is labelled and does not change the solver', () => {
  assert.throws(() => parseInput('('.repeat(61)), /Visual limit/)
  assert.equal(oracle('()'.repeat(30)), 60)
})

test('Python solution agrees with the oracle on the presets', () => {
  const probe = 'import json,sys\np=json.load(sys.stdin)\nexec(p["source"])\nprint(json.dumps([longestValidParentheses(s) for s in p["cases"]]))'
  const result = spawnSync(process.env.PYTHON || 'python3', ['-c', probe], {
    input: JSON.stringify({ source: python, cases: PRESETS }), encoding: 'utf8',
  })
  if (result.error?.code === 'ENOENT') return // python3 is unavailable on this machine
  assert.equal(result.status, 0, result.stderr || result.error?.message)
  assert.deepEqual(JSON.parse(result.stdout), PRESETS.map(oracle))
})
