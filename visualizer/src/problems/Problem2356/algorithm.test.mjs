import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

const solve = Teacher => buildTrace({ Teacher }).result

test('repeated subjects for one teacher count once', () => {
  assert.deepEqual(solve([[7, 3, 2], [7, 5, 2], [7, 3, 6]]), [[7, 2]])
})

test('teachers appear in ascending id order with their own counts', () => {
  assert.deepEqual(solve([[8, 4, 1], [8, 9, 1], [9, 2, 5], [9, 2, 5]]), [[8, 2], [9, 1]])
})

test('a single row gives one subject', () => {
  assert.deepEqual(solve([[1, 1, 1]]), [[1, 1]])
})

test('repeats are flagged with an equal comparison', () => {
  const { frames } = buildTrace({ Teacher: [[2, 5, 1], [2, 5, 1], [2, 6, 1]] })
  const rows = frames.filter(f => f.phase === 'add')
  assert.equal(rows[0].compare.verdict, null)
  assert.match(rows[1].compare.verdict, /duplicate/)
  assert.equal(rows[2].compare.left.value, 2)
})

test('every frame carries a reason', () => {
  const { frames } = buildTrace({ Teacher: [[1, 1, 1], [1, 2, 1]] })
  assert.ok(frames.every(f => typeof f.why === 'string' && f.why.length > 0))
})

test('parser rejects bad rows', () => {
  assert.throws(() => parseInput('{"Teacher":[[1,2]]}'))
  assert.throws(() => parseInput('{"Teacher":[]}'))
  assert.deepEqual(parseInput('{"Teacher":[[1,2,3]]}'), { Teacher: [[1, 2, 3]] })
})
