import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, WINDOW } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authored from '../../config/examples/repeated-dna-sequences.js'

// Independent oracle: count every window in a Map, then keep those counted at least twice.
function oracle(s) {
  const counts = new Map()
  for (let i = 0; i + WINDOW <= s.length; i++) {
    const window = s.slice(i, i + WINDOW)
    counts.set(window, (counts.get(window) ?? 0) + 1)
  }
  return [...counts].filter(([, count]) => count >= 2).map(([window]) => window)
}

// Deterministic pseudo-random sequences over a small alphabet, so repeats are common.
function sequences(seed, count) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
  const out = []
  for (let t = 0; t < count; t++) {
    const length = 1 + Math.floor(next() * 40)
    out.push(Array.from({ length }, () => 'ACGT'[Math.floor(next() * 2)]).join(''))
  }
  return out
}

const PRESETS = authored.map(ex => ex.input[0])
const ALL = [...PRESETS, ...sequences(41, 120), 'A'.repeat(10), 'A'.repeat(11), 'ACGTACGTAC']

const sorted = list => [...list].sort()

test('solver result matches the window-count oracle on presets and generated sequences', () => {
  for (const s of ALL) {
    assert.deepEqual(sorted(buildTrace(parseInput(s)).result), sorted(oracle(s)), s)
  }
})

test('each repeated window is reported once, even when it repeats several times', () => {
  const run = buildTrace(parseInput('A'.repeat(12)))
  assert.deepEqual(run.result, ['A'.repeat(10)])
})

test('overlapping windows count: a repeat can start inside an earlier window', () => {
  const run = buildTrace(parseInput('ACGTACGTACGTACGT'))
  assert.ok(run.result.includes('ACGTACGTAC'))
})

test('sequences shorter than a window have no windows and an empty result', () => {
  assert.deepEqual(buildTrace(parseInput('ACGTAC')).result, [])
})

test('rejects empty text and letters other than A, C, G, T', () => {
  assert.throws(() => parseInput(''), /empty/)
  assert.throws(() => parseInput('ACGN'), /A, C, G and T/)
  assert.throws(() => parseInput('acgt'), /A, C, G and T/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ALL.slice(0, 12)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.repeated, run.result)
    // Window positions only move forward, and each frame copies its sets.
    const positions = run.frames.map(f => f.i).filter(i => i >= 0)
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(PRESETS[0])).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle (as a set, since its list order is arbitrary)', (t) => {
  const script = `${python}\nimport json,sys\nprint(json.dumps(find_repeated_dna_sequences(json.loads(sys.argv[1]))))`
  for (const s of ALL.slice(0, 25)) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify(s)], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') { t.skip('python3 not installed'); return }
      throw error
    }
    assert.deepEqual(sorted(JSON.parse(out)), sorted(oracle(s)), s)
  }
})
