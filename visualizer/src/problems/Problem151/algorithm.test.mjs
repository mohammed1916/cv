import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: split on single spaces, drop the empty pieces, reverse, and join.
const oracle = s => s.split(' ').filter(word => word.length > 0).reverse().join(' ')

test('extra and leading or trailing spaces never create words', () => {
  assert.equal(buildTrace('  the sky  is blue ').result, 'blue is sky the')
  assert.equal(buildTrace('  meadow  ').result, 'meadow')
})

test('a single letter and equal words keep a valid result', () => {
  assert.equal(buildTrace('a').result, 'a')
  assert.equal(buildTrace('same same same').result, 'same same same')
})

test('generated sentences match the split-and-reverse oracle', () => {
  let seed = 5
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  const alphabet = 'abcXYZ019'
  for (let t = 0; t < 400; t++) {
    let s = ''
    const length = 1 + rnd(40)
    for (let k = 0; k < length; k++) s += rnd(4) === 0 ? ' ' : alphabet[rnd(alphabet.length)]
    if (!/[^ ]/.test(s)) continue
    assert.equal(buildTrace(s).result, oracle(s), JSON.stringify(s))
  }
})

test('parseInput enforces the official alphabet, the at-least-one-word rule and the visual limit', () => {
  assert.throws(() => parseInput('hello, world'), /letters, digits and spaces/)
  assert.throws(() => parseInput('     '), /at least one word/)
  assert.throws(() => parseInput('a'.repeat(61)), /Visual limit/)
  assert.equal(parseInput('Ab 12'), 'Ab 12')
})

test('frames name known phases, real pseudocode lines and mapped Python lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(' ember   fjord glade '))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).words.join(' '), run.result.split(' ').join(' '))
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = ['  the sky  is blue ', 'a', 'same same same', 'lanterns   beside the quiet   river', '  meadow  ']
  const script = `${python}\nimport json,sys\nprint(json.dumps([reverse_words(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
