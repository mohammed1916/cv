import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const INT_MAX = 2147483647

// Independent oracle: every distinct rearrangement of the digits, keep the smallest one above n.
function permutations(text) {
  const out = new Set()
  const chars = [...text]
  const used = new Array(chars.length).fill(false)
  const build = prefix => {
    if (prefix.length === chars.length) { out.add(prefix); return }
    for (let i = 0; i < chars.length; i++) {
      if (used[i]) continue
      used[i] = true
      build(prefix + chars[i])
      used[i] = false
    }
  }
  build('')
  return [...out]
}

function oracle(n) {
  const candidates = permutations(String(n)).map(Number).filter(value => value > n)
  if (candidates.length === 0) return -1
  const smallest = Math.min(...candidates)
  return smallest > INT_MAX ? -1 : smallest
}

const samples = [2476531, 97531, 1334221, 1999999999, 1, 10, 12, 21, 230241, 1234567]

test('the solver matches the permutation oracle on the authored presets and boundaries', () => {
  for (const n of samples) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('random integers up to 999999 match the oracle', () => {
  let seed = 556
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
  for (let trial = 0; trial < 300; trial++) {
    const n = 1 + (next() % 999999)
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('overflow: the next permutation above 2^31 - 1 returns -1', () => {
  assert.equal(buildTrace(1999999999).result, -1)
  assert.equal(oracle(1999999999), -1)
})

test('input validation follows the official range', () => {
  assert.throws(() => parseInput('0'), /1 <= n/)
  assert.throws(() => parseInput('2147483648'), /2\^31 - 1/)
  assert.throws(() => parseInput('x'), /positive integer/)
  assert.equal(parseInput('2147483647'), INT_MAX)
})

test('frames name known phases and pseudocode lines, and the last frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(samples.flatMap(n => buildTrace(n).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the presets', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([nextGreaterElement(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  samples.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
