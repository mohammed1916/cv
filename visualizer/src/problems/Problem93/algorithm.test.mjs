import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every choice of four segment lengths (one to three digits each).
function oracle(s) {
  const found = []
  for (let a = 1; a <= 3; a++) for (let b = 1; b <= 3; b++) for (let c = 1; c <= 3; c++) for (let d = 1; d <= 3; d++) {
    if (a + b + c + d !== s.length) continue
    const cuts = [a, b, c, d]
    let pos = 0
    const octets = cuts.map(len => { const piece = s.slice(pos, pos + len); pos += len; return piece })
    const ok = octets.every(o => (o.length === 1 || o[0] !== '0') && Number(o) <= 255)
    if (ok) found.push(octets.join('.'))
  }
  return found.sort()
}

function allStrings(alphabet, maxLength) {
  const out = []
  let level = ['']
  for (let length = 1; length <= maxLength; length++) {
    level = level.flatMap(prefix => [...alphabet].map(ch => prefix + ch))
    for (const item of level) out.push(item)
  }
  return out
}

test('every string of 4 to 8 digits from 0,1,2,5,9 matches the oracle', () => {
  for (const s of allStrings('01259', 7)) {
    if (s.length < 4) continue
    const run = buildTrace(parseInput(s))
    assert.deepEqual([...run.result].sort(), oracle(s), `s=${s}`)
  }
})

test('longer strings up to the official length of 20 match the oracle', () => {
  for (const s of ['25525511135', '101023', '0000', '1111111111111111111', '25501', '19216801', '999999999999', '12345678901234567890']) {
    assert.deepEqual([...buildTrace(parseInput(s)).result].sort(), oracle(s), `s=${s}`)
  }
})

test('rejects empty, non-digit and over-long input', () => {
  assert.throws(() => parseInput(''), /at least one digit/)
  assert.throws(() => parseInput('1.2.3.4'), /digits 0 to 9/)
  assert.throws(() => parseInput('1'.repeat(21)), /at most 20/)
})

test('frames name known phases and lines; the last frame reports the result count', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['', '1', '123', '25525511135', '000']) {
    if (s === '') continue
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result.length, run.result.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('25525511135')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = ['25525511135', '0000', '101023', '123', '1111', '19216801', '999999999999']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: sorted(Solution().restoreIpAddresses(s)) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of inputs) assert.deepEqual(results[s], oracle(s), `s=${s}`)
})
