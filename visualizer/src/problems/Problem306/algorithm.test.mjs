import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/additive-number.js'

// Independent oracle: try every way to cut the string into at least three pieces, then check
// that each piece after the second is the sum of the two before it. Exponential, so use short strings.
function oracle(num) {
  const n = num.length
  for (let mask = 0; mask < 1 << (n - 1); mask++) {
    const cuts = [0]
    for (let i = 1; i < n; i++) if (mask & (1 << (i - 1))) cuts.push(i)
    cuts.push(n)
    const parts = cuts.slice(0, -1).map((start, i) => num.slice(start, cuts[i + 1]))
    if (parts.length < 3) continue
    if (parts.some(part => part.length > 1 && part[0] === '0')) continue
    const values = parts.map(part => BigInt(part))
    if (values.slice(2).every((value, i) => value === values[i] + values[i + 1])) return true
  }
  return false
}

// Builds a valid additive string from a sequence, so the expected answer is known to be true.
function additiveString(a, b, count) {
  const terms = [String(a), String(b)]
  while (terms.length < count) {
    terms.push((BigInt(terms.at(-2)) + BigInt(terms.at(-1))).toString())
  }
  return terms.join('')
}

const shortCases = []
for (let n = 1; n <= 11; n++) {
  // Several deterministic strings per length, mixing digits 0-3 so leading zeros and matches both occur.
  let seed = 7 + n
  for (let k = 0; k < 40; k++) {
    let text = ''
    for (let i = 0; i < n; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      text += String(seed % 4)
    }
    shortCases.push(text)
  }
}

test('short strings match the cut-enumeration oracle', () => {
  for (const num of shortCases) {
    assert.equal(buildTrace(parseInput(num)).result, oracle(num), `num=${num}`)
  }
})

test('constructed additive strings, including long ones, are accepted', () => {
  for (const [a, b, count] of [[1, 2, 3], [0, 0, 5], [1, 99, 6], [123, 45, 7], [9, 9, 12]]) {
    const num = additiveString(a, b, count)
    if (num.length <= 35) assert.equal(buildTrace(parseInput(num)).result, true, num)
  }
  assert.equal(buildTrace(parseInput('112')).result, true, '112 (1, 1, 2)')
  assert.equal(buildTrace(parseInput('111')).result, false, '111 is not additive')
  assert.equal(buildTrace(parseInput('199100199')).result, true, '199100199 (1, 99, 100, 199)')
})

test('presets get the expected answers, and short ones also match the oracle', () => {
  const expected = { '2358132134': true, '000000': true, '02134': false, '2358132135': false, '1212243660': true }
  for (const preset of presets) {
    assert.equal(expected[preset.num] !== undefined, true, `no expected answer recorded for ${preset.num}`)
    assert.equal(buildTrace(parseInput(JSON.stringify({ num: preset.num }))).result, expected[preset.num], preset.num)
    if (preset.num.length <= 11) assert.equal(oracle(preset.num), expected[preset.num], preset.num)
  }
})

test('rejects invalid input outside the official length and digit rules', () => {
  assert.throws(() => parseInput(''), /1 to 35 digits/)
  assert.throws(() => parseInput('12a'), /1 to 35 digits/)
  assert.throws(() => parseInput('1'.repeat(36)), /1 to 35 digits/)
  assert.throws(() => parseInput('{"num": 12}'), /1 to 35 digits/)
})

test('frames name known phases and existing pseudocode lines, and end with the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const num of ['2358132134', '02134', '2358132135', '1212243660', '1'.repeat(35)]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(num)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).valid, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('2358132134')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on short strings and the known long cases', () => {
  const cases = [...shortCases.slice(0, 200), '2358132134', '1212243660', '2358132135', '000000', '02134',
    additiveString(1, 99, 6), additiveString(123, 45, 7)]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([isAdditiveNumber(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((num, index) => {
    const expected = num.length <= 11 ? oracle(num) : buildTrace(parseInput(num)).result
    assert.equal(results[index], expected, `num=${num}`)
  })
})
