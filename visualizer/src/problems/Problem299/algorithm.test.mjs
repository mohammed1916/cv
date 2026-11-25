import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: bulls are exact matches; total matches are the sum over digits of
// min(count in secret, count in guess). Cows are the total minus the bulls.
function oracle(secret, guess) {
  let bulls = 0
  const secretCounts = Array(10).fill(0)
  const guessCounts = Array(10).fill(0)
  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) bulls += 1
    secretCounts[Number(secret[i])] += 1
    guessCounts[Number(guess[i])] += 1
  }
  let total = 0
  for (let digit = 0; digit < 10; digit++) total += Math.min(secretCounts[digit], guessCounts[digit])
  return `${bulls}A${total - bulls}B`
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomDigits(random, length, alphabet) {
  return Array.from({ length }, () => String(alphabet[Math.floor(random() * alphabet.length)])).join('')
}

const PRESETS = [
  ['50775026', '75020576'],
  ['448822', '448822'],
  ['123456', '654321'],
  ['112233', '778899'],
  ['1112', '1222'],
  ['1807', '7810'],
]

test('random digit pairs match the total-minus-bulls oracle', () => {
  const random = seeded(299)
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + Math.floor(random() * 12)
    const alphabet = trial % 2 === 0 ? '0123456789' : '0125'
    const secret = randomDigits(random, length, alphabet)
    const guess = randomDigits(random, length, alphabet)
    const run = buildTrace(parseInput(`${secret},${guess}`))
    assert.equal(run.result, oracle(secret, guess), `secret=${secret} guess=${guess}`)
  }
})

test('authored presets match the oracle and pass workspace validation', () => {
  for (const [secret, guess] of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${secret},${guess}`)))
    assert.equal(run.result, oracle(secret, guess))
  }
})

test('repeated digits are counted once per matching occurrence', () => {
  assert.equal(buildTrace(parseInput('1122,2211')).result, '0A4B')
  assert.equal(buildTrace(parseInput('1123,0111')).result, '1A1B')
})

test('every highlighted pseudocode line has a Python mapping', () => {
  const used = new Set(buildTrace(parseInput('1807,7810')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects invalid input', () => {
  assert.throws(() => parseInput('1807'), /separated by a comma/)
  assert.throws(() => parseInput('18a7,7810'), /digits only/)
  assert.throws(() => parseInput('180,7810'), /same length/)
  assert.throws(() => parseInput(',1'), /digits only/)
})

test('Python solution agrees with the oracle on presets and random pairs', () => {
  const random = seeded(17)
  const pairs = [...PRESETS]
  for (let trial = 0; trial < 60; trial++) {
    const length = 1 + Math.floor(random() * 12)
    pairs.push([randomDigits(random, length, '0123456789'), randomDigits(random, length, '0123456789')])
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([get_hint(s, g) for s, g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([secret, guess], index) => assert.equal(results[index], oracle(secret, guess), `secret=${secret} guess=${guess}`))
})
