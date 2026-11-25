import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a plain array kept from most to least recent, scanned linearly.
function oracle({ capacity, commands, args }) {
  let order = []
  const out = []
  commands.forEach((command, i) => {
    const argList = args[i]
    const index = order.findIndex(e => e.key === argList[0])
    if (command === 'get') {
      if (index < 0) { out.push(-1); return }
      const [entry] = order.splice(index, 1)
      order.unshift(entry)
      out.push(entry.value)
      return
    }
    if (index >= 0) {
      const [entry] = order.splice(index, 1)
      entry.value = argList[1]
      order.unshift(entry)
    } else {
      if (order.length === capacity) order.pop()
      order.unshift({ key: argList[0], value: argList[1] })
    }
    out.push(null)
  })
  return out
}

// commands and args exclude the constructor; args[0] is the capacity list for LRUCache.
const input = (commands, args) => JSON.stringify({ commands: ['LRUCache', ...commands], args })

test('the reference sequence evicts the least recently used key after a read refresh', () => {
  // put 1, put 2, read 1 (2 becomes least recent), put 3 evicts 2, then 2 is gone and 3 is kept.
  const text = input(['put', 'put', 'get', 'put', 'get', 'get'], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [3]])
  assert.deepEqual(buildTrace(parseInput(text)).result, [null, null, 1, null, -1, 3])
})

test('overwriting an existing key does not consume a slot', () => {
  const run = buildTrace(parseInput(input(['put', 'put', 'get', 'get'], [[2], [5, 15], [5, 35], [5], [9]])))
  assert.deepEqual(run.result, [null, null, 35, -1])
})

test('capacity one evicts on every new key', () => {
  const run = buildTrace(parseInput(input(['put', 'get', 'put', 'get', 'get'], [[1], [7, 17], [7], [8, 18], [7], [8]])))
  assert.deepEqual(run.result, [null, 17, null, -1, 18])
})

test('random operation lists match the array oracle', () => {
  let seed = 31
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const capacity = 1 + rnd(4)
    const commands = []
    const args = [[capacity]]
    const count = 1 + rnd(20)
    for (let k = 0; k < count; k++) {
      const key = rnd(6)
      if (rnd(2) === 0) { commands.push('get'); args.push([key]) } else { commands.push('put'); args.push([key, rnd(50)]) }
    }
    const text = JSON.stringify({ commands: ['LRUCache', ...commands], args })
    const parsed = parseInput(text)
    assert.deepEqual(buildTrace(parsed).result, oracle(parsed), text)
  }
})

test('parseInput rejects malformed operations and visual overflow', () => {
  assert.throws(() => parseInput('{"commands":["get"],"args":[[1]]}'), /first command/)
  assert.throws(() => parseInput('{"commands":["LRUCache","pop"],"args":[[2],[1]]}'), /"get" or "put"/)
  assert.throws(() => parseInput('{"commands":["LRUCache","put"],"args":[[2],[1]]}'), /\[key, value\]/)
  assert.throws(() => parseInput('{"commands":["LRUCache","get"],"args":[[2]]}'), /same length|\[key\]/)
  assert.throws(() => parseInput('{"commands":["LRUCache"],"args":[[11]]}'), /visual limit|from 1 to 10/)
})

test('frames name known phases, real pseudocode lines and mapped Python lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input(['put', 'get', 'put'], [[2], [1, 10], [1], [2, 20]]))))
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('Python class agrees with the oracle', () => {
  const cases = [
    { commands: ['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'], args: [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]] },
    { commands: ['LRUCache', 'put', 'put', 'put', 'get', 'get'], args: [[3], [1, 10], [2, 20], [3, 30], [1], [3]] },
  ]
  const driver = `
import json, sys
cases = json.loads(sys.argv[1])
out = []
for case in cases:
    cache = None
    results = []
    for command, args in zip(case['commands'], case['args']):
        if command == 'LRUCache':
            cache = LRUCache(*args)
            results.append(None)
        elif command == 'get':
            results.append(cache.get(*args))
        else:
            cache.put(*args)
            results.append(None)
    out.append(results)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', `${python}\n${driver}`, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const expected = cases.map(c => [null, ...oracle({ capacity: c.args[0][0], commands: c.commands.slice(1), args: c.args.slice(1) })])
  assert.deepEqual(JSON.parse(out), expected)
})
