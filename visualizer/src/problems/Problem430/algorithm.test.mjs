import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the flattened order is a depth-first walk in which each
// node is followed by its whole child list before the rest of its own line.
function oracle(chain) {
  const out = []
  for (const value of chain.values) {
    out.push(value)
    const clause = chain.clauses.find(item => item.at === value)
    if (clause) out.push(...oracle(clause.child))
  }
  return out
}

// Writes the same structure as a string in the parser's format.
function render(chain) {
  const base = `${chain.values.join('->')}->null`
  const clauses = chain.clauses.map(clause => ` with child [${render(clause.child)}] at ${clause.at}`).join('')
  return base + clauses
}

// Deterministic structure generator so failures reproduce.
function generate(seed) {
  let state = seed
  const random = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
  let next = 1
  const chain = depth => {
    const length = 1 + Math.floor(random() * 3)
    const values = []
    for (let i = 0; i < length; i++) values.push(next++)
    const clauses = []
    if (depth < 2) {
      for (const value of values) {
        if (random() < 0.35) clauses.push({ at: value, child: chain(depth + 1) })
      }
    }
    return { values, clauses }
  }
  const structure = chain(0)
  // Keep the visual limit: regenerate smaller inputs by trimming when too large.
  return structure
}

const fixed = [
  '4->8->12->16->20->null with child [24->28->32->null] at 12',
  '3->7->11->15->null',
  '9->13->null with child [17->21->null] at 9',
  '1->2->null with child [3->null with child [4->null] at 3] at 2',
  '5->null',
]

test('flattened order matches the depth-first oracle on fixed and generated structures', () => {
  for (const text of fixed) {
    const chain = parseInput(text)
    assert.deepEqual(buildTrace(chain).result, oracle(chain), text)
  }
  let checked = 0
  for (let seed = 1; seed < 400 && checked < 120; seed++) {
    const structure = generate(seed)
    const text = render(structure)
    if (text.length === 0) continue
    let chain
    try {
      chain = parseInput(text)
    } catch (error) {
      if (/at most 15/.test(error.message)) continue // skip structures over the visual limit
      throw error
    }
    assert.deepEqual(buildTrace(chain).result, oracle(chain), text)
    checked++
  }
  assert.ok(checked >= 40, `only ${checked} generated structures were in range`)
})

test('parser rejects malformed input', () => {
  assert.throws(() => parseInput(''), /Describe the list/)
  assert.throws(() => parseInput('1->2'), /Expected "->"/)
  assert.throws(() => parseInput('1->2->null with child [3->null] at 9'), /No node 9/)
  assert.throws(() => parseInput('1->1->null'), /distinct/)
  assert.throws(() => parseInput('0->null'), /between 1 and 100000/)
})

test('frames use known phases and existing lines; the last frame is the flat list', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of fixed) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.ok(last.nodes.every(node => node.child === null), 'no child pointers remain')
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(fixed[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python flatten agrees with the oracle', () => {
  const script = `${python}
import json, sys
def build(spec):
    nodes = {}
    def make(chain):
        ids = []
        for v in chain['values']:
            n = Node(v)
            nodes[v] = n
            ids.append(n)
        for a, b in zip(ids, ids[1:]):
            a.next = b
            b.prev = a
        for clause in chain['clauses']:
            nodes[clause['at']].child = make(clause['child'])
        return ids[0]
    return make(spec)
def walk(head):
    out = []
    cur = head
    while cur:
        out.append(cur.val)
        cur = cur.next
    return out
cases = json.loads(sys.argv[1])
print(json.dumps([walk(flatten(build(c))) for c in cases]))`
  const cases = fixed.map(text => parseInput(text))
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((chain, i) => assert.deepEqual(results[i], oracle(chain), fixed[i]))
})
