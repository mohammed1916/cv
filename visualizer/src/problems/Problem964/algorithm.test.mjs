import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

const solve = (x, target) => buildTrace({ x, target }).result

// Oracle: with no parentheses, every term of the expression is a power of x (x/x is one, x^i costs i copies, and the
// term 1 costs two copies). The target is a signed sum of such terms, so search over coefficients for each power and
// keep the cheapest total copy count. The operator count is that total minus one.
function oracle(x, target) {
  const powers = []
  for (let p = 1, i = 0; p <= 2 * target + x; p *= x, i += 1) powers.push({ value: p, cost: i === 0 ? 2 : i })
  const K = x + 1
  let states = new Map([[0, 0]])
  for (const { value, cost } of powers) {
    const next = new Map()
    for (const [sum, c0] of states) {
      for (let c = -K; c <= K; c += 1) {
        const s2 = sum + c * value
        if (Math.abs(s2) > 4 * target + 4 * x) continue
        const cost2 = c0 + Math.abs(c) * cost
        if (!next.has(s2) || next.get(s2) > cost2) next.set(s2, cost2)
      }
    }
    states = next
  }
  return states.get(target) - 1
}

test('964 hand-checked presets', () => {
  assert.equal(solve(3, 19), 5)
  assert.equal(solve(5, 501), 8)
  assert.equal(solve(100, 1), 1)
})

test('964 a target equal to x needs no operators', () => {
  assert.equal(solve(7, 7), 0)
})

test('964 parser rejects a base of one', () => {
  assert.throws(() => parseInput('{"x":1,"target":5}'))
})

test('964 matches the expression enumeration on small inputs', () => {
  for (let x = 2; x <= 4; x += 1) {
    for (let target = 1; target <= 30; target += 1) {
      assert.equal(solve(x, target), oracle(x, target), JSON.stringify({ x, target }))
    }
  }
})
