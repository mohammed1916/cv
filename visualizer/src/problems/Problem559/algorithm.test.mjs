import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a tree given as "children lists" with parent index < child index.
// Depth is computed by processing nodes from the last to the first, with no parsing involved.
function oracleDepth(children) {
  const depth = new Array(children.length).fill(0)
  for (let id = children.length - 1; id >= 0; id--) {
    depth[id] = 1 + Math.max(0, ...children[id].map(child => depth[child]))
  }
  return depth[0]
}

// Serialize the test's own tree in level order: the root, then a null before each node's child group.
function serialize(children, values, dropTrailingNulls) {
  const tokens = [values[0]]
  const queue = [0]
  for (let q = 0; q < queue.length; q++) {
    const id = queue[q]
    tokens.push(null)
    for (const child of children[id]) {
      tokens.push(values[child])
      queue.push(child)
    }
  }
  if (dropTrailingNulls) while (tokens.at(-1) === null) tokens.pop()
  return tokens
}

// Deterministic pseudo-random generator so the test set is stable across runs.
function makeRandom(seed) {
  let state = seed
  return n => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % n
  }
}

function randomTree(rand, size) {
  const children = Array.from({ length: size }, () => [])
  for (let id = 1; id < size; id++) children[rand(id)].push(id)
  const values = Array.from({ length: size }, (_, id) => id * 7 - 20)
  return { children, values }
}

test('authored walkthrough presets have the expected depths', () => {
  assert.equal(buildTrace(parseInput('[10,null,20,30,40,null,50,60,null,70,null,80,90,null,100]')).result, 4)
  assert.equal(buildTrace(parseInput('[17]')).result, 1)
  assert.equal(buildTrace(parseInput('[3,null,5,7,9,11,13]')).result, 2)
  assert.equal(buildTrace(parseInput('[]')).result, 0)
})

test('random level-order trees match the independent oracle, with and without trailing nulls', () => {
  const rand = makeRandom(559)
  for (let trial = 0; trial < 300; trial++) {
    const size = 1 + rand(40)
    const { children, values } = randomTree(rand, size)
    const expected = oracleDepth(children)
    for (const drop of [false, true]) {
      const text = JSON.stringify(serialize(children, values, drop))
      assert.equal(buildTrace(parseInput(text)).result, expected, `trial=${trial} text=${text}`)
    }
  }
})

test('rejects malformed or out-of-scope inputs with a clear message', () => {
  assert.throws(() => parseInput('[null,1]'), /root value cannot be null/)
  assert.throws(() => parseInput('[1,2.5]'), /integers/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('not json'), /JSON array/)
  const chain = [1]
  for (let value = 2; value <= 61; value++) chain.push(null, value)
  assert.throws(() => parseInput(JSON.stringify(chain)), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the depth', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[17]', '[3,null,5,7,9,11,13]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.depth, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,null,2,3,null,4]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random trees', () => {
  const rand = makeRandom(9)
  const cases = [
    { tokens: [10, null, 20, 30, 40, null, 50, 60, null, 70, null, 80, 90, null, 100], depth: 4 },
    { tokens: [17], depth: 1 },
    { tokens: [3, null, 5, 7, 9, 11, 13], depth: 2 },
    { tokens: [], depth: 0 },
  ]
  for (let trial = 0; trial < 60; trial++) {
    const { children, values } = randomTree(rand, 1 + rand(30))
    cases.push({ tokens: serialize(children, values, true), depth: oracleDepth(children) })
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([solve(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases.map(c => c.tokens))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], c.depth, `tokens=${JSON.stringify(c.tokens)}`))
})
