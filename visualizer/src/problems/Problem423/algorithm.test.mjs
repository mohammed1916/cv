import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, WORDS } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the input is generated from a known multiset of digits, so the answer is
// the sorted digits used to build it. The solver never sees this multiset.
function jumble(digits, seed) {
  // Deterministic shuffle of the concatenated words.
  const pieces = digits.map(digit => WORDS[digit])
  let state = seed >>> 0
  for (let i = pieces.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const j = state % (i + 1)
    ;[pieces[i], pieces[j]] = [pieces[j], pieces[i]]
  }
  return pieces.join('')
}

// Every multiset of digits with at most three digits (286 of them), built in a fixed order.
function multisets() {
  const result = [[]]
  for (let a = 0; a <= 9; a++) {
    result.push([a])
    for (let b = a; b <= 9; b++) {
      result.push([a, b])
      for (let c = b; c <= 9; c++) result.push([a, b, c])
    }
  }
  return result
}

test('every multiset of up to three digits is recovered, for several shuffles', () => {
  // The empty multiset gives an empty string, which the official constraints (length >= 1) exclude.
  for (const [index, digits] of multisets().slice(1).entries()) {
    for (const seed of [index + 1, index * 7 + 3]) {
      const s = jumble(digits, seed)
      const expected = [...digits].sort((x, y) => x - y).join('')
      assert.equal(buildTrace(parseInput(s)).result, expected, `${s} from ${digits}`)
    }
  }
})

test('repeated digits and the shared letters are counted correctly', () => {
  // "seven" and "six" share s; "two" has no s, so it must not be subtracted from seven.
  assert.equal(buildTrace(parseInput(jumble([7, 2, 2, 7, 6], 11))).result, '22677')
  assert.equal(buildTrace(parseInput('sevensevenseven')).result, '777')
  assert.equal(buildTrace(parseInput('orez')).result, '0')
})

test('authored presets are valid jumbled strings and recover their digits', () => {
  const presets = {
    owteerhtxiseninorez: null,
    sevensevenseven: '777',
    orez: '0',
    ninefiveone: '159',
  }
  for (const [text, expected] of Object.entries(presets)) {
    const run = buildTrace(parseInput(text))
    if (expected !== null) assert.equal(run.result, expected, text)
    // Independent check: the letters of the result's words are exactly the letters of the input.
    const spelled = [...run.result].map(digit => WORDS[Number(digit)]).join('')
    assert.deepEqual([...spelled].sort(), [...text].sort(), text)
  }
})

test('rejects letters outside the number words and strings that are not valid jumbles', () => {
  assert.throws(() => parseInput(''), /between 1 and 100000/)
  assert.throws(() => parseInput('abc'), /Use only the letters/)
  assert.throws(() => parseInput('zz'), /not a valid jumbled string/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the output', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['owteerhtxiseninorez', 'sevensevenseven', 'orez']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('owteerhtxiseninorez')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the generated answers', () => {
  const cases = multisets().map((digits, index) => jumble(digits, index + 5))
  const script = `${python}\nimport json,sys\nprint(json.dumps([original_digits(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  multisets().forEach((digits, index) => {
    assert.equal(results[index], [...digits].sort((x, y) => x - y).join(''), cases[index])
  })
})
