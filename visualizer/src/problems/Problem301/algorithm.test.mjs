import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subset of parentheses to delete, keep the valid results that
// use the fewest deletions, and return them sorted.
function isValid(text) {
  let depth = 0
  for (const ch of text) {
    if (ch === '(') depth += 1
    else if (ch === ')') {
      depth -= 1
      if (depth < 0) return false
    }
  }
  return depth === 0
}

function oracle(s) {
  const positions = [...s].flatMap((ch, index) => (ch === '(' || ch === ')' ? [index] : []))
  let best = Infinity
  const found = new Set()
  for (let mask = 0; mask < 1 << positions.length; mask += 1) {
    const drop = new Set(positions.filter((_, bit) => mask & (1 << bit)))
    const text = [...s].filter((_, index) => !drop.has(index)).join('')
    if (!isValid(text)) continue
    if (drop.size < best) {
      best = drop.size
      found.clear()
    }
    if (drop.size === best) found.add(text)
  }
  return [...found].sort()
}

const SAMPLES = ['()())()', '(a)())()', ')(', '()', 'cedar', ')ab(c)d(', '(a(b))c)()(d', '((()', '(((', ')))(', 'a)b(c)d']

test('every sample matches the subset oracle after sorting', () => {
  for (const s of SAMPLES) {
    const run = buildTrace(s)
    assert.deepEqual([...run.result].sort(), oracle(s), `s=${s}`)
  }
})

test('rejects inputs outside the official constraints and the visual cap', () => {
  assert.throws(() => parseInput('"()"'), /Use \{ "s"/)
  assert.throws(() => parseInput('{"s": 5}'), /Use \{ "s"/)
  assert.throws(() => parseInput('{"s": ""}'), /1 <= s.length/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(26) })), /1 <= s.length <= 25/)
  assert.throws(() => parseInput('{"s": "A(b)"}'), /lowercase letters/)
  assert.throws(() => parseInput(JSON.stringify({ s: '()'.repeat(11) })), /at most 20/)
  assert.throws(() => parseInput(JSON.stringify({ s: '()'.repeat(7) })), /Visual limit/)
  assert.equal(parseInput('{"s": "(map)(le)"}'), '(map)(le)')
})

test('frames name known phases, existing pseudocode lines, and a final result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of SAMPLES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(s))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.results, run.result)
    // Snapshots are independent: results only grow from frame to frame.
    for (let index = 1; index < run.frames.length; index += 1) {
      assert.ok(run.frames[index].results.length >= run.frames[index - 1].results.length)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('(a)())()').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: sorted(remove_invalid_parentheses(s)) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(SAMPLES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of SAMPLES) assert.deepEqual(results[s], oracle(s), `s=${s}`)
})
