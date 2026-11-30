import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every substring and keep the longest one with all characters distinct.
function oracle(s) {
  let best = 0
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const piece = s.slice(i, j + 1)
      if (new Set(piece).size === piece.length) best = Math.max(best, piece.length)
    }
  }
  return best
}

const solve = s => buildTrace(parseInput(s)).result

test('known small strings give the expected lengths', () => {
  assert.equal(solve('pqrsptuvqwxypz'), 10)
  assert.equal(solve('hijklmno'), 8)
  assert.equal(solve('zzzzzzz'), 1)
  assert.equal(solve(''), 0)
  assert.equal(solve('a b c a d'), 3)
})

test('random strings over a small alphabet match the substring oracle', () => {
  let state = 5
  const rand = m => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % m }
  const alphabet = 'abcd e'
  for (let t = 0; t < 400; t++) {
    const s = Array.from({ length: rand(16) }, () => alphabet[rand(alphabet.length)]).join('')
    assert.equal(solve(s), oracle(s), JSON.stringify(s))
  }
})

test('frames pass the shared workspace checks and the window never shows a repeat inside it', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const s = 'pqrsptuvqwxypz'
  const run = assertWorkspaceRun(algorithm, buildTrace(s))
  assert.equal(run.frames.at(-1).phase, 'done')
  for (const frame of run.frames) {
    assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
    if (frame.snapshot.right !== null && frame.snapshot.phase !== 'move_left') {
      const window = s.slice(frame.snapshot.left, frame.snapshot.right + 1)
      if (frame.phase === 'update_map') assert.equal(new Set(window).size, window.length, window)
    }
  }
})

test('overlong input is rejected with a visual-limit message', () => {
  assert.throws(() => parseInput('x'.repeat(41)), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const inputs = ['', 'a', 'abcabcbb', 'bbbbb', 'pwwkew', 'a b c a d']
  const script = `${python}\nimport json,sys\nprint(json.dumps(length_of_longest_substring(json.loads(sys.argv[1]))))`
  for (const s of inputs) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify(s)], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') return // python3 is unavailable on this machine
      throw error
    }
    assert.equal(JSON.parse(out), oracle(s), JSON.stringify(s))
  }
})

test('each step explains itself with its own values, not a repeated phase sentence', () => {
  const run = buildTrace('pqrsptuvqwxypz')
  const reads = run.frames.filter(frame => frame.phase === 'check_right').map(frame => frame.why)
  assert.equal(new Set(reads).size, reads.length)
  const bests = run.frames.filter(frame => frame.phase === 'update_max' || frame.phase === 'skip_max').map(frame => frame.why)
  assert.equal(new Set(bests).size, bests.length)
})
