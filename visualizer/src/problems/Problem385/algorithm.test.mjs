import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: JSON.parse of the serialization (no spaces in the input alphabet).
const oracle = s => JSON.parse(s)

// Deterministic generator of nested values, serialized without spaces.
function makeGenerator(seed) {
  let state = seed
  const rand = m => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % m }
  const value = depth => {
    if (depth > 3 || rand(3) === 0) return rand(2) ? rand(2000) - 1000 : -rand(50)
    const length = rand(4)
    return Array.from({ length }, () => value(depth + 1))
  }
  return () => value(0)
}

const CASES = [
  '27', '-482', '0', '[]', '[[]]', '[[],[[]]]', '[-1,2]', '[123,[4,[5,[6]]],-7]',
  '[27,[-4,[],[8,13]],0,[6,[-9]]]',
]
const generated = makeGenerator(2025)
for (let k = 0; k < 150; k++) CASES.push(JSON.stringify(generated()))
const serializedCases = CASES.filter(s => s.length <= 120)

test('every case parses to the same value as the JSON oracle', () => {
  for (const s of serializedCases) {
    const run = buildTrace(parseInput(s))
    assert.deepEqual(run.result, oracle(s), `s=${s}`)
  }
})

test('invalid text is rejected with a clear message', () => {
  assert.throws(() => parseInput(''), /Enter/)
  assert.throws(() => parseInput('[1,2'), /well-formed/)
  assert.throws(() => parseInput('[1 2]'), /Use only/)
  assert.throws(() => parseInput('[1,]'), /well-formed/)
  assert.throws(() => parseInput('-'), /well-formed/)
  assert.throws(() => parseInput('[' + '1,'.repeat(70) + '1]'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['27', '-482', '[]', '[[],[[]]]', '[27,[-4,[],[8,13]],0,[6,[-9]]]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(s))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
  // Stack snapshots are independent copies: an early frame never shows later values.
  const run = buildTrace('[1,[2]]')
  const deepest = run.frames.find(frame => frame.stack.length === 2)
  assert.deepEqual(deepest.stack, [[1], []])
  assert.deepEqual(run.frames[0].stack, [])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('[1,[2,3]]').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python deserialize agrees with the oracle on the case set', () => {
  const list = serializedCases.map(s => JSON.stringify(s))
  const script = `${python}\nimport json,sys\nprint(json.dumps([deserialize(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(serializedCases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  serializedCases.forEach((s, index) => assert.deepEqual(results[index], oracle(s), `s=${s}`))
  assert.ok(list.length > 0)
})
