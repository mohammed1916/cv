import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build node objects from the level-order slots and collect the preorder values.
function oracle(root) {
  if (root.length === 0 || root[0] === null) return []
  const nodes = root.map(v => (v === null ? null : { v, l: null, r: null }))
  let slot = 1
  for (let i = 0; i < root.length; i++) {
    if (!nodes[i]) continue
    if (slot < root.length && nodes[slot]) nodes[i].l = nodes[slot]
    slot++
    if (slot < root.length && nodes[slot]) nodes[i].r = nodes[slot]
    slot++
  }
  const out = []
  const walk = node => { if (node) { out.push(node.v); walk(node.l); walk(node.r) } }
  walk(nodes[0])
  return out
}

function lcg(seed) {
  let state = seed
  return n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 8) % n }
}
function randomLevelOrder(rnd) {
  const length = 1 + rnd(20)
  return Array.from({ length }, (_, i) => (i > 0 && rnd(3) === 0 ? null : rnd(201) - 100))
}
// Only a valid level-order list has a root and no null-root case; the generator keeps slot 0 present.
const withRoot = values => (values[0] === null ? [values[0] ?? 0, ...values.slice(1)] : values)

test('the final right chain is the preorder of the original tree', () => {
  for (const root of [[], [0], [1, 2, 5, 3, 4, null, 6], [1, null, 2, 3], [1, 2, null, 3, null, 4], [1, 1, 1, 1, null, 1]]) {
    const run = buildTrace(parseInput(JSON.stringify(root)))
    assert.deepEqual(run.result, oracle(root), JSON.stringify(root))
  }
})

test('random trees match the independent preorder oracle and leave no left pointers', () => {
  const rnd = lcg(114)
  for (let trial = 0; trial < 200; trial++) {
    const root = withRoot(randomLevelOrder(rnd))
    const run = buildTrace(parseInput(JSON.stringify(root)))
    assert.deepEqual(run.result, oracle(root), JSON.stringify(root))
    const final = run.frames.at(-1)
    assert.ok(final.links.every(link => link.left === null))
  }
})

test('each frame is a complete snapshot: every node stays reachable and changes are one pointer at a time', () => {
  const run = buildTrace(parseInput('[1,2,5,3,4,null,6]'))
  const total = run.frames[0].values.filter(v => v !== null).length
  run.frames.forEach((frame, index) => {
    const seen = new Set()
    const pending = [0]
    while (pending.length) {
      const id = pending.pop()
      if (id === null || id === undefined || seen.has(id) || frame.values[id] === null) continue
      seen.add(id)
      pending.push(frame.links[id].left, frame.links[id].right)
    }
    assert.equal(seen.size, total, `frame ${index} loses nodes`)
    if (index > 0 && frame.changed) {
      const before = run.frames[index - 1].links
      let differences = 0
      frame.links.forEach((link, id) => { for (const side of ['left', 'right']) if (link[side] !== before[id][side]) differences++ })
      assert.ok(differences <= 1, `frame ${index} changed ${differences} pointers`)
    }
  })
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('frames obey the workspace contract', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[1]', '[1,2,5,3,4,null,6]']) assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
  for (const line of new Set(buildTrace(parseInput('[1,2,3]')).frames.map(f => f.activeLine))) {
    assert.ok(pythonLineMap[line], `missing map for line ${line}`)
  }
})

test('validation rejects malformed input with clear errors', () => {
  assert.throws(() => parseInput('nope'), /JSON|level-order/)
  assert.throws(() => parseInput('{"tree":[1]}'), /"root"/)
  assert.throws(() => parseInput('[null,1]'), /root slot cannot be null/)
  assert.throws(() => parseInput('[1.5]'), /integers from -100 to 100/)
  assert.throws(() => parseInput(JSON.stringify(Array(201).fill(1))), /at most 200/)
})

test('Python solution agrees with the oracle', () => {
  const rnd = lcg(5)
  const inputs = Array.from({ length: 40 }, () => withRoot(randomLevelOrder(rnd)))
  inputs.push([], [1], [1, 2, 5, 3, 4, null, 6])
  const script = `${python}\nimport json, sys\nprint(json.dumps([flatten_tree(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((root, i) => assert.deepEqual(results[i], oracle(root), JSON.stringify(root)))
})
