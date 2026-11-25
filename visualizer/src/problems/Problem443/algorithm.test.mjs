import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: regex-free grouping into runs, then build the expected string and its length.
function oracle(chars) {
  const runs = []
  for (const c of chars) {
    if (runs.length && runs.at(-1).ch === c) runs.at(-1).n += 1
    else runs.push({ ch: c, n: 1 })
  }
  const text = runs.map(({ ch, n }) => (n > 1 ? ch + String(n) : ch)).join('')
  return [...text]
}

// Deterministic generator of inputs with long runs (counts of 10+ included) and symbols.
function sampleArrays(count, seed) {
  let state = seed
  const rand = m => { state = (state * 1103515245 + 12345) % 2147483648; return state % m }
  const alphabet = ['a', 'b', '1', '#', 'Z']
  const out = []
  for (let t = 0; t < count; t++) {
    const arr = []
    const target = 1 + rand(30)
    while (arr.length < target) {
      const ch = alphabet[rand(alphabet.length)]
      const run = 1 + (rand(4) === 0 ? rand(14) : rand(2))
      for (let k = 0; k < run && arr.length < target; k++) arr.push(ch)
    }
    out.push(arr)
  }
  return out
}

test('compressed output and length match the run-grouping oracle on presets and generated inputs', () => {
  const presets = [['a', 'a', 'b', 'b', 'c', 'c', 'c'], ['a'], ['a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b']]
  for (const chars of [...presets, ...sampleArrays(300, 11)]) {
    const run = buildTrace(parseInput(JSON.stringify(chars)))
    const expected = oracle(chars)
    assert.equal(run.result, expected.length, JSON.stringify(chars))
    assert.deepEqual(run.output, expected, JSON.stringify(chars))
  }
})

test('rejects non-character entries and empty input', () => {
  assert.throws(() => parseInput('["ab"]'), /one printable character/)
  assert.throws(() => parseInput('["a", " "]'), /one printable character/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and existing lines; each frame holds its own array copy', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(['a', 'a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b']))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).chars.slice(0, run.result), run.output)
  assert.notEqual(run.frames[0].chars, run.frames[1].chars)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(['a', 'a', 'b', 'c', 'c', 'c']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and generated inputs', () => {
  const inputs = [['a', 'a', 'b', 'b', 'c', 'c', 'c'], ['a'], ...sampleArrays(40, 5)]
  const script = `${python}\nimport json,sys\nout=[]\nfor a in json.loads(sys.argv[1]):\n    arr=list(a)\n    k=compress(arr)\n    out.append([k, arr[:k]])\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((chars, index) => {
    const [k, prefix] = results[index]
    assert.equal(k, oracle(chars).length, JSON.stringify(chars))
    assert.deepEqual(prefix, oracle(chars), JSON.stringify(chars))
  })
})
