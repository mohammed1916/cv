import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: an undirected graph on start plus the bank, with an edge when two genes
// differ in exactly one position. Floyd-Warshall gives the shortest start-to-end distance.
function oracle(start, end, bank) {
  if (start === end) return 0
  const bankSet = new Set(bank)
  if (!bankSet.has(end)) return -1
  const nodes = [start, ...new Set(bank)]
  const differ = (a, b) => [...a].filter((letter, index) => letter !== b[index]).length === 1
  const n = nodes.length
  const dist = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : differ(nodes[i], nodes[j]) ? 1 : Infinity)))
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j]
  }
  const target = nodes.indexOf(end)
  return Number.isFinite(dist[0][target]) ? dist[0][target] : -1
}

// Seeded generator: genes are random walks from the start so many cases are reachable.
function makeCase(seed) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const letters = 'ACGT'
  const randomGene = () => Array.from({ length: 8 }, () => letters[Math.floor(next() * 4)]).join('')
  const mutate = gene => {
    const index = Math.floor(next() * 8)
    return gene.slice(0, index) + letters[Math.floor(next() * 4)] + gene.slice(index + 1)
  }
  const start = randomGene()
  const bank = []
  let walker = start
  const size = Math.floor(next() * 11)
  for (let i = 0; i < size; i++) {
    walker = next() < 0.7 ? mutate(walker) : randomGene()
    bank.push(walker)
  }
  const end = bank.length && next() < 0.8 ? bank[Math.floor(next() * bank.length)] : randomGene()
  return { start, end, bank }
}

test('random cases match the Floyd-Warshall oracle, including unreachable and empty banks', () => {
  let reachable = 0
  for (let seed = 1; seed <= 300; seed++) {
    const { start, end, bank } = makeCase(seed)
    const run = buildTrace({ start, end, bank })
    assert.equal(run.result, oracle(start, end, bank), `seed ${seed}`)
    if (run.result > 0) reachable++
  }
  assert.ok(reachable > 20, 'the generator should produce reachable cases')
})

test('fixed cases: start equals end, missing end, one step, and a bank that cannot connect', () => {
  assert.equal(buildTrace(parseInput('AAAAAAAA AAAAAAAA')).result, 0)
  assert.equal(buildTrace(parseInput('AAAAAAAA CCCCCCCC')).result, -1)
  assert.equal(buildTrace(parseInput('AAAAAAAA AAAAAAAC AAAAAAAC')).result, 1)
  assert.equal(buildTrace(parseInput('AAAAAAAA CCCCCCCC AAAAAAAC CCCCCCCC')).result, -1)
  assert.equal(buildTrace(parseInput('AAAAAAAA CCCCCCCC AAAAAAAC AAAAAAAG CCCCCCCC')).result, -1)
  assert.equal(buildTrace(parseInput('ACGTACGT TCGAACGA TCGTACGT TCGAACGT TCGAACGA ACGAACGT')).result, 3)
})

test('parser rejects bad genes, too many bank genes and a missing end gene', () => {
  assert.throws(() => parseInput('AAAAAAA AAAAAAAA'), /exactly 8 letters/)
  assert.throws(() => parseInput('AAAAAAAA AAAAAAAN'), /exactly 8 letters/)
  assert.throws(() => parseInput('AAAAAAAA'), /start gene and the end gene/)
  const eleven = ['AAAAAAAA', 'CCCCCCCC', ...Array.from({ length: 11 }, () => 'AAAAAAAC')].join(' ')
  assert.throws(() => parseInput(eleven), /at most 10/)
  assert.deepEqual(parseInput('AAAAAAAA CCCCCCCC').bank, [])
})

test('every frame names a known phase and a pseudocode line with a Python mapping', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const seed of [2, 5, 11]) {
    const { start, end, bank } = makeCase(seed)
    const run = assertWorkspaceRun(algorithm, buildTrace({ start, end, bank }))
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `no python map for line ${frame.activeLine}`)
    // Snapshots are independent: the first frame never shows later visited genes.
    assert.deepEqual(run.frames[0].visited, [start])
  }
})

test('Python solution agrees with the oracle on the same random cases', () => {
  const cases = Array.from({ length: 60 }, (_, index) => makeCase(index + 1))
  const harness = `${python}
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([min_mutation(c['start'], c['end'], c['bank']) for c in cases]))`
  let output
  try {
    output = execFileSync('python3', ['-c', harness, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(output)
  cases.forEach((item, index) => assert.equal(answers[index], oracle(item.start, item.end, item.bank), `case ${index + 1}`))
})
