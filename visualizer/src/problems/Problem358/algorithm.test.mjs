import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every permutation of the characters and keep those whose equal characters are k apart.
function permutations(chars) {
  if (chars.length <= 1) return [chars]
  const out = []
  chars.forEach((ch, index) => {
    const rest = [...chars.slice(0, index), ...chars.slice(index + 1)]
    for (const tail of permutations(rest)) out.push([ch, ...tail])
  })
  return out
}

function spacedOk(text, k) {
  for (let i = 0; i < text.length; i++) {
    for (let j = i + 1; j < Math.min(text.length, i + k); j++) {
      if (text[i] === text[j]) return false
    }
  }
  return true
}

function oracleExists(s, k) {
  const seen = new Set()
  return permutations([...s]).some(chars => {
    const text = chars.join('')
    if (seen.has(text)) return false
    seen.add(text)
    return spacedOk(text, k)
  })
}

// Deterministic pseudo-random strings so failures are reproducible.
function* cases() {
  let seed = 12345
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  for (let round = 0; round < 400; round++) {
    const length = 1 + Math.floor(next() * 7)
    const alphabet = 'abc'.slice(0, 1 + Math.floor(next() * 3))
    let s = ''
    for (let i = 0; i < length; i++) s += alphabet[Math.floor(next() * alphabet.length)]
    const k = Math.floor(next() * (length + 1))
    yield { s, k }
  }
}

test('greedy agrees with the permutation oracle on random small strings', () => {
  for (const { s, k } of cases()) {
    const run = buildTrace({ s, k })
    const exists = k <= 1 || oracleExists(s, k)
    if (!exists) {
      assert.equal(run.result, '', `s=${s} k=${k} should be impossible`)
      continue
    }
    assert.ok(run.result.length === s.length, `s=${s} k=${k} returned "${run.result}"`)
    assert.deepEqual([...run.result].sort(), [...s].sort(), `s=${s} k=${k} is not a permutation`)
    assert.ok(spacedOk(run.result, k), `s=${s} k=${k} result "${run.result}" breaks spacing`)
  }
})

test('parseInput rejects malformed input and out-of-range k', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('{"s":"AB","k":1}'), /lowercase/)
  assert.throws(() => parseInput('{"s":"ab","k":3}'), /0 to len/)
  assert.deepEqual(parseInput('{"s":"planet","k":4}'), { s: 'planet', k: 4 })
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ s: 'aaaabbbbccccdd', k: 3 }, { s: 'aaaaabbc', k: 3 }, { s: 'aabbccc', k: 0 }, { s: 'planet', k: 4 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every highlighted pseudocode line maps to a Python line', () => {
  const used = new Set(buildTrace({ s: 'aaaabbbbccccdd', k: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the test cases', () => {
  const inputs = [...cases()].slice(0, 120)
  const script = `${python}\nimport json,sys\nprint(json.dumps([rearrange_string(c['s'], c['k']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((c, index) => {
    const exists = c.k <= 1 || oracleExists(c.s, c.k)
    if (!exists) assert.equal(results[index], '', `python s=${c.s} k=${c.k}`)
    else assert.ok(spacedOk(results[index], c.k) && results[index].length === c.s.length, `python s=${c.s} k=${c.k}`)
  })
})
