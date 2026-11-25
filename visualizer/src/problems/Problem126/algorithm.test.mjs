import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build the graph by comparing every pair of words (no letter substitution),
// run BFS for distances, then enumerate every shortest path by walking back along distance-1 edges.
function oracle({ beginWord, endWord, wordList }) {
  const nodes = [...new Set([beginWord, ...wordList])]
  const differByOne = (a, b) => {
    if (a.length !== b.length) return false
    let diff = 0
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff++
    return diff === 1
  }
  // Intermediate and final words must come from the list; beginWord may be outside it.
  const inList = new Set(wordList)
  const usable = node => node === beginWord || inList.has(node)
  const dist = new Map([[beginWord, 0]])
  const queue = [beginWord]
  for (let head = 0; head < queue.length; head++) {
    const word = queue[head]
    for (const other of nodes) {
      if (!usable(other) || dist.has(other) || !differByOne(word, other)) continue
      dist.set(other, dist.get(word) + 1)
      queue.push(other)
    }
  }
  if (!dist.has(endWord) || !inList.has(endWord)) return []
  const paths = []
  const walk = (word, suffix) => {
    const path = [word, ...suffix]
    if (word === beginWord) return paths.push(path)
    for (const prev of nodes) {
      if (usable(prev) && dist.has(prev) && dist.get(prev) === dist.get(word) - 1 && differByOne(prev, word)) {
        walk(prev, path)
      }
    }
  }
  walk(endWord, [])
  return paths.sort((a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1
    return 0
  })
}

function rng(seed) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}

test('the presets-style walkthrough case gives the known set of shortest sequences', () => {
  const input = { beginWord: 'cold', endWord: 'warm', wordList: ['cord', 'card', 'ward', 'warm', 'wold', 'word', 'worm', 'sold'] }
  const run = buildTrace(parseInput(input))
  assert.deepEqual(run.result, oracle(input))
  assert.ok(run.result.length >= 2)
})

test('random small instances match the pairwise-graph oracle', () => {
  const random = rng(2026)
  const letters = 'abc'
  const word = len => Array.from({ length: len }, () => letters[Math.floor(random() * letters.length)]).join('')
  let nonEmpty = 0
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + Math.floor(random() * 3)
    const beginWord = word(length)
    let endWord = word(length)
    while (endWord === beginWord) endWord = word(length)
    const pool = new Set()
    const count = Math.min(1 + Math.floor(random() * 9), 3 ** length - 1)
    while (pool.size < count) {
      const candidate = word(length)
      if (candidate !== beginWord) pool.add(candidate)
    }
    if (random() < 0.8) pool.add(endWord)
    const wordList = [...pool]
    const input = { beginWord, endWord, wordList }
    const run = buildTrace(parseInput(input))
    assert.deepEqual(run.result, oracle(input), JSON.stringify(input))
    if (run.result.length) nonEmpty++
  }
  assert.ok(nonEmpty > 50, 'the random set should include reachable cases')
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('{"beginWord":"hit","endWord":"hit","wordList":["hot"]}'), /must differ/)
  assert.throws(() => parseInput('{"beginWord":"hit","endWord":"cogs","wordList":["hot"]}'), /same length/)
  assert.throws(() => parseInput('{"beginWord":"Hit","endWord":"cog","wordList":["hot"]}'), /lowercase/)
  assert.throws(() => parseInput('{"beginWord":"hit","endWord":"cog","wordList":["hot","hot"]}'), /repeat/)
  assert.throws(() => parseInput('{"beginWord":"hit","endWord":"cog","wordList":[]}'), /1 to 500/)
  assert.throws(() => parseInput('not json'), /object/)
})

test('frames use known phases, existing pseudocode lines and end with the full answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const input = { beginWord: 'cold', endWord: 'warm', wordList: ['cord', 'card', 'ward', 'warm', 'wold', 'word', 'worm', 'sold'] }
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input)))
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'done')
  assert.deepEqual(last.paths, run.result)
  assert.deepEqual(run.result, oracle(input))
  // Earlier snapshots never contain the final answer.
  run.frames.slice(0, -1).forEach(frame => assert.ok(frame.paths.length <= run.result.length))
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `missing map for line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [
    { beginWord: 'cold', endWord: 'warm', wordList: ['cord', 'card', 'ward', 'warm', 'wold', 'word', 'worm', 'sold'] },
    { beginWord: 'cold', endWord: 'warm', wordList: ['cord', 'card', 'ward'] },
    { beginWord: 'cab', endWord: 'dab', wordList: ['cob', 'dob', 'cat', 'dat', 'dab'] },
    { beginWord: 'aaaaa', endWord: 'bbbbb', wordList: ['aaaab', 'aaabb', 'aabbb', 'abbbb', 'bbbbb', 'aaaba'] },
    { beginWord: 'a', endWord: 'b', wordList: ['b'] },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_ladders(t['beginWord'], t['endWord'], t['wordList']) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => assert.deepEqual(results[index], oracle(input), `case ${index}`))
})
