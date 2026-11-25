import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every way to delete exactly k digits (choose which k positions to keep),
// and take the smallest resulting number with leading zeros removed. Practical for short strings.
function oracle(num, k) {
  const n = num.length
  let best = null
  for (let mask = 0; mask < 1 << n; mask++) {
    let kept = ''
    let removedCount = 0
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) kept += num[i]
      else removedCount += 1
    }
    if (removedCount !== k) continue
    const value = kept.replace(/^0+/, '') || '0'
    if (best === null || value.length < best.length || (value.length === best.length && value < best)) best = value
  }
  return best
}

test('every digit string up to length 4 and every k matches the subset oracle, plus sampled longer strings', () => {
  const valid = []
  const build = (prefix, length) => {
    if (prefix.length === length) {
      if (length === 1 || prefix[0] !== '0') valid.push(prefix)
      return
    }
    for (let d = 0; d <= 9; d++) build(prefix + d, length)
  }
  for (let length = 1; length <= 4; length++) build('', length)
  for (const num of valid) {
    for (let k = 0; k <= num.length; k++) {
      assert.equal(buildTrace({ num, k }).result, oracle(num, k), `num=${num} k=${k}`)
    }
  }
  let seed = 402
  const rand = () => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return seed / 4294967296 }
  for (let trial = 0; trial < 300; trial++) {
    const length = 5 + Math.floor(rand() * 5)
    let num = String(1 + Math.floor(rand() * 9))
    while (num.length < length) num += String(Math.floor(rand() * 10))
    const k = Math.floor(rand() * (length + 1))
    assert.equal(buildTrace({ num, k }).result, oracle(num, k), `num=${num} k=${k}`)
  }
})

test('presets and cascading pops: 5830274916 with k=4, 4001203 with k=2, 7351 with k=4', () => {
  assert.equal(buildTrace({ num: '5830274916', k: 4 }).result, oracle('5830274916', 4))
  assert.equal(buildTrace({ num: '4001203', k: 2 }).result, oracle('4001203', 2))
  assert.equal(buildTrace({ num: '7351', k: 4 }).result, '0')
  assert.equal(buildTrace({ num: '1234679', k: 3 }).result, '1234')
  assert.equal(buildTrace({ num: '90817', k: 0 }).result, '90817')
})

test('frames name known phases and existing pseudocode lines, and the final frame records the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ num: '1432219', k: 3 }))
  assert.equal(run.result, '1219')
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).text, run.result)
})

test('rejects malformed input and k outside 0..length', () => {
  assert.throws(() => parseInput('{"num":"12a","k":1}'), /digits/)
  assert.throws(() => parseInput('{"num":"0012","k":1}'), /leading zeros/)
  assert.throws(() => parseInput('{"num":"12","k":3}'), /from 0 to the length/)
  assert.throws(() => parseInput('{"num":"12","k":-1}'), /from 0 to the length/)
})

test('Python solution agrees with the oracle on sampled strings', () => {
  const cases = [
    ['1432219', 3], ['10200', 1], ['10', 2], ['5830274916', 4], ['4001203', 2], ['7351', 4], ['1234679', 3], ['90817', 0], ['9', 1],
  ]
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([remove_k_digits(n, k) for n, k in cases]))`
  let out
  try {
    out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  cases.forEach(([num, k], index) => assert.equal(out[index], oracle(num, k), `num=${num} k=${k}`))
})
