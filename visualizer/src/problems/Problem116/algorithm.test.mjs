import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: group the node indices by depth; each index points to the next index at the same depth, or -1.
function oracle(size) {
  const out = Array(size).fill(-1)
  for (let start = 0, width = 1; start < size; start += width, width *= 2) {
    for (let i = start; i < Math.min(start + width, size) - 1; i++) out[i] = i + 1
  }
  return out
}

function lcg(seed) {
  let state = seed
  return n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 8) % n }
}

test('each perfect size links every level from left to right, with null at each right edge', () => {
  for (const size of [0, 1, 3, 7, 15]) {
    const values = Array.from({ length: size }, (_, i) => (i * 7) % 100 - 50)
    assert.deepEqual(buildTrace(values).result, oracle(size), `size=${size}`)
  }
})

test('random values never change the links, only the labels', () => {
  const rnd = lcg(116)
  for (let trial = 0; trial < 100; trial++) {
    const size = [1, 3, 7, 15][rnd(4)]
    const values = Array.from({ length: size }, () => rnd(201) - 100)
    assert.deepEqual(buildTrace(values).result, oracle(size), JSON.stringify(values))
  }
})

test('frames are complete snapshots that obey the workspace contract', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([1, 2, 3, 4, 5, 6, 7]))
  assert.equal(run.frames[0].phase, 'start')
  assert.equal(run.frames.at(-1).phase, 'done')
  // A pointer is set only once: a later frame never clears an earlier link.
  for (let f = 1; f < run.frames.length; f++) {
    run.frames[f - 1].nxt.forEach((value, i) => {
      if (value !== -1) assert.equal(run.frames[f].nxt[i], value, `frame ${f} changed node ${i}`)
    })
  }
  assert.deepEqual(run.frames.at(-1).nxt, run.result)
})

test('validation accepts only perfect sizes and bounded values', () => {
  assert.deepEqual(parseInput('[]'), [])
  assert.throws(() => parseInput('[1,2]'), /0, 1, 3, 7 or 15/)
  assert.throws(() => parseInput('[1,2,101]'), /-100 to 100/)
  assert.throws(() => parseInput('[1,2,null]'), /-100 to 100/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[], [1], [18, 7, 29, 3, 12, 24, 35, 1, 5, 10, 15, 21, 26, 32, 41], [6, 6, 6, 6, 6, 6, 6]]
  const script = `${python}\nimport json, sys\nprint(json.dumps([connect(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  JSON.parse(out).forEach((result, i) => assert.deepEqual(result, oracle(inputs[i].length), `input ${i}`))
})
