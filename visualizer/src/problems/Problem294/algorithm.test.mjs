import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: plain minimax over the whole game tree with no memo. A player to move
// wins when some legal flip leaves the opponent with no winning reply.
function oracle(state) {
  const moves = []
  for (let i = 0; i < state.length - 1; i += 1) {
    if (state.slice(i, i + 2) === '++') moves.push(state.slice(0, i) + '--' + state.slice(i + 2))
  }
  return moves.some(next => !oracle(next))
}

test('every state of length up to 10 matches the memo-free minimax oracle', () => {
  const states = ['']
  for (let length = 1; length <= 10; length += 1) {
    for (const prefix of states.filter(s => s.length === length - 1)) states.push(prefix + '+', prefix + '-')
  }
  for (const state of states.filter(s => s.length > 0)) {
    assert.equal(buildTrace(parseInput(state)).result, oracle(state), `state=${state}`)
  }
})

test('a move is winning only if the resulting state is losing for the opponent', () => {
  // "++++" has three flips; flipping the middle pair leaves "+--+", which has no move, so it wins.
  assert.equal(buildTrace(parseInput('++++')).result, true)
  // "+++" flips leave "--+" and "+--", both without a second pair, so the first player wins.
  assert.equal(buildTrace(parseInput('+++')).result, true)
  // "++++++" splits into pairs whose flips always leave a winning reply; the oracle decides it.
  assert.equal(buildTrace(parseInput('++++++')).result, oracle('++++++'))
})

test('rejects characters other than plus and minus, and lengths outside 1 to 20', () => {
  assert.throws(() => parseInput('+x'), /Use only/)
  assert.throws(() => parseInput(''), /Use only/)
  assert.throws(() => parseInput('+'.repeat(21)), /Use only/)
})

test('frames name known phases and existing pseudocode lines, and end with a done frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['++++-++-+++', '+-+-+-', '++', '------', '++++++']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('Python solution agrees with the minimax oracle on representative inputs', () => {
  const inputs = ['++++-++-+++', '+-+-+-', '++', '------', '+++', '++++', '++++++', '+']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: can_first_player_win(s) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const state of inputs) assert.equal(results[state], oracle(state), `state=${state}`)
})
