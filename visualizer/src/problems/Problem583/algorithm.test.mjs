import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/delete-operation.js'

// Independent oracle: indel edit distance (insert or delete only). Equal characters cost nothing,
// otherwise one deletion from either side. This is a different formulation from the LCS table.
function oracle(a, b) {
  const dist = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0))
  for (let i = 0; i <= a.length; i++) {
    for (let j = 0; j <= b.length; j++) {
      if (i === 0) dist[i][j] = j
      else if (j === 0) dist[i][j] = i
      else if (a[i - 1] === b[j - 1]) dist[i][j] = dist[i - 1][j - 1]
      else dist[i][j] = 1 + Math.min(dist[i - 1][j], dist[i][j - 1])
    }
  }
  return dist[a.length][b.length]
}

function sampleStrings() {
  let seed = 31337
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const word = () => Array.from({ length: 1 + Math.floor(next() * 10) }, () => 'abcd'[Math.floor(next() * 4)]).join('')
  return Array.from({ length: 300 }, () => [word(), word()])
}

// The local statement sets 1 to 500 characters, so the empty-string preset is not a workspace example.
const validPresets = presets.filter(preset => preset.s1 && preset.s2)

test('matches the indel-distance oracle on deterministic random pairs', () => {
  for (const [s1, s2] of sampleStrings()) {
    const run = buildTrace(parseInput(JSON.stringify({ s1, s2 })))
    assert.equal(run.result, oracle(s1, s2), `${s1} / ${s2}`)
  }
})

test('authored presets agree with the oracle', () => {
  for (const preset of validPresets) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ s1: preset.s1, s2: preset.s2 }))).result, oracle(preset.s1, preset.s2), preset.label)
  }
})

test('rejects malformed input and official bound violations', () => {
  assert.throws(() => parseInput('["abc","abd"]'), /JSON object/)
  assert.throws(() => parseInput('{"s1":"abc"}'), /s2 must be a string/)
  assert.throws(() => parseInput('{"s1":"","s2":"abc"}'), /between 1 and 500/)
  assert.throws(() => parseInput('{"s1":"AB","s2":"abc"}'), /lowercase/)
  assert.throws(() => parseInput('not json'), /JSON object/)
})

test('the table size limit is labelled as a visual limit', () => {
  const long = 'a'.repeat(40)
  assert.throws(() => buildTrace({ s1: long, s2: long }), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of validPresets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ s1: preset.s1, s2: preset.s2 }))))
    assert.equal(run.frames.at(-1).result, run.result)
    assert.equal(run.frames.filter(frame => frame.result !== null).length, 1)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s1: 'riverbank', s2: 'silverbranch' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative pairs', () => {
  const pairs = [...validPresets.map(preset => [preset.s1, preset.s2]), ['sea', 'eat'], ['leetcode', 'etco'], ...sampleStrings().slice(0, 40)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_deletions(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), pairs.map(([a, b]) => oracle(a, b)))
})
