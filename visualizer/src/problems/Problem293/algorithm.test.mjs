import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the regex lookahead finds every overlapping "++" start position directly,
// without the index loop used by the solver.
function oracle(state) {
  return [...state.matchAll(/(?=\+\+)/g)].map(match => match.index)
    .map(index => state.slice(0, index) + '--' + state.slice(index + 2))
}

test('every state of length up to 8 matches the lookahead oracle, in left-to-right order', () => {
  const states = ['']
  for (let length = 1; length <= 8; length += 1) {
    for (const prefix of states.filter(s => s.length === length - 1)) {
      states.push(prefix + '+', prefix + '-')
    }
  }
  for (const state of states.filter(s => s.length > 0)) {
    assert.deepEqual(buildTrace(parseInput(state)).result, oracle(state), `state=${state}`)
  }
})

test('overlapping runs produce one state per starting pair', () => {
  assert.deepEqual(buildTrace(parseInput('+++')).result, ['--+', '+--'])
  assert.deepEqual(buildTrace(parseInput('++++')).result, ['--++', '+--+', '++--'])
})

test('rejects characters other than plus and minus, and empty input', () => {
  assert.throws(() => parseInput('+x+'), /Use only/)
  assert.throws(() => parseInput(''), /Use only/)
  assert.throws(() => parseInput('+'.repeat(501)), /Use only/)
})

test('frames name known phases and existing pseudocode lines, and end with a done frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['++++-++-+++', '+-+-+-', '++', '------']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = ['++++-++-+++', '+-+-+-', '++', '------', '+++', '+']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: generate_possible_next_moves(s) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const state of inputs) assert.deepEqual(results[state], oracle(state), `state=${state}`)
})
