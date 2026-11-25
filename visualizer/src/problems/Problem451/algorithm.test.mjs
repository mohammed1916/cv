import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/sort-characters-by-frequency.js'

// Independent oracle: the output is a permutation of the input, each character forms one
// contiguous block, and the block sizes equal the letter counts sorted in descending order.
function assertGroupedByCount(s, result) {
  assert.equal([...result].sort().join(''), [...s].sort().join(''), 'output is a permutation of the input')
  const counts = {}
  for (const ch of s) counts[ch] = (counts[ch] ?? 0) + 1
  const expected = Object.values(counts).sort((a, b) => b - a)
  const blocks = []
  for (const ch of result) {
    const last = blocks.at(-1)
    if (last && last.ch === ch) last.n++
    else blocks.push({ ch, n: 1 })
  }
  assert.equal(new Set(blocks.map(block => block.ch)).size, blocks.length, 'each character forms one block')
  assert.deepEqual(blocks.map(block => block.n), expected, 'blocks are in descending count order')
}

function lcg(seed) {
  let x = seed
  return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648
}

test('presets and seeded random strings satisfy the grouping oracle', () => {
  const inputs = presets.map(preset => preset.s)
  const rand = lcg(451)
  for (let k = 0; k < 200; k++) {
    const length = 1 + Math.floor(rand() * 12)
    let s = ''
    for (let i = 0; i < length; i++) s += 'abcAB1'[Math.floor(rand() * 6)]
    inputs.push(s)
  }
  for (const s of inputs) assertGroupedByCount(s, buildTrace(parseInput(s)).result)
})

test('frames pass the workspace contract and each snapshot shows only its own progress', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['tree', 'z', 'mmmnnnnopppppQQrr']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    for (const frame of run.frames) {
      if (frame.phase === 'counting') {
        assert.equal(frame.tally.reduce((sum, [, n]) => sum + n, 0), frame.index)
      }
    }
    assert.equal(run.frames[0].order, null)
    assert.equal(run.frames[0].result, '')
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('mississippi')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects empty input and the visual length limit', () => {
  assert.throws(() => parseInput('   '), /at least one character/)
  assert.throws(() => parseInput('a'.repeat(61)), /at most 60/)
})

test('Python solution agrees with the grouping oracle', () => {
  const inputs = [...presets.map(preset => preset.s), 'aaabbc', 'xyzxyzxyz']
  const script = `${python}\nimport json, sys\nprint(json.dumps([frequency_sort(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((s, i) => assertGroupedByCount(s, results[i]))
})
