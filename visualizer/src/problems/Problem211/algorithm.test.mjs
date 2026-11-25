import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep a plain list of added words and compare each search letter by letter.
function oracleAnswers(ops) {
  const words = []
  const answers = []
  for (const { op, word } of ops) {
    if (op === 'add') {
      words.push(word)
      continue
    }
    answers.push(words.some(stored => stored.length === word.length
      && [...word].every((char, index) => char === '.' || char === stored[index])))
  }
  return answers
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('random operation sequences match the list-scan oracle', () => {
  const random = seeded(211)
  const letters = 'ab'
  const pick = (alphabet) => alphabet[Math.floor(random() * alphabet.length)]
  for (let trial = 0; trial < 300; trial++) {
    const count = 1 + Math.floor(random() * 8)
    const ops = []
    for (let i = 0; i < count; i++) {
      const length = 1 + Math.floor(random() * 4)
      const isAdd = random() < 0.5
      const alphabet = isAdd ? letters : `${letters}.`
      const word = Array.from({ length }, () => pick(alphabet)).join('')
      ops.push({ op: isAdd ? 'add' : 'search', word })
    }
    const text = ops.map(({ op, word }) => `${op} ${word}`).join('; ')
    const run = buildTrace(parseInput(text))
    assert.deepEqual(run.result, oracleAnswers(ops), text)
  }
})

test('the documented example patterns agree with the oracle', () => {
  const text = 'add bad; add dad; add mad; search pad; search bad; search .ad; search b..; search ...; search ..; search .a.'
  const ops = parseInput(text)
  assert.deepEqual(buildTrace(ops).result, oracleAnswers(ops))
  assert.deepEqual(buildTrace(ops).result, [false, true, true, true, true, false, true])
})

test('parseInput accepts the documented form and rejects invalid operations', () => {
  assert.deepEqual(parseInput('add bad; search b..'), [{ op: 'add', word: 'bad' }, { op: 'search', word: 'b..' }])
  assert.throws(() => parseInput(''), /at least one operation/)
  assert.throws(() => parseInput('insert bad'), /must be "add word" or "search pattern"/)
  assert.throws(() => parseInput('add b.d'), /1-25 lowercase letters/)
  assert.throws(() => parseInput('add Bad'), /1-25 lowercase letters/)
  assert.throws(() => parseInput(`add ${'a'.repeat(26)}`), /1-25 lowercase letters/)
  assert.throws(() => parseInput(Array(11).fill('add a').join('; ')), /at most 10/)
})

test('frames name known phases and existing pseudocode lines; the trie copy never includes later nodes', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const text = 'add bad; add dad; add mad; search b..; search .a.'
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).answers, run.result)
  let previous = 0
  for (const frame of run.frames) {
    assert.ok(frame.nodes.length >= previous, 'trie only grows')
    previous = frame.nodes.length
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('add ab; search a.')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python WordDictionary agrees with the oracle on the same operation sequences', () => {
  const cases = [
    'add bad; add dad; add mad; search pad; search bad; search .ad; search b..',
    'add river; search river; search rive; search r....; search .....',
    'search a; add a; search a; search .; add ab; search a.',
  ]
  const driver = `${python}
import json,sys
cases=json.loads(sys.argv[1])
out=[]
for ops in cases:
    d=WordDictionary(); answers=[]
    for op, word in ops:
        if op=='add': d.addWord(word)
        else: answers.append(d.search(word))
    out.append(answers)
print(json.dumps(out))`
  const payload = cases.map(text => parseInput(text).map(({ op, word }) => [op, word]))
  let out
  try {
    out = execFileSync('python3', ['-c', driver, JSON.stringify(payload)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((text, index) => assert.deepEqual(results[index], oracleAnswers(parseInput(text)), text))
})
