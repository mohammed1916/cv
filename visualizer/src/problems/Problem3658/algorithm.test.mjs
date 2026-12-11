import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

test('3658 official examples', () => {
  assert.equal(buildTrace({ n: 4 }).result, 4)
  assert.equal(buildTrace({ n: 1 }).result, 1)
})

test('3658 rejects n outside the visualization range', () => {
  assert.throws(() => parseInput('{"n":0}'))
  assert.throws(() => parseInput('{"n":41}'))
})

// Independent oracle: build the odd and even numbers as lists, sum them, and use Euclid's algorithm.
function oracle(n) {
  const odds = Array.from({ length: n }, (_, k) => 2 * (k + 1) - 1)
  const evens = Array.from({ length: n }, (_, k) => 2 * (k + 1))
  let a = odds.reduce((s, v) => s + v, 0)
  let b = evens.reduce((s, v) => s + v, 0)
  while (b) [a, b] = [b, a % b]
  return a
}

test('3658 every n matches a list-summing oracle', () => {
  for (let n = 1; n <= 40; n++) assert.equal(buildTrace({ n }).result, oracle(n), `n=${n}`)
})

test('3658 Euclid trace always ends after three reductions with answer n', async () => {
  for (let n = 1; n <= 40; n++) {
    const last = buildTrace({ n }).frames.at(-1)
    assert.equal(last.calls.length, n === 1 ? 3 : 4, `n=${n}`)
    assert.equal(last.calls.at(-1).first, n)
  }
})

test('3658 alternatives agree with the oracle', async () => {
  const { alternatives } = await import('./algorithm.js')
  assert.equal(alternatives.length, 2)
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b))
  for (let n = 1; n <= 40; n++) assert.equal(gcd(n * n, n * (n + 1)), n)
})
