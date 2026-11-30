import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

const run = ops => buildTrace({ ops }).result

test('2254 upload reuses the smallest freed id before a fresh one', () => {
  const trace = buildTrace({ ops: [['upload', 'ab'], ['upload', 'cd'], ['upload', 'ef'], ['remove', 2], ['remove', 0], ['upload', 'gh'], ['upload', 'ij']] })
  const uploads = trace.frames.filter(f => f.op && f.op[0] === 'upload').map(f => f.result)
  assert.deepEqual(uploads, [0, 1, 2, 0, 2])
})

test('2254 watch returns the inclusive substring and counts a view', () => {
  const trace = buildTrace({ ops: [['upload', 'abcdef'], ['watch', 0, 1, 3], ['getViews', 0]] })
  assert.deepEqual(trace.result, ['bcd', 1])
})

test('2254 watch clamps the end minute to the content length', () => {
  assert.deepEqual(run([['upload', 'abc'], ['watch', 0, 1, 9]]), ['bc'])
})

test('2254 missing videos return sentinels and change nothing', () => {
  assert.deepEqual(run([['getViews', 7], ['getLikesAndDislikes', 7], ['watch', 7, 0, 1], ['like', 7], ['remove', 7]]), [-1, [-1], '', ])
})

test('2254 likes and dislikes accumulate per video', () => {
  assert.deepEqual(run([['upload', 'hi'], ['like', 0], ['like', 0], ['dislike', 0], ['getLikesAndDislikes', 0]]), [[2, 1]])
})

test('2254 a removed id returns to the free list and is not counted', () => {
  assert.deepEqual(run([['upload', 'hi'], ['remove', 0], ['getViews', 0], ['like', 0], ['getLikesAndDislikes', 0]]), [-1, [-1]])
})

test('2254 frames end with a done frame and carry comparisons', () => {
  const trace = buildTrace({ ops: [['upload', 'hi'], ['watch', 0, 0, 1]] })
  assert.equal(trace.frames.at(-1).phase, 'done')
  assert.ok(trace.frames.every(f => f.pythonLine >= 1))
  assert.ok(trace.frames.filter(f => f.op).every(f => f.compare && f.compare.verdict))
})

test('2254 parser rejects bad content and out-of-range watch bounds', () => {
  assert.throws(() => parseInput('{"ops":[["upload","AB"]]}'))
  assert.throws(() => parseInput('{"ops":[["watch",0,3,1]]}'))
  assert.throws(() => parseInput('{"ops":[]}'))
})
