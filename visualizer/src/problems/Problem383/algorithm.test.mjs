import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a note is buildable when, for every letter, the note uses no more copies
// than the magazine supplies. This is a per-letter comparison, not the solver's scan.
function oracle(ransomNote, magazine) {
  const letters = new Set([...ransomNote, ...magazine])
  for (const letter of letters) {
    const need = [...ransomNote].filter(c => c === letter).length
    const have = [...magazine].filter(c => c === letter).length
    if (need > have) return false
  }
  return true
}

// Every pair of strings over {a, b} with lengths 0..4 (31 strings, 961 pairs).
function smallStrings() {
  const out = ['']
  for (let length = 1; length <= 4; length++) {
    for (let mask = 0; mask < 2 ** length; mask++) {
      out.push([...Array(length)].map((_, k) => (mask >> k) & 1 ? 'b' : 'a').join(''))
    }
  }
  return out
}

const PAIRS = smallStrings().flatMap(note => smallStrings().map(magazine => ({ note, magazine })))

test('every small ransom/magazine pair matches the per-letter oracle', () => {
  for (const { note, magazine } of PAIRS) {
    const run = buildTrace(parseInput(`${note}\n${magazine}`))
    assert.equal(run.result, oracle(note, magazine), `note=${note} magazine=${magazine}`)
  }
})

test('input parsing accepts an empty magazine line and rejects bad characters and long strings', () => {
  assert.deepEqual(parseInput('oak\n'), { ransomNote: 'oak', magazine: '' })
  assert.throws(() => parseInput('Oak\nabc'), /lowercase/)
  assert.throws(() => parseInput('ab1\nabc'), /lowercase/)
  assert.throws(() => parseInput(`${'a'.repeat(41)}\nabc`), /Visual limit/)
  assert.throws(() => parseInput('a\nb\nc'), /one line/)
})

test('frames name known phases and existing pseudocode lines; counts are per-frame snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { note, magazine } of PAIRS.slice(0, 200)) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ ransomNote: note, magazine }))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.equal(run.frames.at(-1).result, run.result)
  }
  const run = buildTrace({ ransomNote: 'ab', magazine: 'abb' })
  const countFrames = run.frames.filter(frame => frame.phase === 'count')
  assert.deepEqual(countFrames.map(frame => frame.counts.b), [undefined, 1, 2])
  assert.equal(countFrames.at(-1).counts.b, 2)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ ransomNote: 'moonstone', magazine: 'stonemoonriver' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the small exhaustive set', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_construct(n, m) for n, m in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PAIRS.map(p => [p.note, p.magazine]))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  PAIRS.forEach(({ note, magazine }, index) => assert.equal(results[index], oracle(note, magazine), `note=${note} magazine=${magazine}`))
})
