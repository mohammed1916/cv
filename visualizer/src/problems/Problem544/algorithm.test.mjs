import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: parse the bracket string back into a tree and check its structure.
// A correct bracket for n = 2^k teams is a perfect binary tree of depth k whose leaves are 1..n
// once each, and whose bottom matches pair seeds that sum to n + 1.
function parseBracket(text) {
  let pos = 0
  function node() {
    if (text[pos] === '(') {
      pos++
      const left = node()
      if (text[pos] !== ',') throw new Error(`expected comma at ${pos} in ${text}`)
      pos++
      const right = node()
      if (text[pos] !== ')') throw new Error(`expected close at ${pos} in ${text}`)
      pos++
      return { left, right }
    }
    const start = pos
    while (pos < text.length && /\d/.test(text[pos])) pos++
    if (start === pos) throw new Error(`expected a team at ${pos} in ${text}`)
    return { leaf: Number(text.slice(start, pos)) }
  }
  const root = node()
  if (pos !== text.length) throw new Error(`trailing text in ${text}`)
  return root
}

function checkBracket(n, text) {
  const tree = parseBracket(text)
  const leaves = []
  let internal = 0
  let depth = 0
  function walk(t, level) {
    if (t.leaf !== undefined) {
      leaves.push(t.leaf)
      depth = Math.max(depth, level)
      return 1
    }
    internal++
    const a = walk(t.left, level + 1)
    const b = walk(t.right, level + 1)
    assert.equal(a, b, `perfect bracket in ${text}`)
    if (t.left.leaf !== undefined && t.right.leaf !== undefined) {
      assert.equal(t.left.leaf + t.right.leaf, n + 1, `first-round pair in ${text}`)
    }
    return a + b
  }
  walk(tree, 0)
  assert.deepEqual([...leaves].sort((x, y) => x - y), Array.from({ length: n }, (_, i) => i + 1), `leaves in ${text}`)
  assert.equal(internal, n - 1, `match count in ${text}`)
  assert.equal(depth, Math.log2(n), `depth in ${text}`)
}

test('hand-derived brackets for 2, 4 and 8 teams', () => {
  assert.equal(buildTrace(2).result, '(1,2)')
  assert.equal(buildTrace(4).result, '((1,4),(2,3))')
  assert.equal(buildTrace(8).result, '(((1,8),(4,5)),((2,7),(3,6)))')
})

test('every power of two up to 16 teams passes the bracket structure oracle', () => {
  for (const n of [2, 4, 8, 16]) {
    const run = buildTrace(parseInput(String(n)))
    checkBracket(n, run.result)
  }
})

test('rejects non-powers of two, out-of-range and visual-limit inputs', () => {
  assert.throws(() => parseInput('6'), /power of two/)
  assert.throws(() => parseInput('1'), /power of two/)
  assert.throws(() => parseInput('0'), /power of two/)
  assert.throws(() => parseInput('x'), /whole number/)
  assert.throws(() => parseInput('32'), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the bracket', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [2, 4, 8, 16]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.teams[0], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(8).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the trace and the structure oracle for every power of two', () => {
  const sizes = [2, 4, 8, 16]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): Solution().findMatches(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sizes)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of sizes) {
    assert.equal(results[String(n)], buildTrace(n).result, `n=${n}`)
    checkBracket(n, results[String(n)])
  }
})
