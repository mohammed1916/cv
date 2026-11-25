import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the k-th word must equal the string read down the k-th column,
// where the column collects the letters the rows actually have at position k.
function oracle(words) {
  const n = words.length
  for (let k = 0; k < n; k++) {
    let column = ''
    for (let r = 0; r < n; r++) {
      if (k < words[r].length) column += words[r][k]
    }
    if (column !== words[k]) return false
  }
  return true
}

// Every word over {a, b} with length 1 to 3, then every list of 1 to 3 of them.
function allWordLists() {
  const words = []
  for (let length = 1; length <= 3; length++) {
    for (let mask = 0; mask < 2 ** length; mask++) {
      let word = ''
      for (let bit = 0; bit < length; bit++) word += mask & (1 << bit) ? 'b' : 'a'
      words.push(word)
    }
  }
  const lists = words.map(word => [word])
  for (const first of words) for (const second of words) lists.push([first, second])
  for (const first of words) for (const second of words) for (const third of words) lists.push([first, second, third])
  return lists
}

test('every list of words over {a, b} matches the column oracle', () => {
  for (const words of allWordLists()) {
    assert.equal(buildTrace(words).result, oracle(words), JSON.stringify(words))
  }
})

test('authored presets match the oracle', () => {
  const cases = [
    ['maps', 'aret', 'peno', 'stow'],
    ['maps', 'aret', 'pano', 'stow'],
    ['moss', 'oak', 'reed'],
    ['q'],
  ]
  const expected = [true, false, false, true]
  cases.forEach((words, index) => {
    assert.equal(oracle(words), expected[index], JSON.stringify(words))
    assert.equal(buildTrace(words).result, expected[index], JSON.stringify(words))
  })
})

test('rejects non-array input, empty words and non-lowercase letters', () => {
  assert.throws(() => parseInput('nope'), /JSON array/)
  assert.throws(() => parseInput('[]'), /between 1 and 500 words/)
  assert.throws(() => parseInput('["ab", ""]'), /between 1 and 500 characters/)
  assert.throws(() => parseInput('["Ab"]'), /lowercase letters only/)
})

test('frames name known phases and existing pseudocode lines, and the last frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const words of [['maps', 'aret', 'peno', 'stow'], ['moss', 'oak', 'reed'], ['q']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(words))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(['maps', 'aret', 'peno', 'stow']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on every enumerated list', () => {
  const inputs = allWordLists()
  const script = `${python}\nimport json,sys\nprint(json.dumps([valid_word_square(w) for w in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((words, index) => assert.equal(results[index], oracle(words), JSON.stringify(words)))
})
