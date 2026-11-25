import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep a plain list of stored words and answer each query by scanning it.
function oracle(ops) {
  const stored = []
  return ops.map(({ kind, word }) => {
    if (kind === 'insert') {
      stored.push(word)
      return null
    }
    if (kind === 'search') return stored.includes(word)
    return stored.some(entry => entry.startsWith(word))
  })
}

const presets = [
  [{ kind: 'insert', word: 'apple' }, { kind: 'insert', word: 'apply' }, { kind: 'insert', word: 'apricot' }],
  [{ kind: 'insert', word: 'apple' }, { kind: 'search', word: 'apple' }, { kind: 'search', word: 'appl' }, { kind: 'startsWith', word: 'appl' }],
  [{ kind: 'insert', word: 'apple' }, { kind: 'search', word: 'cedar' }, { kind: 'startsWith', word: 'cedar' }],
  [{ kind: 'search', word: 'a' }, { kind: 'startsWith', word: 'a' }],
  [{ kind: 'insert', word: 'a' }, { kind: 'insert', word: 'ab' }, { kind: 'search', word: 'ab' }, { kind: 'search', word: 'b' }, { kind: 'startsWith', word: 'abc' }],
]

// Deterministic pseudo-random operation lists over the alphabet {a, b, c}, including repeated and prefix words.
function randomOps(count, seed) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state
  }
  const kinds = ['insert', 'search', 'startsWith']
  const word = () => {
    const length = 1 + (next() % 4)
    let text = ''
    for (let i = 0; i < length; i++) text += 'abc'[next() % 3]
    return text
  }
  const cases = []
  for (let c = 0; c < count; c++) {
    const size = 1 + (next() % 12)
    const ops = []
    for (let i = 0; i < size; i++) ops.push({ kind: kinds[next() % 3], word: word() })
    cases.push(ops)
  }
  return cases
}

test('solver outputs match the stored-word oracle on the presets', () => {
  for (const ops of presets) {
    assert.deepEqual(buildTrace(ops).result, oracle(ops), JSON.stringify(ops))
  }
})

test('solver outputs match the oracle on deterministic random operation lists', () => {
  for (const ops of randomOps(400, 7)) {
    assert.deepEqual(buildTrace(ops).result, oracle(ops), JSON.stringify(ops))
  }
})

test('input parsing accepts one operation per line and rejects invalid input', () => {
  assert.deepEqual(parseInput('insert apple\nsearch app\nstartsWith ap\n'), [
    { kind: 'insert', word: 'apple' }, { kind: 'search', word: 'app' }, { kind: 'startsWith', word: 'ap' },
  ])
  assert.throws(() => parseInput(''), /one operation per line/)
  assert.throws(() => parseInput('delete apple'), /must be "insert word"/)
  assert.throws(() => parseInput('insert Apple'), /lowercase letters/)
  assert.throws(() => parseInput('insert '), /lowercase letters/)
  assert.throws(() => parseInput('insert abcdefghijklm'), /up to 12 letters/)
  assert.throws(() => parseInput(Array.from({ length: 31 }, () => 'insert a').join('\n')), /up to 30 operations/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the outputs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const ops of [...presets, ...randomOps(30, 11)]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(ops))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.outputs, run.result)
    // Snapshots are independent: the node count never shrinks across frames.
    for (let index = 1; index < run.frames.length; index++) {
      assert.ok(run.frames[index].nodes.length >= run.frames[index - 1].nodes.length)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random operation lists', () => {
  const cases = [...presets, ...randomOps(120, 3)]
  const script = `${python}
import json, sys
out = []
for ops in json.loads(sys.argv[1]):
    trie = Trie()
    answers = []
    for kind, word in ops:
        if kind == 'insert':
            trie.insert(word)
            answers.append(None)
        elif kind == 'search':
            answers.append(trie.search(word))
        else:
            answers.append(trie.starts_with(word))
    out.append(answers)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases.map(ops => ops.map(op => [op.kind, op.word])))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((ops, index) => assert.deepEqual(results[index], oracle(ops), JSON.stringify(ops)))
})
