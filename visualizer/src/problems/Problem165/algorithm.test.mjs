import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: strip leading zeros from each revision (keeping one digit), pad the
// shorter version with "0" revisions, then compare by length and then lexicographically.
function normalise(revision) {
  return revision.replace(/^0+(?=\d)/, '')
}
function oracle(v1, v2) {
  const a = v1.split('.').map(normalise)
  const b = v2.split('.').map(normalise)
  const length = Math.max(a.length, b.length)
  for (let i = 0; i < length; i++) {
    const x = a[i] ?? '0'
    const y = b[i] ?? '0'
    if (x === y) continue
    if (x.length !== y.length) return x.length < y.length ? -1 : 1
    return x < y ? -1 : 1
  }
  return 0
}

function sampleVersions() {
  let seed = 53
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  const pairs = [
    ['12.004.7.0.13', '12.4.7.0.9'], ['3.07.0.0', '3.7'], ['0008.0002', '8.2'], ['4.9', '4.9.1'],
    ['11.0', '9.99'], ['001', '1'], ['1.0.0.0', '1'], ['1.2', '1.10'], ['1.01', '1.001'],
    ['1.2.3.4.5.6.7.8.9.10.11.12.13.14.15.16.17.18.19', '1.2.3.4.5.6.7.8.9.10.11.12.13.14.15.16.17.18.20'],
  ]
  const revision = () => {
    const digits = next() % 3 === 0 ? '0'.repeat(next() % 3) : ''
    return digits + String(next() % 20)
  }
  for (let trial = 0; trial < 400; trial++) {
    const make = () => Array.from({ length: 1 + (next() % 5) }, revision).join('.')
    pairs.push([make(), make()])
  }
  return pairs
}

test('matches the normalise-and-compare oracle, including leading zeros and implied zeros', () => {
  for (const [version1, version2] of sampleVersions()) {
    const run = buildTrace(parseInput(JSON.stringify({ version1, version2 })))
    assert.equal(run.result, oracle(version1, version2), `${version1} vs ${version2}`)
  }
})

test('rejects strings that are not valid version numbers', () => {
  const bad = (version1, version2 = '1') => JSON.stringify({ version1, version2 })
  assert.throws(() => parseInput('[1,2]'), /strings/)
  assert.throws(() => parseInput(bad('1..2')), /empty revisions/)
  assert.throws(() => parseInput(bad('.1')), /empty revisions/)
  assert.throws(() => parseInput(bad('1.2.')), /empty revisions/)
  assert.throws(() => parseInput(bad('1a')), /digits and dots/)
  assert.throws(() => parseInput(bad('')), /1 to 500/)
  assert.throws(() => parseInput(bad('2147483648')), /32-bit/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [version1, version2] of [['1.0', '1'], ['4.9', '4.9.1'], ['11.0', '9.99']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ version1, version2 }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.equal(run.result, oracle(version1, version2))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ version1: '12.004.7.0.13', version2: '12.4.7.0.9' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const pairs = sampleVersions().slice(0, 30)
  const script = `${python}\nimport json,sys\nprint(json.dumps([compare_version(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([a, b], index) => assert.equal(results[index], oracle(a, b), `${a} vs ${b}`))
})
