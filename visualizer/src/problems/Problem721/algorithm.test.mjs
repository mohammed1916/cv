import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: connected components of the graph whose nodes are emails and whose edges join emails
// that share an account. Each component is one person; its name comes from the accounts that list it.
function oracle(accounts) {
  const adjacency = new Map()
  const nameOf = new Map()
  for (const [name, ...emails] of accounts) {
    for (const email of emails) {
      if (!adjacency.has(email)) adjacency.set(email, new Set())
      if (!nameOf.has(email)) nameOf.set(email, new Set())
      nameOf.get(email).add(name)
      for (const other of emails) if (other !== email) adjacency.get(email).add(other)
    }
  }
  const seen = new Set()
  const groups = []
  for (const start of adjacency.keys()) {
    if (seen.has(start)) continue
    const component = []
    const queue = [start]
    seen.add(start)
    while (queue.length) {
      const node = queue.shift()
      component.push(node)
      for (const next of adjacency.get(node)) if (!seen.has(next)) { seen.add(next); queue.push(next) }
    }
    const names = new Set(component.flatMap(email => [...nameOf.get(email)]))
    assert.equal(names.size, 1, `one component should carry one name: ${[...names]}`)
    groups.push([[...names][0], ...component.sort()])
  }
  return groups.sort((a, b) => (a[1] < b[1] ? -1 : 1))
}

function normalise(result) {
  return result.map(group => [group[0], ...group.slice(1)]).sort((a, b) => (a[1] < b[1] ? -1 : 1))
}

// Deterministic generator: each person has a name and a disjoint pool of emails; accounts draw from that pool.
// Different people may share a name, which must not merge their groups.
function makeAccounts(seed) {
  let state = seed >>> 0
  const next = limit => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state % limit }
  const names = ['Lee', 'Mo', 'Ada', 'Lee']
  const people = 2 + next(3)
  const pools = Array.from({ length: people }, (_, p) => Array.from({ length: 2 + next(3) }, (__, k) => `p${p}_${k}@ex.io`))
  const accounts = []
  for (let p = 0; p < people; p++) {
    const count = 1 + next(3)
    for (let a = 0; a < count; a++) {
      const size = 1 + next(Math.min(3, pools[p].length))
      const chosen = [...new Set(Array.from({ length: size }, () => pools[p][next(pools[p].length)]))]
      accounts.push([names[p % names.length], ...chosen])
    }
  }
  return accounts
}

test('merged groups match the connected-components oracle on fixed and generated accounts', () => {
  const fixed = [
    [['John', 'j1@x.io'], ['John', 'j2@x.io', 'j1@x.io']],
    [['John', 'j1@x.io', 'j2@x.io'], ['John', 'j3@x.io'], ['Mary', 'm1@x.io']],
    [['Ann', 'a@x.io', 'b@x.io'], ['Ann', 'c@x.io', 'd@x.io'], ['Ann', 'b@x.io', 'c@x.io']],
    [['Same', 'a@x.io'], ['Same', 'b@x.io']],
  ]
  for (const accounts of fixed) {
    assert.deepEqual(normalise(buildTrace(parseInput(JSON.stringify(accounts))).result), oracle(accounts))
  }
  for (let seed = 1; seed <= 80; seed++) {
    const accounts = makeAccounts(seed)
    assert.deepEqual(normalise(buildTrace(parseInput(JSON.stringify(accounts))).result), oracle(accounts), `seed=${seed}`)
  }
})

test('rejects input outside the official shape and the labelled visual limit', () => {
  assert.throws(() => parseInput('[]'), /between 1 and 1000/)
  assert.throws(() => parseInput('[["John"]]'), /name and 1 to 9 emails/)
  assert.throws(() => parseInput('[["J0hn","a@x.io"]]'), /English letters/)
  assert.throws(() => parseInput('[["John","not-an-email"]]'), /simplified check/)
  const many = Array.from({ length: 61 }, (_, i) => ['N', `e${i}@x.io`])
  assert.throws(() => parseInput(JSON.stringify(many)), /visual limit/)
})

test('frames name known phases and pseudocode lines, and each frame keeps its own snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[["John","a@x.io","b@x.io"],["John","b@x.io","c@x.io"]]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.notStrictEqual(run.frames[0].parent, run.frames.at(-1).parent)
  assert.ok(run.frames[0].parent.every((p, i) => p === i), 'the first frame has every email as its own root')
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[["A","a@x.io","b@x.io"],["A","b@x.io","c@x.io"]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and generated accounts', () => {
  const cases = [
    [['John', 'j1@x.io'], ['John', 'j2@x.io', 'j1@x.io']],
    [['Ann', 'a@x.io', 'b@x.io'], ['Ann', 'c@x.io', 'd@x.io'], ['Ann', 'b@x.io', 'c@x.io']],
    ...Array.from({ length: 30 }, (_, k) => makeAccounts(400 + k)),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([accounts_merge(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((accounts, index) => assert.deepEqual(normalise(results[index]), oracle(accounts), `case ${index}`))
})

test('every authored preset parses, builds, and matches the oracle', async () => {
  const { default: presets } = await import('../../config/examples/local--721.js')
  for (const preset of presets) {
    assert.deepEqual(normalise(buildTrace(parseInput(JSON.stringify(preset.accounts))).result), oracle(preset.accounts), preset.label)
  }
})
