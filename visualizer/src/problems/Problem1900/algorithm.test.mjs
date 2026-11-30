import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, earliestAndLatest, parseInput } from './algorithm.js'

// Independent oracle: enumerate every winner for every pair, with no assumption about tracked players.
function brute(n, first, second) {
  const rounds = []
  const play = (row, round) => {
    const m = row.length
    const k = Math.floor(m / 2)
    for (let i = 0; i < k; i++) {
      const a = row[i], b = row[m - 1 - i]
      if ((a === first && b === second) || (a === second && b === first)) { rounds.push(round); return }
    }
    if (m < 2) return
    for (let mask = 0; mask < 2 ** k; mask++) {
      const kept = Array.from({ length: k }, (_, i) => ((mask >> i) & 1 ? m - 1 - i : i))
      if (m % 2) kept.push(k)
      kept.sort((x, y) => x - y)
      play(kept.map(i => row[i]), round + 1)
    }
  }
  play(Array.from({ length: n }, (_, i) => i + 1), 1)
  return [Math.min(...rounds), Math.max(...rounds)]
}

test('1900 two players that open as a pair meet in round 1', () => {
  assert.deepEqual(earliestAndLatest(6, 2, 5), [1, 1])
  assert.deepEqual(earliestAndLatest(4, 2, 3), [1, 1])
})

test('1900 a forced meeting in a later round', () => {
  // Player 1 always wins, so with 2 in a row of four, 1 meets 2 only in round 2.
  assert.deepEqual(earliestAndLatest(4, 1, 2), [2, 2])
  // Five players: if 2 wins its pair, row [1, 2, 3] meets in round 2;
  // if 4 wins, row [1, 3, 4] pairs 1 with 4 and 3 waits, so the meeting slides to round 3.
  assert.deepEqual(earliestAndLatest(5, 1, 3), [2, 3])
})

test('1900 matches the unrestricted enumeration for every pair up to 8 players', () => {
  for (let n = 2; n <= 8; n++) {
    for (let first = 1; first <= n; first++) {
      for (let second = first + 1; second <= n; second++) {
        assert.deepEqual(earliestAndLatest(n, first, second), brute(n, first, second), `n=${n} ${first},${second}`)
      }
    }
  }
})

test('1900 trace ends with the same result and a why on every frame', () => {
  const run = buildTrace(parseInput('{"n":6,"first":2,"second":5}'))
  assert.deepEqual(run.result, earliestAndLatest(6, 2, 5))
  assert.equal(run.frames.at(-1).phase, 'done')
  for (const frame of run.frames) assert.ok(frame.why && frame.why.split(' ').length < 25)
})

test('1900 every comparison frame names two values and an operator', () => {
  const run = buildTrace(parseInput('{"n":7,"first":3,"second":6}'))
  const comparisons = run.frames.filter(frame => frame.compare)
  assert.ok(comparisons.length > 0)
  for (const frame of comparisons) {
    assert.ok(['=', '≠'].includes(frame.compare.op))
    assert.ok(frame.compare.left.label && frame.compare.right.label && frame.compare.verdict)
  }
})

test('1900 parser rejects bad players', () => {
  assert.throws(() => parseInput('{"n":4,"first":2,"second":2}'))
  assert.throws(() => parseInput('{"n":4,"first":1,"second":5}'))
  assert.throws(() => parseInput('{"n":9,"first":1,"second":2}'))
})
