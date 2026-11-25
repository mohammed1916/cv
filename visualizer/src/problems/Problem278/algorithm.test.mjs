import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the first version v with isBadVersion(v) true, found by a linear scan.
function oracle(n, bad) {
  for (let version = 1; version <= n; version++) {
    if (version >= bad) return version
  }
  return n
}

test('binary search matches a linear scan for every bad version when n <= 60', () => {
  for (let n = 1; n <= 60; n++) {
    for (let bad = 1; bad <= n; bad++) {
      assert.equal(buildTrace({ n, bad }).result, oracle(n, bad), `n=${n} bad=${bad}`)
    }
  }
})

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

test('large ranges use at most ceil(log2 n) calls and always keep the answer inside [lo, hi]', () => {
  for (const { n, bad } of [{ n: 2147483647, bad: 1 }, { n: 2147483647, bad: 2147483647 }, { n: 2147483647, bad: 1702766719 }, { n: 1000000, bad: 999999 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ n, bad }))
    assert.equal(run.result, bad)
    assert.ok(run.frames.at(-1).apiCalls <= 31, `calls for n=${n}`)
    for (const frame of run.frames) {
      assert.ok(frame.lo <= bad && bad <= frame.hi, `window ${frame.lo}..${frame.hi} must contain ${bad}`)
    }
  }
})

test('parses n,bad and rejects out-of-range values', () => {
  assert.deepEqual(parseInput('83,57'), { n: 83, bad: 57 })
  assert.throws(() => parseInput('5'), /two numbers/)
  assert.throws(() => parseInput('5,6'), /1 <= bad <= n/)
  assert.throws(() => parseInput('0,0'), /between 1 and 2\^31/)
  assert.throws(() => parseInput('2147483648,1'), /between 1 and 2\^31/)
})

test('frames never expose the hidden bad value and only record probes made so far', () => {
  const run = buildTrace({ n: 29, bad: 1 })
  for (const frame of run.frames) {
    assert.ok(!('bad' in frame))
    assert.equal(frame.probes.length, frame.apiCalls)
  }
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).output, run.result)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ n: 10, bad: 4 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[1, 1], [5, 4], [29, 1], [29, 29], [83, 57], [100, 37], [2147483647, 1702766719]]
  const script = `${python}\nimport json,sys\nout=[]\nfor n, bad in json.loads(sys.argv[1]):\n    is_bad_version = lambda v, bad=bad: v >= bad\n    out.append(first_bad_version(n))\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([n, bad], index) => assert.equal(results[index], bad, `n=${n} bad=${bad}`))
})
