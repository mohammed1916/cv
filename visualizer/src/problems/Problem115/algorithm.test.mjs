import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subset of positions in s and count the ones that spell t.
function oracle(s, t) {
  let count = 0
  for (let mask = 0; mask < 2 ** s.length; mask++) {
    let spelled = ''
    for (let i = 0; i < s.length; i++) if (mask & (1 << i)) spelled += s[i]
    if (spelled === t) count++
  }
  return count
}

function lcg(seed) {
  let state = seed
  return n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 8) % n }
}
function randomString(rnd, length, alphabet) {
  return Array.from({ length }, () => alphabet[rnd(alphabet.length)]).join('')
}

test('the final count matches exhaustive position choices on fixed pairs', () => {
  const pairs = [['rabbbit', 'rabbit'], ['babgbag', 'bag'], ['aaaaa', 'aa'], ['mmmmmm', 'mmm'], ['forest', 'stone'], ['a', 'b'], ['cedar', 'cedar'], ['oak', 'oaks']]
  for (const [s, t] of pairs) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ s, t }))).result, oracle(s, t), `${s} / ${t}`)
  }
})

test('random strings over a small alphabet match the oracle', () => {
  const rnd = lcg(115)
  for (let trial = 0; trial < 300; trial++) {
    const s = randomString(rnd, 1 + rnd(11), 'ab')
    const t = randomString(rnd, 1 + rnd(5), 'ab')
    assert.equal(buildTrace(parseInput(JSON.stringify({ s, t }))).result, oracle(s, t), `${s} / ${t}`)
  }
})

test('each frame is a complete table snapshot that never shows later cells', () => {
  const run = buildTrace(parseInput(JSON.stringify({ s: 'babgbag', t: 'bag' })))
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  assertWorkspaceRun(algorithm, run)
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'done')
  assert.equal(last.table.at(-1).at(-1), run.result)
  // Filled values only grow over time, and each frame's table is a fresh array.
  for (let f = 1; f < run.frames.length; f++) {
    run.frames[f].table.forEach((row, i) => row.forEach((value, j) => assert.ok(value >= run.frames[f - 1].table[i][j], `frame ${f} cell ${i},${j}`)))
  }
  assert.notEqual(run.frames[0].table, run.frames[1].table)
})

test('match frames point at the Python line that adds the ways', () => {
  const run = buildTrace(parseInput(JSON.stringify({ s: 'rabbbit', t: 'rabbit' })))
  for (const frame of run.frames.filter(f => f.phase === 'match')) assert.equal(frame.pythonLine, 10)
})

test('validation rejects malformed or oversized input', () => {
  assert.throws(() => parseInput('nope'), /JSON/)
  assert.throws(() => parseInput('{"s":"a"}'), /string fields/)
  assert.throws(() => parseInput('{"s":"","t":"a"}'), /at least one character/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(31), t: 'a' })), /at most 30/)
})

test('Python solution agrees with the oracle', () => {
  const rnd = lcg(9)
  const pairs = [['rabbbit', 'rabbit'], ['a', 'a'], ['abc', 'd']]
  for (let i = 0; i < 40; i++) pairs.push([randomString(rnd, 1 + rnd(10), 'abc'), randomString(rnd, 1 + rnd(4), 'abc')])
  const script = `${python}\nimport json, sys\nprint(json.dumps([num_distinct(s, t) for s, t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  JSON.parse(out).forEach((value, i) => assert.equal(value, oracle(...pairs[i]), pairs[i].join(' / ')))
})
