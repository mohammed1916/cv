import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/construct-binary-tree-from-string.js'

// Independent oracle 1: recursive-descent parser over the same grammar (no stack, no pending flag).
function oracle(s) {
  if (s === '') return null
  let i = 0
  function node() {
    const match = /^-?\d+/.exec(s.slice(i))
    i += match[0].length
    const kids = []
    while (kids.length < 2 && s[i] === '(') {
      i += 1
      kids.push(s[i] === ')' ? null : node())
      i += 1
    }
    return { val: Number(match[0]) || 0, left: kids[0] ?? null, right: kids[1] ?? null }
  }
  return node()
}

// Independent oracle 2: deterministic random trees, serialised by the generator, so the answer is known.
function makeRng(seed) {
  let x = seed
  return () => {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    return x / 0x7fffffff
  }
}

function randomTree(rng, depth) {
  if (depth === 0 || rng() < 0.35) return null
  const val = Math.floor(rng() * 19) - 9
  return { val: val || 0, left: randomTree(rng, depth - 1), right: randomTree(rng, depth - 1) }
}

function serialise(node) {
  if (node === null) return ''
  let text = String(node.val)
  if (node.left || node.right) text += `(${serialise(node.left)})`
  if (node.right) text += `(${serialise(node.right)})`
  return text
}

function countNumbers(s) {
  return (s.match(/-?\d+/g) || []).length
}

test('stack parser matches the recursive-descent oracle on the presets and random trees', () => {
  const rng = makeRng(536)
  const cases = []
  for (const preset of presets) cases.push({ s: preset.s, expected: oracle(preset.s) })
  for (let k = 0; k < 300; k++) {
    const tree = randomTree(rng, 4)
    if (tree === null) continue
    const s = serialise(tree)
    cases.push({ s, expected: tree })
  }
  for (const { s, expected } of cases) {
    const run = buildTrace(parseInput(s))
    assert.deepEqual(run.result, expected, `s=${s}`)
    assert.deepEqual(oracle(s), expected, `oracle s=${s}`)
  }
})

test('empty string gives the empty tree, and the presets parse as walkthroughs', () => {
  assert.equal(buildTrace(parseInput('')).result, null)
  for (const preset of presets) assert.ok(buildTrace(parseInput(preset.s)).result !== undefined)
})

test('empty child groups are accepted and keep the other side in place', () => {
  const run = buildTrace(parseInput('1()(3)'))
  assert.deepEqual(run.result, { val: 1, left: null, right: { val: 3, left: null, right: null } })
})

test('rejects characters, malformed groups, extra groups and inputs past the visual limit', () => {
  assert.throws(() => parseInput('1x'), /Use only digits/)
  assert.throws(() => parseInput('(1)'), /Expected a signed integer/)
  assert.throws(() => parseInput('1(2)(3)(4)'), /Unexpected character/)
  assert.throws(() => parseInput('1(2'), /Expected "\)"/)
  assert.throws(() => parseInput('1(2))'), /Unexpected character/)
  assert.throws(() => parseInput('1'.repeat(VISUAL_LIMIT + 1)), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and never reference later nodes', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(preset.s)))
    const total = countNumbers(preset.s)
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).nodes.length, total)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.nodes.length <= total, `frame ${index} has more nodes than the final tree`)
      assert.ok(frame.stack.every(id => id < frame.nodes.length), `frame ${index} stack names a missing node`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('4(2(3)(1))(6(5))')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets, random trees and boundary strings', () => {
  const rng = makeRng(7)
  const inputs = ['', '27', '-8(4)(-3(2))']
  for (const preset of presets) inputs.push(preset.s)
  for (let k = 0; k < 60; k++) {
    const tree = randomTree(rng, 4)
    if (tree !== null) inputs.push(serialise(tree))
  }
  const script = `${python}
import json, sys
def to_obj(n):
    return None if n is None else {'val': n.val, 'left': to_obj(n.left), 'right': to_obj(n.right)}
print(json.dumps({s: to_obj(str2tree(s)) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of inputs) assert.deepEqual(results[s], oracle(s), `s=${s}`)
})
