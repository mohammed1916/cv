import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: top-down count over suffixes, not the prefix table the solver uses.
function oracle(s) {
  const n = s.length
  const ways = i => {
    if (i === n) return 1
    let total = 0
    if (s[i] !== '0') total += ways(i + 1)
    if (s[i] !== '0' && i + 1 < n && Number(s.slice(i, i + 2)) <= 26) total += ways(i + 2)
    return total
  }
  return ways(0)
}

function allStrings(alphabet, maxLength) {
  const out = ['']
  let level = ['']
  for (let length = 1; length <= maxLength; length++) {
    level = level.flatMap(prefix => [...alphabet].map(ch => prefix + ch))
    out.push(...level)
  }
  return out
}

test('every string over 0,1,2,6,7 up to six digits matches the suffix oracle', () => {
  for (const s of allStrings('01267', 6)) {
    if (s === '') continue
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('rejects empty, non-digit and over-long input', () => {
  assert.throws(() => parseInput(''), /at least one digit/)
  assert.throws(() => parseInput('12a'), /digits 0 to 9/)
  assert.throws(() => parseInput('1'.repeat(101)), /at most 100/)
})

test('frames name known phases and existing pseudocode lines, and the last frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['0', '07', '7', '226', '1213122116', '1304', '111111']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    assert.equal(run.result, oracle(s), `s=${s}`)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('1213122116')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = ['7', '0', '06', '10', '101201', '1213122116', '1304', '373737', '111111111111111111']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: Solution().numDecodings(s) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of inputs) assert.equal(results[s], oracle(s), `s=${s}`)
})
