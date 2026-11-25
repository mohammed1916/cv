import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/kill-process.js'

// Independent oracle: breadth-first search from the kill target over parent -> child edges.
function oracle({ pid, ppid, kill }) {
  const edges = new Map()
  pid.forEach((child, i) => {
    if (!edges.has(ppid[i])) edges.set(ppid[i], [])
    edges.get(ppid[i]).push(child)
  })
  const seen = new Set([kill])
  const queue = [kill]
  while (queue.length) {
    const at = queue.shift()
    for (const next of edges.get(at) ?? []) {
      if (!seen.has(next)) {
        seen.add(next)
        queue.push(next)
      }
    }
  }
  return [...seen].sort((a, b) => a - b)
}

// Deterministic random forests: each new process picks an earlier process (or 0) as its parent.
function sampleForests() {
  let seed = 8191
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const forests = []
  for (let k = 0; k < 150; k++) {
    const size = 1 + Math.floor(next() * 15)
    const pid = []
    const ppid = []
    for (let i = 0; i < size; i++) {
      pid.push(10 + i * 3)
      ppid.push(i === 0 || next() < 0.15 ? 0 : pid[Math.floor(next() * i)])
    }
    forests.push({ pid, ppid, kill: pid[Math.floor(next() * size)] })
  }
  return forests
}

test('matches the breadth-first oracle on deterministic random forests', () => {
  for (const forest of sampleForests()) {
    const run = buildTrace(parseInput(JSON.stringify(forest)))
    assert.deepEqual([...run.result].sort((a, b) => a - b), oracle(forest), JSON.stringify(forest))
  }
})

test('authored presets agree with the oracle', () => {
  for (const preset of presets) {
    const forest = { pid: preset.pid, ppid: preset.ppid, kill: preset.kill }
    assert.deepEqual([...buildTrace(parseInput(JSON.stringify(forest))).result].sort((a, b) => a - b), oracle(forest), preset.label)
  }
})

test('rejects malformed input and structural violations', () => {
  assert.throws(() => parseInput('[1,2]'), /JSON object/)
  assert.throws(() => parseInput('{"pid":[1],"ppid":[0,1],"kill":1}'), /same length/)
  assert.throws(() => parseInput('{"pid":[1,1],"ppid":[0,1],"kill":1}'), /unique/)
  assert.throws(() => parseInput('{"pid":[1],"ppid":[0],"kill":7}'), /one of the pid values/)
  assert.throws(() => parseInput('not json'), /JSON object/)
})

test('the process count limit is labelled as a visual limit', () => {
  const pid = Array.from({ length: 201 }, (_, i) => i + 1)
  const ppid = pid.map((_, i) => (i === 0 ? 0 : pid[i - 1]))
  assert.throws(() => buildTrace({ pid, ppid, kill: 1 }), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ pid: preset.pid, ppid: preset.ppid, kill: preset.kill }))))
    assert.deepEqual(run.frames.at(-1).result, run.result)
    assert.equal(run.frames.filter(frame => frame.result !== null).length, 1)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle and with the trace order on representative forests', () => {
  const forests = [...presets.map(({ pid, ppid, kill }) => ({ pid, ppid, kill })), ...sampleForests().slice(0, 40)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([kill_process(f['pid'], f['ppid'], f['kill']) for f in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(forests)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const pythonOrders = JSON.parse(out)
  pythonOrders.forEach((order, index) => {
    assert.deepEqual([...order].sort((a, b) => a - b), oracle(forests[index]))
    assert.deepEqual(order, buildTrace(parseInput(JSON.stringify(forests[index]))).result, 'same DFS order')
  })
})
