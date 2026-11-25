import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count each distinct word with filter, then order by count (desc) and word (asc).
function oracle(text) {
  const words = text.split(/\s+/).filter(Boolean)
  const distinct = [...new Set(words)].sort()
  return distinct
    .map(word => ({ word, count: words.filter(w => w === word).length }))
    .sort((a, b) => b.count - a.count || (a.word < b.word ? -1 : a.word > b.word ? 1 : 0))
    .map(pair => `${pair.word} ${pair.count}`)
}

const samples = [
  'moss pine moss\nriver pine moss\ncedar river pine moss',
  'oak birch reed',
  'mist mist mist mist',
  '   spaced    out   words  ',
  '',
  'a b a c b a',
  'Zeta alpha Zeta beta alpha Zeta',
]

test('matches the filter-count oracle on the sample texts', () => {
  for (const text of samples) {
    assert.deepEqual(buildTrace(parseInput(text)).result, oracle(text), JSON.stringify(text))
  }
})

test('repeated whitespace never creates empty words', () => {
  assert.deepEqual(buildTrace(parseInput('  a   a\n\n b  ')).result, ['a 2', 'b 1'])
})

test('rejects non-ASCII words and more words than the visual limit', () => {
  assert.throws(() => parseInput('café latte'), /printable ASCII/)
  assert.throws(() => parseInput(new Array(65).fill('w').join(' ')), /visual limit/)
})

test('frames use known phases and existing pseudocode lines, and the done frame holds the output', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(samples[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the sample texts', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([word_frequency(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  samples.forEach((text, index) => assert.deepEqual(results[index], oracle(text), JSON.stringify(text)))
})
