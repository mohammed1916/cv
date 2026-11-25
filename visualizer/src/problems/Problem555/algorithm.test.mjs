import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: every orientation for every string, every cut of the whole loop.
function oracle(strs) {
  const n = strs.length
  let best = ''
  for (let mask = 0; mask < 1 << n; mask++) {
    const pieces = strs.map((s, i) => (mask >> i) & 1 ? [...s].reverse().join('') : s)
    const loop = pieces.join('')
    for (let cut = 0; cut <= loop.length; cut++) {
      const candidate = loop.slice(cut) + loop.slice(0, cut)
      if (candidate > best) best = candidate
    }
  }
  return best
}

const samples = [
  ['river', 'oak', 'cedar', 'birch'],
  ['lantern'],
  ['ab', 'ab', 'ab'],
  ['q', 'z', 'm', 'a'],
]

test('the solver matches the exhaustive orientation-and-cut oracle on the presets', () => {
  for (const strs of samples) {
    assert.equal(buildTrace(strs).result, oracle(strs), JSON.stringify(strs))
  }
})

test('random small word lists match the oracle', () => {
  let seed = 555
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
  for (let trial = 0; trial < 120; trial++) {
    const count = 1 + (next() % 4)
    const strs = Array.from({ length: count }, () => {
      const length = 1 + (next() % 4)
      return Array.from({ length }, () => 'abcxyz'[next() % 6]).join('')
    })
    assert.equal(buildTrace(strs).result, oracle(strs), JSON.stringify(strs))
  }
})

test('shape validation and visual limits are labelled', () => {
  assert.throws(() => parseInput('[]'), /non-empty array/)
  assert.throws(() => parseInput('["Ab"]'), /lowercase letters/)
  assert.throws(() => parseInput('["a","b","c","d","e","f"]'), /Visual limit: the walkthrough shows up to 5/)
  assert.throws(() => parseInput('["abcdefghi"]'), /at most 8 letters/)
})

test('frames name known phases and pseudocode lines, and the last frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const strs of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(strs))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(samples.flatMap(strs => buildTrace(strs).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the presets', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([largestLoopCut(w) for w in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  samples.forEach((strs, index) => assert.equal(results[index], oracle(strs), JSON.stringify(strs)))
})
