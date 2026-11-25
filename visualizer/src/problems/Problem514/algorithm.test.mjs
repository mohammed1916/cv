import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over states (pointer position, letters spelled).
// Each move costs 1: rotate the dial one step either way, or press when the pointer shows
// the next key letter. The first time every letter is spelled is the minimum.
function oracle(ring, key) {
  const n = ring.length
  const seen = new Set()
  let frontier = [[0, 0]]
  seen.add('0,0')
  let steps = 0
  while (frontier.length) {
    const next = []
    for (const [pos, spelled] of frontier) {
      if (spelled === key.length) return steps
      const moves = [
        [(pos + 1) % n, spelled],
        [(pos - 1 + n) % n, spelled],
      ]
      if (ring[pos] === key[spelled]) moves.push([pos, spelled + 1])
      for (const [p, s] of moves) {
        const id = `${p},${s}`
        if (!seen.has(id)) {
          seen.add(id)
          next.push([p, s])
        }
      }
    }
    frontier = next
    steps++
  }
  throw new Error('key cannot be spelled')
}

const CASES = [
  ['abacdbecad', 'decab'],
  ['pqprsp', 'pppp'],
  ['q', 'qqq'],
  ['abcdefghi', 'iaei'],
  ['mnopqmn', 'qm'],
  ['a', 'a'],
]

test('preset rings match the breadth-first oracle', () => {
  for (const [ring, key] of CASES) {
    assert.equal(buildTrace(parseInput(`${ring} ${key}`)).result, oracle(ring, key), `${ring} ${key}`)
  }
})

test('random small rings and keys match the oracle', () => {
  let state = 514
  const rng = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
  const pick = text => text[Math.floor(rng() * text.length)]
  for (let trial = 0; trial < 150; trial++) {
    let ring = ''
    const ringLength = 1 + Math.floor(rng() * 8)
    for (let i = 0; i < ringLength; i++) ring += pick('abc')
    let key = ''
    const keyLength = 1 + Math.floor(rng() * 5)
    for (let i = 0; i < keyLength; i++) key += pick(ring)
    assert.equal(buildTrace(parseInput(`${ring} ${key}`)).result, oracle(ring, key), `${ring} ${key}`)
  }
})

test('rejects letters missing from the ring and malformed input', () => {
  assert.throws(() => parseInput('abc xyz'), /does not appear/)
  assert.throws(() => parseInput('abc'), /separated by/)
  assert.throws(() => parseInput('AB cd'), /lowercase/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [ring, key] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${ring} ${key}`)))
    assert.equal(run.frames.at(-1).result, oracle(ring, key))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('abacdbecad decab')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the presets', () => {
  const inputs = CASES.map(([ring, key]) => [ring, key])
  const script = `${python}\nimport json, sys\nprint(json.dumps([find_rotate_steps(r, k) for r, k in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const values = JSON.parse(out)
  inputs.forEach(([ring, key], index) => assert.equal(values[index], oracle(ring, key), `${ring} ${key}`))
})
