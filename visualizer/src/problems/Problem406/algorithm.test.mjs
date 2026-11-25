import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--406.js'

// Independent oracle: try every permutation of the people and keep the first ordering in which
// each person has exactly k taller-or-equal people in front (only feasible for small inputs).
function oracle(people) {
  const perms = (items) => items.length <= 1 ? [items] : items.flatMap((item, i) =>
    perms([...items.slice(0, i), ...items.slice(i + 1)]).map(rest => [item, ...rest]))
  for (const candidate of perms(people)) {
    const ok = candidate.every(([h, k], i) => candidate.slice(0, i).filter(([other]) => other >= h).length === k)
    if (ok) return candidate
  }
  return null
}

function makeRng(seed) {
  let state = seed >>> 0
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32
}

// Build a guaranteed-valid instance: random queue, then each person's k is counted from it.
function randomValid(rand, n) {
  const queue = Array.from({ length: n }, () => Math.floor(rand() * 6))
  const pairs = queue.map((h, i) => [h, queue.slice(0, i).filter(other => other >= h).length])
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[pairs[i], pairs[j]] = [pairs[j], pairs[i]]
  }
  return pairs
}

test('presets are valid instances that match the permutation oracle when small enough', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(JSON.stringify(preset.people)))
    assert.equal(run.result.length, preset.people.length, preset.label)
    run.result.forEach(([h, k], i) => {
      assert.equal(run.result.slice(0, i).filter(([other]) => other >= h).length, k, `${preset.label} position ${i}`)
    })
    if (preset.people.length <= 8) assert.deepEqual(run.result, oracle(preset.people), preset.label)
  }
})

test('random valid instances match the permutation oracle', () => {
  const rand = makeRng(406)
  for (let trial = 0; trial < 300; trial++) {
    const n = 1 + Math.floor(rand() * 6)
    const people = randomValid(rand, n)
    const run = buildTrace(parseInput(JSON.stringify(people)))
    assert.deepEqual(run.result, oracle(people), JSON.stringify(people))
  }
})

test('rejects malformed input and an impossible count', () => {
  assert.throws(() => parseInput('{}'), /array/)
  assert.throws(() => parseInput('[[1]]'), /\[height, k\]/)
  assert.throws(() => parseInput('[[1,1]]'), /0 <= k < number/)
  assert.throws(() => parseInput('[[-1,0]]'), /0 to 10\^6/)
  // Two people of height 5 cannot both have 2 taller-or-equal people in front in a 2-person queue.
  assert.throws(() => buildTrace([[5, 0], [5, 2], [5, 2]]), /No queue satisfies/)
})

test('frames name known phases and pseudocode lines, and the queue only grows', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.people))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).queue, run.result)
    for (let i = 1; i < run.frames.length; i++) {
      assert.ok(run.frames[i].queue.length >= run.frames[i - 1].queue.length)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[0].people).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = presets.map(preset => preset.people).concat([[[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]])
  const script = `${python}\nimport json,sys\nprint(json.dumps([reconstruct_queue([tuple(p) for p in people]) for people in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((people, i) => assert.deepEqual(results[i], buildTrace(people).result, `input ${i}`))
})
