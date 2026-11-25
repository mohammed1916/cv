import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: plain backtracking over unused tickets, trying destinations in ascending order. The first
// complete trail that uses every ticket is the lexicographically smallest itinerary. Returns null if none exists.
function oracle(tickets) {
  const used = tickets.map(() => false)
  const path = ['JFK']
  const extend = (airport, count) => {
    if (count === tickets.length) return true
    const options = tickets
      .map((ticket, index) => ({ ticket, index }))
      .filter(({ ticket, index }) => !used[index] && ticket[0] === airport)
      .sort((a, b) => (a.ticket[1] < b.ticket[1] ? -1 : a.ticket[1] > b.ticket[1] ? 1 : 0))
    for (const { ticket, index } of options) {
      used[index] = true
      path.push(ticket[1])
      if (extend(ticket[1], count + 1)) return true
      used[index] = false
      path.pop()
    }
    return false
  }
  return extend('JFK', 0) ? path : null
}

const AIRPORTS = [['JFK', 'AAA'], ['JFK', 'BBB'], ['AAA', 'JFK'], ['AAA', 'BBB'], ['BBB', 'JFK'], ['BBB', 'AAA']]

test('every ticket multiset of length 1 to 5 over JFK, AAA, BBB matches the backtracking oracle', () => {
  let checked = 0
  const extendSet = (prefix, depth) => {
    if (prefix.length > 0) {
      const tickets = prefix
      if (!tickets.some(([from]) => from === 'JFK')) {
        assert.throws(() => parseInput(JSON.stringify(tickets)), /must start at JFK/)
      } else {
        const expected = oracle(tickets)
        if (expected === null) {
          assert.throws(() => buildTrace(parseInput(JSON.stringify(tickets))), /do not form one itinerary/, JSON.stringify(tickets))
        } else {
          assert.deepEqual(buildTrace(parseInput(JSON.stringify(tickets))).result, expected, JSON.stringify(tickets))
        }
        checked += 1
      }
    }
    if (depth === 5) return
    for (const ticket of AIRPORTS) extendSet([...prefix, ticket], depth + 1)
  }
  extendSet([], 0)
  assert.ok(checked > 1000, `checked ${checked} cases`)
})

test('preset itineraries match the oracle and use every ticket once', () => {
  const cases = [
    [['JFK', 'OSL'], ['OSL', 'JFK'], ['JFK', 'AMS'], ['AMS', 'BER'], ['BER', 'JFK'], ['OSL', 'ROM'], ['ROM', 'OSL']],
    [['JFK', 'OSL'], ['OSL', 'JFK'], ['JFK', 'OSL']],
    [['JFK', 'LIS']],
  ]
  for (const tickets of cases) {
    const run = buildTrace(parseInput(JSON.stringify(tickets)))
    assert.deepEqual(run.result, oracle(tickets))
    assert.equal(run.result.length, tickets.length + 1)
  }
})

test('rejects malformed tickets and inputs that do not start at JFK', () => {
  assert.throws(() => parseInput('{"a":1}'), /array of \[from, to\]/)
  assert.throws(() => parseInput('[["JFK"]]'), /array of \[from, to\]/)
  assert.throws(() => parseInput('[["JFK","jfk"]]'), /3 uppercase letters/)
  assert.throws(() => parseInput('[["JFK","JFK"]]'), /different airport/)
  assert.throws(() => parseInput('[["AAA","BBB"]]'), /start at JFK/)
  assert.throws(() => parseInput('[]'), /between 1 and 300/)
})

test('an input with no itinerary that uses every ticket is reported, not silently truncated', () => {
  assert.throws(() => buildTrace(parseInput('[["JFK","AAA"],["JFK","BBB"]]')), /do not form one itinerary/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the itinerary', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const tickets of [[['JFK', 'LIS']], [['JFK', 'OSL'], ['OSL', 'JFK'], ['JFK', 'OSL']]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(tickets))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.itinerary, run.result)
    const phaseOrder = run.frames.map(frame => frame.phase)
    assert.equal(phaseOrder[0], 'sort')
    assert.ok(phaseOrder.includes('backtrack'))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[["JFK","AAA"],["AAA","JFK"],["JFK","BBB"]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [
    [['JFK', 'OSL'], ['OSL', 'JFK'], ['JFK', 'AMS'], ['AMS', 'BER'], ['BER', 'JFK'], ['OSL', 'ROM'], ['ROM', 'OSL']],
    [['JFK', 'OSL'], ['OSL', 'JFK'], ['JFK', 'OSL']],
    [['JFK', 'LIS']],
    [['JFK', 'AAA'], ['AAA', 'JFK'], ['JFK', 'BBB'], ['BBB', 'JFK']],
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_itinerary(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((tickets, index) => {
    assert.deepEqual(results[index], oracle(tickets), `case ${index}`)
  })
})
