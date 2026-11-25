import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the built-in substring search, which returns the first index or -1.
function oracle(haystack, needle) {
  return haystack.indexOf(needle)
}

const hasPython = (() => {
  try { execFileSync('python3', ['--version'], { stdio: 'ignore' }); return true } catch { return false }
})()

test('every pair of strings over {a,b} up to length five matches the oracle', () => {
  const strings = ['']
  for (let length = 1; length <= 5; length++) {
    for (let mask = 0; mask < 2 ** length; mask++) {
      let s = ''
      for (let bit = 0; bit < length; bit++) s += (mask >> bit) & 1 ? 'b' : 'a'
      strings.push(s)
    }
  }
  for (const haystack of strings) {
    for (const needle of strings.filter(s => s.length > 0)) {
      assert.equal(buildTrace({ haystack, needle }).result, oracle(haystack, needle), `h=${haystack} n=${needle}`)
    }
  }
})

test('the presets-style cases, empty needle and needle longer than haystack', () => {
  assert.equal(buildTrace({ haystack: 'abacababacabadabacaba', needle: 'abacabad' }).result, 6)
  assert.equal(buildTrace({ haystack: 'copperpaperproper', needle: 'pepper' }).result, -1)
  assert.equal(buildTrace({ haystack: 'riverbank', needle: 'riverbank' }).result, 0)
  assert.equal(buildTrace({ haystack: 'silverriver', needle: 'river' }).result, 6)
  assert.equal(buildTrace({ haystack: 'oak', needle: 'oakwood' }).result, -1)
  assert.equal(buildTrace({ haystack: 'abc', needle: '' }).result, 0)
})

test('rejects non-lowercase text and strings over the official length', () => {
  assert.throws(() => parseInput('{"haystack":"Abc","needle":"a"}'), /lowercase/)
  assert.throws(() => parseInput('{"haystack":"abc","needle":"a1"}'), /lowercase/)
  assert.throws(() => parseInput(`{"haystack":"${'a'.repeat(10001)}","needle":"a"}`), /10000/)
  assert.throws(() => parseInput('{"haystack":"abc"}'), /strings/)
})

test('frames name known phases and existing lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ haystack: 'sadbutsad', needle: 'sad' }, { haystack: 'oak', needle: 'oakwood' }, { haystack: 'abc', needle: '' }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ haystack: 'mississippi', needle: 'issip' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', { skip: !hasPython }, () => {
  const cases = [['sadbutsad', 'sad'], ['leetcode', 'leeto'], ['a', 'a'], ['aaa', 'aaaa'], ['mississippi', 'issip'], ['abc', '']]
  const script = `${python}
import json, sys
print(json.dumps([str_str(h, n) for h, n in json.loads(sys.argv[1])]))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  cases.forEach(([haystack, needle], index) => {
    const expected = needle === '' ? 0 : oracle(haystack, needle)
    assert.equal(out[index], expected, `h=${haystack} n=${needle}`)
  })
})
