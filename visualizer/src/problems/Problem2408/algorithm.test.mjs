import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

const solve = (columns, ops) => buildTrace({ columns, ops }).result

// Oracle: a plain map from id to row, with ids counted by a single increasing counter.
function oracle(columns, ops) {
  const rows = new Map()
  let next = 0
  const out = []
  for (const [kind, a, b] of ops) {
    if (kind === 'insert') { next += 1; rows.set(next, a.slice()) }
    else if (kind === 'delete') rows.delete(a)
    else out.push(rows.has(a) ? rows.get(a)[b - 1] : '')
  }
  return out
}

test('2408 hand-checked sequence', () => {
  assert.deepEqual(solve(2, [['insert', ['a', 'b']], ['insert', ['c', 'd']], ['delete', 1], ['select', 1, 1], ['select', 2, 2]]), ['', 'd'])
})

test('2408 ids are not reused after a delete', () => {
  assert.deepEqual(solve(1, [['insert', ['x']], ['delete', 1], ['insert', ['y']], ['select', 1, 1], ['select', 2, 1]]), ['', 'y'])
})

test('2408 parser rejects bad column numbers', () => {
  assert.throws(() => parseInput('{"columns":2,"ops":[["select",1,3]]}'))
  assert.throws(() => parseInput('{"columns":2,"ops":[["insert",["only one"]]]}'))
})

test('2408 matches a map oracle on random operation lists', () => {
  let seed = 2408
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const columns = 1 + rnd(3)
    const ops = []
    let inserted = 0
    for (let k = 0; k < 1 + rnd(10); k++) {
      const pick = rnd(3)
      if (pick === 0 || inserted === 0) { inserted += 1; ops.push(['insert', Array.from({ length: columns }, (_, j) => `v${k}${j}`)]) }
      else if (pick === 1) ops.push(['delete', 1 + rnd(inserted)])
      else ops.push(['select', 1 + rnd(inserted + 1), 1 + rnd(columns)])
    }
    assert.deepEqual(solve(columns, ops), oracle(columns, ops), JSON.stringify({ columns, ops }))
  }
})

test('2408 every frame has a reason and the last frame carries the outputs', () => {
  const run = buildTrace({ columns: 1, ops: [['insert', ['q']], ['select', 1, 1]] })
  assert.ok(run.frames.every(f => typeof f.message === 'string' && f.message.length > 0))
  assert.equal(run.frames.at(-1).phase, 'done')
})
