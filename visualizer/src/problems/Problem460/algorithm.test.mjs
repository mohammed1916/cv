import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: store a last-use timestamp per key and evict the minimum (frequency, timestamp).
// It shares no data structure with the solver.
function oracle(capacity, ops) {
  const entries = new Map() // key -> { value, freq, last }
  const outputs = []
  let clock = 0
  for (const op of ops) {
    clock += 1
    if (op.type === 'get') {
      const entry = entries.get(op.key)
      if (!entry) {
        outputs.push(-1)
      } else {
        entry.freq += 1
        entry.last = clock
        outputs.push(entry.value)
      }
      continue
    }
    if (capacity === 0) continue
    const existing = entries.get(op.key)
    if (existing) {
      existing.value = op.value
      existing.freq += 1
      existing.last = clock
      continue
    }
    if (entries.size === capacity) {
      let victim = null
      for (const [key, entry] of entries) {
        if (victim === null || entry.freq < entries.get(victim).freq
          || (entry.freq === entries.get(victim).freq && entry.last < entries.get(victim).last)) victim = key
      }
      entries.delete(victim)
    }
    entries.set(op.key, { value: op.value, freq: 1, last: clock })
  }
  return outputs
}

function randomCase(seed, length, capacity, keySpace) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state }
  const ops = Array.from({ length }, () => {
    const key = next() % keySpace
    return next() % 2 === 0 ? { type: 'put', key, value: next() % 100 } : { type: 'get', key }
  })
  return { capacity, ops }
}

test('solver matches the timestamp oracle on random operation sequences', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const capacity = seed % 5 // includes the zero-capacity boundary
    const input = randomCase(seed, 25, capacity, 6)
    assert.deepEqual(buildTrace(input).result, oracle(input.capacity, input.ops), `seed=${seed}`)
  }
})

test('authored presets match the oracle, including the tie-break and zero capacity', () => {
  const frequencyTie = { capacity: 3, ops: [
    { type: 'put', key: 11, value: 41 }, { type: 'put', key: 22, value: 52 }, { type: 'put', key: 33, value: 63 },
    { type: 'get', key: 11 }, { type: 'get', key: 22 }, { type: 'put', key: 44, value: 74 }, { type: 'get', key: 33 },
    { type: 'put', key: 55, value: 85 }, { type: 'get', key: 44 }, { type: 'get', key: 11 },
  ] }
  assert.deepEqual(buildTrace(frequencyTie).result, oracle(3, frequencyTie.ops))
  assert.deepEqual(buildTrace(frequencyTie).result, [41, 52, -1, -1, 41])
  const zero = { capacity: 0, ops: [{ type: 'put', key: 7, value: 17 }, { type: 'get', key: 7 }] }
  assert.deepEqual(buildTrace(zero).result, [-1])
})

test('parseInput validates the form, ranges and the visual limit', () => {
  assert.deepEqual(parseInput('2 | put 1 1, get 1'), { capacity: 2, ops: [{ type: 'put', key: 1, value: 1 }, { type: 'get', key: 1 }] })
  assert.throws(() => parseInput('2 put 1 1'), /capacity \| ops/)
  assert.throws(() => parseInput('x | get 1'), /whole number/)
  assert.throws(() => parseInput('2 | pull 1'), /not put/)
  assert.throws(() => parseInput('2 | get 100001'), /at most 10\^5/)
  assert.throws(() => parseInput('2 | put 1 1000000001'), /at most 10\^9/)
  assert.throws(() => parseInput(`2 | ${Array.from({ length: 41 }, () => 'get 1').join(', ')}`), /Visual limit/)
})

test('frames use known phases, existing pseudocode lines, and record outputs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const input = parseInput('2 | put 1 1, put 2 2, get 1, put 3 3, get 2, get 3')
  const run = assertWorkspaceRun(algorithm, buildTrace(input))
  assert.deepEqual(run.frames.at(-1).result, [1, -1, 3])
  for (const frame of run.frames) assert.ok(Array.isArray(frame.groups))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('1 | put 1 1, put 2 2, get 1')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('every mapped Python line points at a non-empty Python statement', () => {
  const lines = python.split('\n')
  for (const [pseudo, pythonLine] of Object.entries(pythonLineMap)) {
    assert.ok(lines[pythonLine - 1]?.trim(), `pseudocode ${pseudo} maps to empty Python line ${pythonLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const cases = [{ capacity: 3, ops: [{ type: 'put', key: 11, value: 41 }, { type: 'put', key: 22, value: 52 }, { type: 'put', key: 33, value: 63 }, { type: 'get', key: 11 }, { type: 'get', key: 22 }, { type: 'put', key: 44, value: 74 }, { type: 'get', key: 33 }, { type: 'put', key: 55, value: 85 }, { type: 'get', key: 44 }, { type: 'get', key: 11 }] }, { capacity: 0, ops: [{ type: 'put', key: 7, value: 17 }, { type: 'get', key: 7 }] }]
  for (let seed = 1; seed <= 60; seed++) cases.push(randomCase(seed, 20, seed % 4, 5))
  const script = `${python}
import json, sys
out = []
for case in json.loads(sys.argv[1]):
    cache = LFUCache(case['capacity'])
    res = []
    for op in case['ops']:
        if op['type'] == 'put':
            cache.put(op['key'], op['value'])
        else:
            res.append(cache.get(op['key']))
    out.append(res)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((input, index) => assert.deepEqual(results[index], oracle(input.capacity, input.ops), `case ${index}`))
})
