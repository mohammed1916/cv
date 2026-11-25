import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: memoised recursion over (text index, pattern index), not the bottom-up table.
function oracle(s, p) {
  const memo = new Map()
  const go = (i, j) => {
    const key = `${i},${j}`
    if (memo.has(key)) return memo.get(key)
    let answer
    if (j === p.length) answer = i === s.length
    else if (p[j] === '*') answer = go(i, j + 1) || (i < s.length && go(i + 1, j))
    else answer = i < s.length && (p[j] === '?' || p[j] === s[i]) && go(i + 1, j + 1)
    memo.set(key, answer)
    return answer
  }
  return go(0, 0)
}

// Every text over {a,b} and pattern over {a,b,?,*} of length 0..4.
function exhaustiveCases() {
  const strings = (alphabet, maxLength) => {
    const out = ['']
    let frontier = ['']
    for (let length = 1; length <= maxLength; length++) {
      frontier = frontier.flatMap(prefix => [...alphabet].map(ch => prefix + ch))
      out.push(...frontier)
    }
    return out
  }
  const cases = []
  for (const s of strings('ab', 4)) for (const p of strings('ab?*', 4)) cases.push({ s, p })
  return cases
}

test('every short text and pattern agrees with the memoised oracle', () => {
  for (const { s, p } of exhaustiveCases()) {
    const run = buildTrace(parseInput(JSON.stringify({ s, p })))
    assert.equal(run.result, oracle(s, p), `s=${s} p=${p}`)
  }
})

test('representative cases agree with the oracle', () => {
  const cases = [
    ['silverriverbank', 's*?r*bank'],
    ['cedar', 'ce*dar'],
    ['riverbank', 'river'],
    ['', '***'],
    ['', '?'],
    ['aaaaab', 'a*a*b'],
    ['mississippi', 'm??*ss*?i*pi'],
  ]
  for (const [s, p] of cases) {
    assert.equal(buildTrace({ s, p }).result, oracle(s, p), `s=${s} p=${p}`)
  }
})

test('rejects inputs outside the official alphabet and length', () => {
  assert.throws(() => parseInput('{"s":"A","p":"a"}'), /lowercase letters/)
  assert.throws(() => parseInput('{"s":"a","p":"a+"}'), /lowercase letters, \? and \*/)
  assert.throws(() => parseInput('{"s":"a"}'), /both s and p/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(2001), p: '' })), /at most 2000/)
})

test('the visual limit is reported as a visual limit, not a solver error', () => {
  const long = 'a'.repeat(VISUAL_LIMIT + 1)
  assert.throws(() => buildTrace({ s: long, p: 'a' }), /Visual limit/)
  assert.equal(buildTrace({ s: 'a'.repeat(VISUAL_LIMIT), p: '*' }).result, true)
})

test('frames name known phases and pseudocode lines, and the last frame is the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [s, p] of [['', ''], ['', '*'], ['ab', 'a?'], ['cedar', 'ce*dar'], ['aab', 'c*a*b']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ s, p }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.dp[s.length][p.length], run.result)
  }
})

test('each frame snapshot is independent of later cells', () => {
  const run = buildTrace({ s: 'ab', p: 'a*b' })
  const first = run.frames[0].dp.map(row => row.join())
  const last = run.frames.at(-1).dp.map(row => row.join())
  assert.notDeepEqual(first, last)
  assert.equal(run.frames[0].dp[2][3], false)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s: 'mississippi', p: 'm*s?' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the exhaustive small cases', () => {
  const cases = exhaustiveCases()
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([is_match(s,p) for s,p in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases.map(c => [c.s, c.p]))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.s, c.p), `s=${c.s} p=${c.p}`))
})
