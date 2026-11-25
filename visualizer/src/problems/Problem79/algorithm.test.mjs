import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/word-search.js'

// Independent oracle: enumerate every sequence of distinct adjacent cells of the word's length
// (no early exit, no shared search code) and check whether one spells the word.
function oracle(board, word) {
  const rows = board.length
  const cols = board[0].length
  const L = word.length
  const extend = (cells, seen) => {
    if (cells.length === L) return true
    const [r, c] = cells[cells.length - 1]
    for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue
      const key = nr * cols + nc
      if (seen.has(key) || board[nr][nc] !== word[cells.length]) continue
      seen.add(key)
      const ok = extend([...cells, [nr, nc]], seen)
      seen.delete(key)
      if (ok) return true
    }
    return false
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] !== word[0]) continue
      if (extend([[r, c]], new Set([r * cols + c]))) return true
    }
  }
  return false
}

function seeded(seed) {
  let state = seed
  return (limit) => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state % limit
  }
}

test('seeded small boards and words match the path-enumeration oracle', () => {
  const next = seeded(42)
  let trues = 0
  for (let trial = 0; trial < 300; trial++) {
    const rows = 1 + next(3)
    const cols = 1 + next(3)
    const board = Array.from({ length: rows }, () => Array.from({ length: cols }, () => 'ab'[next(2)]))
    const word = Array.from({ length: 1 + next(5) }, () => 'ab'[next(2)]).join('')
    const expected = oracle(board, word)
    if (expected) trues += 1
    assert.equal(buildTrace({ board, word }).result, expected, `board=${JSON.stringify(board)} word=${word}`)
  }
  assert.ok(trues > 0 && trues < 300, 'the seeded cases should include both answers')
})

test('authored presets give the expected answers and satisfy the frame contract', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const input = { board: preset.board, word: preset.word }
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.result, oracle(preset.board, preset.word), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('a found path never reuses a cell', () => {
  const run = buildTrace({ board: [['R', 'I', 'V', 'E', 'R'], ['A', 'X', 'X', 'X', 'B'], ['N', 'X', 'X', 'X', 'A'], ['S', 'T', 'O', 'N', 'E']], word: 'RIVERBAENOTS' })
  assert.equal(run.result, true)
  const widest = run.frames.reduce((best, frame) => (frame.path.length > best.path.length ? frame : best))
  const keys = widest.path.map(([r, c]) => `${r},${c}`)
  assert.equal(new Set(keys).size, keys.length)
})

test('rejects malformed boards, words and oversize inputs', () => {
  assert.throws(() => parseInput('{"board":[["A"],["B","C"]],"word":"AB"}'), /same width/)
  assert.throws(() => parseInput('{"board":[["1"]],"word":"1"}'), /single English letters/)
  assert.throws(() => parseInput('{"board":[["A"]],"word":""}'), /non-empty/)
  assert.throws(() => parseInput('{"board":[["A"]],"word":"ABCDEFGHIJKLMNOP"}'), /at most 15/)
  assert.throws(() => parseInput('{"board":[["A","B","C","D","E","F"]],"word":"A"}'), /Visual limit/)
  assert.throws(() => parseInput('nope'), /Enter JSON/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ board: [['A', 'B'], ['C', 'D']], word: 'ABDC' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on small and preset boards', () => {
  const cases = [
    { board: [['A']], word: 'A' },
    { board: [['A', 'B'], ['C', 'D']], word: 'ABDC' },
    { board: [['A', 'B'], ['C', 'D']], word: 'ABAC' },
    { board: [['A', 'B'], ['C', 'D']], word: 'ABCD' },
    ...presets.map(preset => ({ board: preset.board, word: preset.word })),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([exist(c['board'], c['word']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.board, c.word), `word=${c.word}`))
})
