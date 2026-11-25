import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: two words share a group exactly when some uniform shift maps one onto the other.
function shiftsOnto(a, b) {
  if (a.length !== b.length) return false
  for (let k = 0; k < 26; k++) {
    if ([...a].every((c, i) => String.fromCharCode(((c.charCodeAt(0) - 97 + k) % 26) + 97) === b[i])) return true
  }
  return false
}

function canonical(groups) {
  return groups.map(group => [...group].sort()).map(group => group.join('|')).sort()
}

function oracleGroups(words) {
  const used = new Array(words.length).fill(false)
  const groups = []
  words.forEach((word, i) => {
    if (used[i]) return
    const group = []
    words.forEach((other, j) => {
      if (!used[j] && shiftsOnto(word, other)) {
        used[j] = true
        group.push(other)
      }
    })
    groups.push(group)
  })
  return canonical(groups)
}

function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const PRESETS = [
  ['bdf', 'ceg', 'xyz', 'yza', 'ace', 'a', 'q', 'ba', 'az'],
  ['m', 'n', 'z'],
  ['a', 'ab', 'abc', 'abcd'],
  ['az', 'ba', 'bb', 'yz'],
]

test('solver groups agree with the shift oracle on presets and random words', () => {
  for (const words of PRESETS) {
    const run = assertWorkspaceRun(defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap }), buildTrace(words))
    assert.deepEqual(canonical(run.result), oracleGroups(words), JSON.stringify(words))
  }
  const random = rng(249)
  for (let trial = 0; trial < 200; trial++) {
    const base = Array.from({ length: 1 + Math.floor(random() * 4) }, () =>
      Array.from({ length: 1 + Math.floor(random() * 4) }, () => String.fromCharCode(97 + Math.floor(random() * 26))).join(''))
    const words = base.flatMap(word => [word, [...word].map(c => String.fromCharCode(((c.charCodeAt(0) - 97 + 7) % 26) + 97)).join('')])
    const run = buildTrace(words)
    assert.deepEqual(canonical(run.result), oracleGroups(words), JSON.stringify(words))
  }
})

test('rejects input that is not a JSON array of lowercase words', () => {
  assert.throws(() => parseInput('abc'), /JSON array/)
  assert.throws(() => parseInput('["Abc"]'), /lowercase/)
  assert.throws(() => parseInput('["ab", ""]'), /Word 2/)
  assert.throws(() => parseInput('[1, 2]'), /lowercase/)
})

test('frames name known phases and existing pseudocode lines, and each frame snapshots its own groups', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const words of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(words))
    assert.equal(run.frames.at(-1).phase, 'done')
    const total = run.frames.at(-1).groups.reduce((sum, group) => sum + group.members.length, 0)
    assert.equal(total, words.length)
    const first = run.frames[0].groups
    assert.equal(first.length, 0, 'the first frame starts with no groups')
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([group_shifted_strings(w) for w in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PRESETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  PRESETS.forEach((words, index) => {
    assert.deepEqual(canonical(results[index]), oracleGroups(words), JSON.stringify(words))
  })
})
