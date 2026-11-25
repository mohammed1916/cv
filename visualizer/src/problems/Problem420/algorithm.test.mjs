import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent definition of "strong": only the rule is checked, not how to reach it.
function isStrong(password) {
  return password.length >= 6 && password.length <= 20
    && /[a-z]/.test(password) && /[A-Z]/.test(password) && /[0-9]/.test(password)
    && !/(.)\1\1/.test(password)
}

// Independent oracle: breadth-first search over single edits (delete, insert, replace).
// The alphabet holds one representative per class plus a second lowercase letter, which is enough
// to break any run. Returns the fewest edits, or null when more than maxDepth are needed.
function bruteForce(password, maxDepth) {
  const alphabet = ['a', 'b', 'A', '1', '.']
  let frontier = new Set([password])
  const seen = new Set([password])
  for (let depth = 0; depth <= maxDepth; depth++) {
    for (const state of frontier) if (isStrong(state)) return depth
    if (depth === maxDepth) break
    const next = new Set()
    for (const state of frontier) {
      const candidates = []
      for (let i = 0; i < state.length; i++) {
        candidates.push(state.slice(0, i) + state.slice(i + 1))
        for (const char of alphabet) candidates.push(state.slice(0, i) + char + state.slice(i + 1))
      }
      for (let i = 0; i <= state.length; i++) {
        for (const char of alphabet) candidates.push(state.slice(0, i) + char + state.slice(i))
      }
      for (const candidate of candidates) {
        if (!seen.has(candidate)) {
          seen.add(candidate)
          next.add(candidate)
        }
      }
    }
    frontier = next
  }
  return null
}

test('short passwords match the breadth-first edit oracle', () => {
  const inputs = ['aaa', 'aaaaa', 'Ab1', 'aaaaaaaa', 'abcdefgh', 'aaaaAAAA', 'aA1aaa', 'mmmmmmm', 'QuietGarden']
  for (const password of inputs) {
    const expected = bruteForce(password, 3)
    assert.notEqual(expected, null, `oracle depth exceeded for ${password}`)
    assert.equal(buildTrace(parseInput(password)).result, expected, password)
  }
})

test('authored presets that are already strong need no edits', () => {
  assert.equal(buildTrace(parseInput('River7!bank')).result, 0)
  assert.ok(isStrong('River7!bank'))
})

test('the lengths 6 and 20 and the repeat rule are honoured', () => {
  // Exactly 6 characters, valid: no edits.
  assert.equal(buildTrace(parseInput('aA1bB2')).result, 0)
  // Exactly 20 characters with one run of three: one replacement.
  assert.equal(buildTrace(parseInput('aA1aaabB2cC3dD4eE5f')).result, 1)
  // Long input worked by hand: four deletions, then each of the four remaining runs of four needs one
  // replacement; the two runs made shorter by two deletions need none. Total 4 + 4 = 8.
  assert.equal(buildTrace(parseInput('aaaaBBBB1111ccccDDDD2222')).result, 8)
})

test('rejects characters outside the official alphabet and lengths outside 1 to 50', () => {
  assert.throws(() => parseInput(''), /between 1 and 50/)
  assert.throws(() => parseInput('a'.repeat(51)), /between 1 and 50/)
  assert.throws(() => parseInput('ab cd'), /Use only letters/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const password of ['aaa', 'q2', 'River7!bank', 'aaaaBBBB1111ccccDDDD2222', 'mmmmmmm']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(password)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.edits, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('aaaaBBBB1111ccccDDDD2222')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on short inputs and with the solver on long inputs', () => {
  const short = ['aaa', 'aaaaa', 'Ab1', 'aaaaaaaa', 'abcdefgh', 'aaaaAAAA', 'aA1aaa', 'mmmmmmm', 'QuietGarden']
  const long = ['aaaaBBBB1111ccccDDDD2222', 'a'.repeat(25), 'Ab.'.repeat(12) + '!!']
  const inputs = [...short, ...long]
  const script = `${python}\nimport json,sys\nprint(json.dumps([strong_password_edits(p) for p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  short.forEach((password, index) => assert.equal(results[index], bruteForce(password, 3), password))
  long.forEach((password, index) => assert.equal(results[short.length + index], buildTrace(parseInput(password)).result, password))
})
