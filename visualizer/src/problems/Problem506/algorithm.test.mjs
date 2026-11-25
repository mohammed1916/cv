import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: an entry's rank is one plus the number of strictly larger scores (quadratic, no sort).
function oracle(scores) {
  return scores.map(score => {
    const rank = 1 + scores.filter(other => other > score).length
    if (rank === 1) return 'Gold Medal'
    if (rank === 2) return 'Silver Medal'
    if (rank === 3) return 'Bronze Medal'
    return String(rank)
  })
}

function rng(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

function uniqueArrays(count, seed) {
  const next = rng(seed)
  const arrays = []
  for (let k = 0; k < count; k += 1) {
    const length = 1 + Math.floor(next() * VISUAL_LIMIT)
    const pool = new Set()
    while (pool.size < length) pool.add(Math.floor(next() * 1000001))
    arrays.push([...pool])
  }
  return arrays
}

const FIXED = [[5], [35, 81], [90, 70, 50, 30], [42, 17, 89, 63, 28, 75, 51, 96], [0, 1, 2, 3, 4], [10, 3, 8, 9, 4, 1000000]]

test('trace result matches the rank-count oracle on fixed and random score lists', () => {
  for (const scores of [...FIXED, ...uniqueArrays(300, 5)]) {
    assert.deepEqual(buildTrace(parseInput(scores.join(','))).result, oracle(scores), `scores=${scores}`)
  }
})

test('medal labels for ranks one to three and numeric labels after them', () => {
  // Scores 40, 30, 20 take the medals; 10 and 5 get their rank numbers.
  assert.deepEqual(buildTrace([10, 30, 20, 40, 5]).result, ['4', 'Silver Medal', 'Bronze Medal', 'Gold Medal', '5'])
})

test('rejects bad input, duplicates, official violations and the visual limit', () => {
  assert.throws(() => parseInput(''), /at least one score/)
  assert.throws(() => parseInput('1,-2'), /non-negative integer/)
  assert.throws(() => parseInput('1,1'), /unique/)
  assert.throws(() => parseInput('1000001'), /10\^6/)
  assert.throws(() => parseInput(Array.from({ length: VISUAL_LIMIT + 1 }, (_, k) => k).join(',')), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const scores of FIXED) {
    const run = assertWorkspaceRun(algorithm, buildTrace(scores))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).answer, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([4, 9, 1, 7, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...FIXED, ...uniqueArrays(60, 41)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_relative_ranks(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((scores, index) => assert.deepEqual(results[index], oracle(scores), `scores=${scores}`))
})
