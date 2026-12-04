import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput, phases, examples, code, python, pythonLineMap } from './algorithm.js'

test('1598 examples, code and python are well formed', () => {
  assert.ok(examples.length >= 3)
  for (const example of examples) {
    const run = buildTrace(parseInput(example.input))
    assert.equal(run.frames[0].phase, 'start')
    assert.equal(run.frames.at(-1).phase, 'done')
    for (const frame of run.frames) assert.ok(phases.some(p => p.id === frame.phase))
  }
  assert.equal(code.length, 7)
  assert.ok(python.includes('def minOperations'))
  assert.equal(Object.keys(pythonLineMap).length, code.length)
})

test('1598 matches the expected answers', () => {
  assert.equal(buildTrace(parseInput('["docs/","img2/","../","logs/","./","../"]')).result, 1)
  assert.equal(buildTrace(parseInput('["../","../","src/"]')).result, 1)
  assert.equal(buildTrace(parseInput('["./","./","./"]')).result, 0)
  assert.equal(buildTrace(parseInput('["a1/","b2/","c3/","../","../","../"]')).result, 0)
  assert.equal(buildTrace(parseInput('["x/","../","../","y9/","./","z/"]')).result, 2)
})

test('1598 rejects invalid input', () => {
  for (const bad of ['[]', '"d1/"', '["D1/"]', '["d1"]']) assert.throws(() => parseInput(bad))
})
