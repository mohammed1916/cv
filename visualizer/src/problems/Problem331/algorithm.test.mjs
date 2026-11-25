import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: recursive descent over the tokens. A subtree starting at index i either is "#" (one token)
// or is a value followed by two subtrees. It is valid when one parse consumes every token exactly.
function oracle(tokens) {
  // Returns the index just after the subtree that starts at i, or -1 when no subtree starts there.
  const subtreeEnd = i => {
    if (i >= tokens.length) return -1
    if (tokens[i] === '#') return i + 1
    const afterLeft = subtreeEnd(i + 1)
    if (afterLeft === -1) return -1
    return subtreeEnd(afterLeft)
  }
  return subtreeEnd(0) === tokens.length
}

function textOf(tokens) {
  return tokens.join(',')
}

test('every token sequence of length 1 to 5 over {#, 0, 1} matches the recursive-descent oracle', () => {
  const alphabet = ['#', '0', '1']
  const sequences = [[]]
  for (let length = 1; length <= 5; length++) {
    const next = []
    for (const prefix of sequences.filter(seq => seq.length === length - 1)) {
      for (const token of alphabet) next.push([...prefix, token])
    }
    sequences.push(...next)
  }
  for (const tokens of sequences.filter(seq => seq.length > 0)) {
    const run = buildTrace(parseInput(textOf(tokens)))
    assert.equal(run.result, oracle(tokens), `tokens=${textOf(tokens)}`)
  }
})

test('the preset-style trees are classified correctly', () => {
  const cases = [
    ['18,7,3,#,#,12,#,#,29,24,#,#,35,#,#', true],
    ['8,3,#,#', false],
    ['8,#,#,12', false],
    ['#', true],
    ['17,#,#', true],
    ['9,3,4,#,#,1,#,#,2,#,6,#,#', true],
  ]
  for (const [text, expected] of cases) {
    assert.equal(buildTrace(parseInput(text)).result, expected, text)
  }
})

test('rejects empty, non-integer, out-of-range, and empty-token input', () => {
  assert.throws(() => parseInput(''), /Enter a comma-separated/)
  assert.throws(() => parseInput('1,,#,#'), /Invalid token ""/)
  assert.throws(() => parseInput('1,a,#,#'), /Invalid token "a"/)
  assert.throws(() => parseInput('101,#,#'), /from 0 to 100/)
  assert.throws(() => parseInput('-1,#,#'), /Invalid token "-1"/)
})

test('frames name known phases and existing pseudocode lines, and the final frame matches the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['#', '8,3,#,#', '8,#,#,12', '18,7,3,#,#,12,#,#,29,24,#,#,35,#,#']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.valid, run.result)
    for (const frame of run.frames) {
      assert.ok(frame.tokenIndex >= -1 && frame.tokenIndex < run.input.tokens.length)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('9,3,4,#,#,1,#,#,2,#,6,#,#')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [
    ['9', '3', '4', '#', '#', '1', '#', '#', '2', '#', '6', '#', '#'],
    ['8', '3', '#', '#'],
    ['8', '#', '#', '12'],
    ['#'],
    ['17', '#', '#'],
    ['#', '#'],
    ['1', '#', '#', '#'],
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_valid_serialization(",".join(t)) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((tokens, index) => {
    assert.equal(results[index], oracle(tokens), `tokens=${tokens.join(',')}`)
  })
})
