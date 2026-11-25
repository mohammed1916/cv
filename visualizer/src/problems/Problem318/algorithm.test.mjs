import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: compare letter sets with JavaScript Set intersection (no bit operations),
// over every pair, and take the largest product of lengths.
function oracle(words) {
  const sets = words.map(word => new Set(word))
  let best = 0
  for (let i = 0; i < words.length; i += 1) {
    for (let j = i + 1; j < words.length; j += 1) {
      const shared = [...sets[i]].some(ch => sets[j].has(ch))
      if (!shared) best = Math.max(best, words[i].length * words[j].length)
    }
  }
  return best
}

function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

test('hand-picked word lists match the set-intersection oracle', () => {
  const cases = [
    ['abcw', 'baz', 'foo', 'bar', 'xtfn', 'abcdef'],
    ['a', 'ab', 'abc', 'abcd'],
    ['aaa', 'bbb', 'ccc'],
    ['brick', 'stone', 'flame', 'quest', 'pond', 'rhythm', 'jazz'],
    ['aaaa', 'bbbbb', 'cc'],
    ['ab', 'cd'],
  ]
  for (const words of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ words }))).result, oracle(words), JSON.stringify(words))
  }
})

test('random word lists match the set-intersection oracle', () => {
  const random = seeded(318)
  for (let trial = 0; trial < 300; trial += 1) {
    const count = 2 + Math.floor(random() * 7)
    const words = Array.from({ length: count }, () => {
      const length = 1 + Math.floor(random() * 6)
      let word = ''
      for (let i = 0; i < length; i += 1) word += String.fromCharCode(97 + Math.floor(random() * 6))
      return word
    })
    assert.equal(buildTrace({ words }).result, oracle(words), JSON.stringify(words))
  }
})

test('rejects invalid input, the visual cap, and official-constraint violations', () => {
  assert.throws(() => parseInput('{"words": ["Abc", "de"]}'), /lowercase/)
  assert.throws(() => parseInput('{"words": ["abc"]}'), /between 2 and 1000/)
  assert.throws(() => parseInput('{"words": ["", "abc"]}'), /lowercase/)
  assert.throws(() => parseInput(JSON.stringify({ words: Array(11).fill('ab') })), /Visual limit/)
  // The solver itself accepts more words than the visual cap.
  const many = Array.from({ length: 40 }, (_, i) => String.fromCharCode(97 + (i % 26)))
  assert.equal(buildTrace({ words: many }).result, oracle(many))
})

test('frames use known phases, valid pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ words: ['brick', 'stone', 'flame', 'jazz'] }))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).best, run.result)
})

test('every pseudocode line used by a frame maps to a Python line that exists', () => {
  const pythonLines = python.split('\n').length
  const used = new Set(buildTrace({ words: ['ab', 'cd', 'abc'] }).frames.map(frame => frame.activeLine))
  for (const line of used) {
    assert.ok(pythonLineMap[line], `missing map for line ${line}`)
    assert.ok(pythonLineMap[line] <= pythonLines, `line ${line} maps past the Python source`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [
    ['abcw', 'baz', 'foo', 'bar', 'xtfn', 'abcdef'],
    ['aaa', 'ab', 'ac', 'ad'],
    ['aaaa', 'bbbbb', 'cc'],
    ['brick', 'stone', 'flame', 'quest', 'pond', 'rhythm', 'jazz'],
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_product(x) for x in json.loads(sys.argv[1])]))`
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
