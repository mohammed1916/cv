import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, MAX_VISUAL_N } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate multisets of divisors in [2, n-1] whose product is n.
function oracle(n) {
  if (n < 2) return []
  const divisors = []
  for (let d = 2; d < n; d += 1) if (n % d === 0) divisors.push(d)
  const out = []
  const choose = (index, product, chosen) => {
    if (product === n) {
      if (chosen.length >= 2) out.push(chosen.join(','))
      return
    }
    if (index === divisors.length) return
    choose(index + 1, product, chosen)
    let p = product
    let c = chosen
    while (p * divisors[index] <= n) {
      p *= divisors[index]
      c = [...c, divisors[index]]
      choose(index + 1, p, c)
    }
  }
  choose(0, 1, [])
  return out.sort()
}

const normalise = combos => combos.map(combo => combo.join(',')).sort()

test('every n from 1 to 200 matches the divisor-multiset oracle', () => {
  for (let n = 1; n <= 200; n += 1) {
    const run = buildTrace(parseInput(String(n)))
    assert.deepEqual(normalise(run.result), oracle(n), `n=${n}`)
    for (const combo of run.result) {
      assert.ok(combo.length >= 2, `n=${n} has a one-factor combination`)
      for (let i = 1; i < combo.length; i += 1) assert.ok(combo[i - 1] <= combo[i], `n=${n} not nondecreasing`)
    }
  }
})

test('larger composite inputs match the oracle', () => {
  for (const n of [360, 720, 1024, 997, 2310]) {
    assert.deepEqual(normalise(buildTrace(parseInput(String(n))).result), oracle(n), `n=${n}`)
  }
})

test('input parsing rejects non-integers, zero and values above the visual limit', () => {
  assert.throws(() => parseInput('0'), /at least 1/)
  assert.throws(() => parseInput('-4'), /positive integer/)
  assert.throws(() => parseInput('2.5'), /positive integer/)
  assert.throws(() => parseInput(`${MAX_VISUAL_N + 1}`), /Visual limit/)
  assert.equal(parseInput(' 72 '), 72)
})

test('frames name known phases, valid pseudocode lines, and end with the full result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 43, 49, 72, 18]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.answer, run.result)
    // Snapshots are independent copies: an earlier frame never shows a later answer.
    run.frames.forEach((frame, index) => assert.ok(frame.answer.length <= run.result.length, `frame ${index}`))
  }
})

test('every pseudocode line a frame highlights has a Python line', () => {
  const used = new Set(buildTrace(72).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [1, 2, 4, 12, 18, 43, 49, 72, 97, 360, 1024]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): get_factors(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.deepEqual(normalise(results[String(n)]), oracle(n), `n=${n}`)
})
