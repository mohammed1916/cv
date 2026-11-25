import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over states (i, j) = characters consumed from s1 and s2.
// A move is allowed when the next character of s1 or s2 equals the next character of s3.
function oracle(s1, s2, s3) {
  if (s1.length + s2.length !== s3.length) return false
  const seen = new Set(['0,0'])
  const queue = [[0, 0]]
  while (queue.length) {
    const [i, j] = queue.shift()
    if (i === s1.length && j === s2.length) return true
    const k = i + j
    const next = []
    if (i < s1.length && s1[i] === s3[k]) next.push([i + 1, j])
    if (j < s2.length && s2[j] === s3[k]) next.push([i, j + 1])
    for (const [a, b] of next) {
      const key = `${a},${b}`
      if (!seen.has(key)) { seen.add(key); queue.push([a, b]) }
    }
  }
  return false
}

// Deterministic pseudo-random strings over a tiny alphabet so that interleavings are common.
function randomCases(count) {
  let state = 2024
  const rand = m => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % m }
  const word = len => Array.from({ length: len }, () => 'ab'[rand(2)]).join('')
  const cases = []
  for (let t = 0; t < count; t++) {
    const s1 = word(rand(7))
    const s2 = word(rand(7))
    // Mix the characters of s1 and s2 in a random order to make a true interleaving; every third case flips the last character.
    const out = []
    let i = 0, j = 0
    while (i < s1.length || j < s2.length) {
      if (j >= s2.length || (i < s1.length && rand(2) === 0)) out.push(s1[i++])
      else out.push(s2[j++])
    }
    const s3 = out.join('')
    cases.push({ s1, s2, s3: t % 3 === 0 && s3.length ? s3.slice(0, -1) + (s3.at(-1) === 'a' ? 'b' : 'a') : s3 })
  }
  return cases
}

const hasPython = spawnSync('python3', ['--version']).status === 0

test('the trace agrees with the BFS oracle on random interleaving-style cases', () => {
  for (const { s1, s2, s3 } of randomCases(400)) {
    const run = buildTrace({ s1, s2, s3 })
    assert.equal(run.result, oracle(s1, s2, s3), `s1=${s1} s2=${s2} s3=${s3}`)
  }
})

test('authored presets agree with the oracle', () => {
  const presets = [
    ['maple', 'river', 'mraipvleer'],
    ['pine', 'oak', 'poiaknx'],
    ['cedar', '', 'cedar'],
    ['', 'birch', 'birch'],
    ['ab', 'cd', 'abc'],
    ['', '', ''],
  ]
  for (const [s1, s2, s3] of presets) assert.equal(buildTrace({ s1, s2, s3 }).result, oracle(s1, s2, s3), `${s1}|${s2}|${s3}`)
})

test('parser enforces letters and reports visual limits', () => {
  assert.deepEqual(parseInput('{"s1":"ab","s2":"cd","s3":"acbd"}'), { s1: 'ab', s2: 'cd', s3: 'acbd' })
  assert.throws(() => parseInput('{"s1":"A","s2":"","s3":"A"}'), /lowercase/)
  assert.throws(() => parseInput('{"s1":"a"}'), /string fields/)
  assert.throws(() => parseInput('{"s1":"aaaaaaaaaaaaaaaaaaaaa","s2":"","s3":"a"}'), /Visual limit/)
  assert.throws(() => parseInput('not json'), /JSON object/)
})

test('frames name known phases and existing lines; the last frame is done with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ s1: 'aabcc', s2: 'dbbca', s3: 'aadbbcbcac' }, { s1: 'ab', s2: 'cd', s3: 'abc' }, { s1: '', s2: '', s3: '' }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s1: 'maple', s2: 'river', s3: 'mraipvleer' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', { skip: !hasPython }, () => {
  const cases = randomCases(150)
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([is_interleave(c['s1'],c['s2'],c['s3']) for c in cases]))`
  const out = spawnSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  assert.equal(out.status, 0, out.stderr)
  const results = JSON.parse(out.stdout)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.s1, c.s2, c.s3), `case ${index}`))
})
