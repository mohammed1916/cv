import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each distinct word, try every starting cell and every path that spells it
// (no trie, no pruning). Returns the set of words that exist in the grid.
function oracleWords(board, words) {
  const rows = board.length
  const cols = board[0].length
  const existsWord = word => {
    const used = Array.from({ length: rows }, () => Array(cols).fill(false))
    const walk = (i, j, k) => {
      if (board[i][j] !== word[k]) return false
      if (k === word.length - 1) return true
      used[i][j] = true
      for (const [di, dj] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        const ni = i + di
        const nj = j + dj
        if (ni >= 0 && ni < rows && nj >= 0 && nj < cols && !used[ni][nj] && walk(ni, nj, k + 1)) {
          used[i][j] = false
          return true
        }
      }
      used[i][j] = false
      return false
    }
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) if (walk(i, j, 0)) return true
    return false
  }
  return [...new Set(words)].filter(existsWord).sort()
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('random small boards: the trace finds exactly the words the oracle finds, each once', () => {
  const random = seeded(212)
  const letters = 'abc'
  for (let trial = 0; trial < 200; trial++) {
    const rows = 1 + Math.floor(random() * 3)
    const cols = 1 + Math.floor(random() * 3)
    const board = Array.from({ length: rows }, () => Array.from({ length: cols }, () => letters[Math.floor(random() * 3)]))
    const words = Array.from({ length: 1 + Math.floor(random() * 5) }, () => {
      const length = 1 + Math.floor(random() * 4)
      return Array.from({ length }, () => letters[Math.floor(random() * 3)]).join('')
    })
    const run = buildTrace({ board, words })
    assert.equal(new Set(run.result).size, run.result.length, 'no duplicates')
    assert.deepEqual([...run.result].sort(), oracleWords(board, words), JSON.stringify({ board, words }))
  }
})

test('documented sample agrees with the oracle and reports shared prefixes correctly', () => {
  const board = [['p', 'i', 'n', 'e'], ['a', 'x', 'a', 'r'], ['t', 'h', 'i', 'v'], ['m', 'o', 's', 's']]
  const words = ['pine', 'pin', 'path', 'moss', 'river', 'oak']
  const run = buildTrace({ board, words })
  assert.deepEqual([...run.result].sort(), oracleWords(board, words))
  assert.deepEqual([...run.result].sort(), ['moss', 'path', 'pin', 'pine'].sort())
})

test('parseInput accepts the documented form and rejects invalid values', () => {
  assert.deepEqual(parseInput('[["a","b"],["c","d"]], ["ab"]'), { board: [['a', 'b'], ['c', 'd']], words: ['ab'] })
  assert.throws(() => parseInput('[["a","b"]]'), /exactly two values/)
  assert.throws(() => parseInput('[["a","b"],["c"]], ["ab"]'), /same length/)
  assert.throws(() => parseInput('[["A"]], ["a"]'), /single lowercase letters/)
  assert.throws(() => parseInput('[["a"]], ["abcdefghijk"]'), /1-10 lowercase letters/)
  assert.throws(() => parseInput('[["a"]], []'), /1-8 words/)
  assert.throws(() => parseInput('[["a","b","c","d","e"]], ["a"]'), /1-4 cells/)
  assert.throws(() => parseInput('[["a"]], ["a"'), /Use the form/)
})

test('frames name known phases and existing pseudocode lines; the path never repeats a cell', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[["o","a"],["e","t"]], ["oat","tea","eat"]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).result, run.result)
  for (const frame of run.frames) {
    const keys = frame.path.map(cell => cell.join(','))
    assert.equal(new Set(keys).size, keys.length, 'a path visits a cell once')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[["a","b"]], ["ab"]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle and with the trace on representative boards', () => {
  const cases = [
    { board: [['p', 'i', 'n', 'e'], ['a', 'x', 'a', 'r'], ['t', 'h', 'i', 'v'], ['m', 'o', 's', 's']], words: ['pine', 'pin', 'path', 'moss', 'river', 'oak'] },
    { board: [['q', 'r'], ['s', 't']], words: ['oak', 'pine'] },
    { board: [['a', 'a'], ['a', 'a']], words: ['a', 'aa', 'aaa', 'aaaa'] },
    { board: [['z']], words: ['z', 'zz'] },
  ]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([find_words(c['board'], c['words']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => {
    assert.deepEqual([...results[index]].sort(), oracleWords(c.board, c.words), `case ${index}`)
    assert.deepEqual(results[index], buildTrace(c).result, `order case ${index}`)
  })
})
