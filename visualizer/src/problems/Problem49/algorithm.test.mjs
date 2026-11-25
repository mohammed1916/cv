import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: group by a 26-letter count signature instead of sorted letters.
function oracle(words) {
  const groups = new Map()
  for (const word of words) {
    const counts = new Array(26).fill(0)
    for (const ch of word) counts[ch.charCodeAt(0) - 97] += 1
    const signature = counts.join(',')
    if (!groups.has(signature)) groups.set(signature, [])
    groups.get(signature).push(word)
  }
  return [...groups.values()]
}

// Order-independent view: each group sorted, then the groups sorted.
function normalise(groups) {
  return groups.map(group => [...group].sort()).map(group => JSON.stringify(group)).sort()
}

function randomWords(seed, count) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state }
  const alphabet = 'abc'
  const words = []
  for (let i = 0; i < count; i++) {
    const length = next() % 4
    let word = ''
    for (let j = 0; j < length; j++) word += alphabet[next() % alphabet.length]
    words.push(word)
  }
  return words
}

test('groups match the signature oracle on the authored presets', () => {
  const presets = [
    ['care', 'stone', 'race', 'tones', 'acre', 'notes', 'care', 'reed', 'deer'],
    ['', '', 'a'],
    ['q', 'r', 'q', 's', 'r'],
    ['birch', 'maple', 'cedar'],
    ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'],
  ]
  for (const words of presets) {
    const run = buildTrace(parseInput(JSON.stringify(words)))
    assert.deepEqual(normalise(run.result), normalise(oracle(words)), JSON.stringify(words))
  }
})

test('groups match the oracle on many small random inputs', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const words = randomWords(seed, 1 + (seed % 12))
    const run = buildTrace(parseInput(JSON.stringify(words)))
    assert.deepEqual(normalise(run.result), normalise(oracle(words)), `seed=${seed}`)
  }
})

test('rejects input that is not a JSON array of lowercase words, and words beyond the visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('["Ab"]'), /lowercase/)
  assert.throws(() => parseInput('[1]'), /JSON array of strings/)
  assert.throws(() => parseInput(JSON.stringify(Array(13).fill('a'))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame matches the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const words of [[], ['a'], ['ab', 'ba', 'c'], ['eat', 'tea', 'tan', 'ate', 'nat', 'bat']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(words))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.groups.map(group => group.words), run.result)
  }
})

test('each frame snapshot holds only the groups formed so far', () => {
  const run = buildTrace(['ab', 'ba', 'c'])
  const groupCounts = run.frames.map(frame => frame.groups.reduce((sum, group) => sum + group.words.length, 0))
  // init, then four frames per word (pick, sort, group step, append), then done.
  assert.deepEqual(groupCounts, [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(['eat', 'tea']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[], [''], ['a'], ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], ['', '', 'a'], ['q', 'r', 'q', 's', 'r'], randomWords(7, 12)]
  const script = `${python}\nimport json,sys\nprint(json.dumps(group_anagrams(json.loads(sys.argv[1]))))`
  for (const words of inputs) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify(words)], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') return // python3 is unavailable on this machine
      throw error
    }
    assert.deepEqual(normalise(JSON.parse(out)), normalise(oracle(words)), JSON.stringify(words))
  }
})
