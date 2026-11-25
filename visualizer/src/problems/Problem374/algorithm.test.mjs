import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the picked number is known, so the answer must equal it.

test('every pick in ranges up to 40 is found exactly, within the binary-search call bound', () => {
  for (let n = 1; n <= 40; n++) {
    for (let pick = 1; pick <= n; pick++) {
      const run = buildTrace({ n, pick })
      assert.equal(run.result, pick, `n=${n} pick=${pick}`)
      const calls = run.frames.filter(frame => frame.phase === 'call').length
      assert.ok(calls <= Math.ceil(Math.log2(n + 1)) + 1, `n=${n} pick=${pick} calls=${calls}`)
    }
  }
})

test('large ranges stay within the bound and match the picked number', () => {
  for (const { n, pick } of [{ n: 2147483647, pick: 1 }, { n: 2147483647, pick: 2147483647 }, { n: 73, pick: 46 }, { n: 1000000, pick: 777777 }]) {
    const run = buildTrace({ n, pick })
    assert.equal(run.result, pick)
    assert.ok(run.frames.filter(frame => frame.phase === 'call').length <= 33)
  }
})

test('parseInput accepts the authored text form and rejects constraint violations', () => {
  assert.deepEqual(parseInput('73 ; 46'), { n: 73, pick: 46 })
  assert.throws(() => parseInput('73 46'), /semicolon/)
  assert.throws(() => parseInput('0 ; 0'), /between 1 and 2\^31/)
  assert.throws(() => parseInput('2147483648 ; 1'), /between 1 and 2\^31/)
  assert.throws(() => parseInput('5 ; 0'), /between 1 and n/)
  assert.throws(() => parseInput('5 ; 6'), /between 1 and n/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ n: 1, pick: 1 }, { n: 41, pick: 1 }, { n: 73, pick: 46 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).found, true)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ n: 73, pick: 46 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution finds the same picks as the oracle', () => {
  const cases = [[1, 1], [41, 1], [41, 41], [73, 46], [1000, 999]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([guess_number(n, lambda num, p=p: (num < p) - (num > p)) for n, p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([n, pick], index) => assert.equal(results[index], pick, `n=${n} pick=${pick}`))
})
