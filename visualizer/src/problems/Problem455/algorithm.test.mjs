import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/assign-cookies.js'

// Independent oracle: the largest number of children that can each receive a distinct cookie at least
// as large as their greed factor, found by exhaustive search over every choice of child and cookie.
// It never uses the sort-and-two-pointer method under test.
function oracle(greed, cookies) {
  let best = 0
  const used = cookies.map(() => false)
  function search(child, count) {
    if (child === greed.length) {
      best = Math.max(best, count)
      return
    }
    search(child + 1, count) // leave this child unsatisfied
    for (let k = 0; k < cookies.length; k++) {
      if (!used[k] && cookies[k] >= greed[child]) {
        used[k] = true
        search(child + 1, count + 1)
        used[k] = false
      }
    }
  }
  search(0, 0)
  return best
}

function lcg(seed) {
  let x = seed
  return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648
}

test('presets and seeded random cases match the exhaustive-assignment oracle', () => {
  const rand = lcg(455)
  const cases = presets.map(preset => ({ greed: preset.greed, cookies: preset.cookies }))
  for (let k = 0; k < 150; k++) {
    const children = 1 + Math.floor(rand() * 5)
    const cookieCount = Math.floor(rand() * 6)
    cases.push({
      greed: Array.from({ length: children }, () => 1 + Math.floor(rand() * 6)),
      cookies: Array.from({ length: cookieCount }, () => 1 + Math.floor(rand() * 6)),
    })
  }
  for (const { greed, cookies } of cases) {
    assert.equal(buildTrace({ greed, cookies }).result, oracle(greed, cookies), JSON.stringify({ greed, cookies }))
  }
})

test('parses two lines and rejects malformed or out-of-range values', () => {
  assert.deepEqual(parseInput('1,2,3\n1,1'), { greed: [1, 2, 3], cookies: [1, 1] })
  assert.deepEqual(parseInput('2,7\n'), { greed: [2, 7], cookies: [] })
  assert.throws(() => parseInput(''), /at least one greed factor/)
  assert.throws(() => parseInput('1,0'), /between 1 and 2\^31 - 1/)
  assert.throws(() => parseInput('1,x'), /whole numbers/)
  assert.throws(() => parseInput('1\n2\n3'), /two lines/)
})

test('frames pass the workspace contract and pairs never reuse a cookie or a child', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ greed: preset.greed, cookies: preset.cookies }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.matched, run.result)
    const cookiesUsed = last.pairs.map(([, cookie]) => cookie)
    assert.equal(new Set(cookiesUsed).size, cookiesUsed.length)
    const childrenFed = last.pairs.map(([child]) => child)
    assert.equal(new Set(childrenFed).size, childrenFed.length)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace({ greed: [1, 2, 3], cookies: [1, 1] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the exhaustive-assignment oracle', () => {
  const cases = [
    ...presets.map(preset => [preset.greed, preset.cookies]),
    [[1], []],
    [[3, 3], [3, 3, 3]],
  ]
  const script = `${python}\nimport json, sys\nprint(json.dumps([find_content_children(g, s) for g, s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([greed, cookies], i) => assert.equal(results[i], oracle(greed, cookies), JSON.stringify({ greed, cookies })))
})
