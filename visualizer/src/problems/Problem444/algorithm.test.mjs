import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: org is the unique length-n permutation of 1..n containing every sequence as a subsequence.
// (Exhaustive over permutations, so it is only used for n <= 6.)
function isSubsequence(seq, arr) {
  let j = 0
  for (const v of arr) if (j < seq.length && seq[j] === v) j++
  return j === seq.length
}
function oracle({ org, seqs }) {
  const n = org.length
  const values = [...Array(n).keys()].map(i => i + 1)
  let count = 0
  const used = new Array(n + 1).fill(false)
  const cur = []
  const permute = () => {
    if (cur.length === n) {
      if (seqs.every(seq => isSubsequence(seq, cur))) count++
      return
    }
    for (const v of values) {
      if (used[v]) continue
      used[v] = true
      cur.push(v)
      permute()
      cur.pop()
      used[v] = false
    }
  }
  permute()
  return count === 1 && seqs.every(seq => isSubsequence(seq, org))
}

// Deterministic generator of small permutations and sequences drawn from random permutations.
function samples(count, seed) {
  let state = seed
  const rand = m => { state = (state * 1103515245 + 12345) % 2147483648; return state % m }
  const out = []
  for (let t = 0; t < count; t++) {
    const n = 1 + rand(6)
    const org = [...Array(n).keys()].map(i => i + 1)
    for (let i = n - 1; i > 0; i--) { const j = rand(i + 1); [org[i], org[j]] = [org[j], org[i]] }
    const seqs = []
    const k = 1 + rand(4)
    for (let s = 0; s < k; s++) {
      const len = 1 + rand(n)
      const pool = rand(2) ? [...org] : [...Array(n).keys()].map(i => i + 1)
      const seq = []
      // Sequences are increasing in org order so they are consistent with org, or sometimes arbitrary.
      if (rand(2)) {
        const picked = org.filter(() => rand(2) === 0).slice(0, len)
        if (picked.length) seqs.push(picked)
      } else {
        for (let x = 0; x < len; x++) seq.push(pool[rand(pool.length)])
        if (seq.length) seqs.push([...new Set(seq)])
      }
    }
    out.push({ org, seqs: seqs.length ? seqs : [[org[0]]] })
  }
  return out
}

test('solver verdict matches the exhaustive oracle on presets and generated small cases', () => {
  const presets = [
    { org: [1, 2, 3, 4, 5, 6], seqs: [[1, 2, 3], [2, 4], [3, 4], [4, 5], [5, 6]] },
    { org: [1, 2, 3, 4], seqs: [[1, 2], [1, 3], [2, 4], [3, 4]] },
    { org: [1, 2, 3], seqs: [[1, 2, 3]] },
    { org: [1], seqs: [[1]] },
  ]
  for (const input of [...presets, ...samples(400, 3)]) {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(run.result, oracle(input), JSON.stringify(input))
  }
})

test('rejects malformed input and values outside 1..n', () => {
  assert.throws(() => parseInput('[1]'), /org array/)
  assert.throws(() => parseInput('{"org":[1,1],"seqs":[[1]]}'), /permutation/)
  assert.throws(() => parseInput('{"org":[1,2],"seqs":[[3]]}'), /1..n/)
})

test('frames name known phases and existing lines; verdict is set on the last frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ org: [1, 2, 3], seqs: [[1, 2, 3]] }, { org: [1, 2, 3, 4], seqs: [[1, 2], [1, 3], [2, 4], [3, 4]] }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).verdict, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ org: [1, 2, 3, 4], seqs: [[1, 2], [1, 3], [2, 4], [3, 4]] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and generated cases', () => {
  const inputs = [
    { org: [1, 2, 3, 4, 5, 6], seqs: [[1, 2, 3], [2, 4], [3, 4], [4, 5], [5, 6]] },
    { org: [1, 2, 3, 4], seqs: [[1, 2], [1, 3], [2, 4], [3, 4]] },
    ...samples(60, 17),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_recover_only_org(d['org'], d['seqs']) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => assert.equal(results[index], oracle(input), JSON.stringify(input)))
})
