import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: whole-string regular expressions for the two address families, written
// as one pattern each instead of the solver's group-by-group loop.
const IPV4 = /^(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}$/
const IPV6 = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/

function oracle(ip) {
  if (IPV4.test(ip)) return 'IPv4'
  if (IPV6.test(ip)) return 'IPv6'
  return 'Neither'
}

// Candidate strings built from separators, digits and hex fragments, to hit every branch.
function candidates() {
  const pieces = ['0', '1', '9', '00', '01', '255', '256', '999', '12', 'a', 'F', 'g', '7abc', '20af', '', '.', ':']
  const out = new Set()
  for (const a of pieces) for (const b of pieces) for (const c of ['.', ':']) {
    out.add(`${a}${c}${b}`)
    out.add(`${a}.${b}.1.1`)
    out.add(`1.${a}.${b}.4`)
    out.add(`${a}:${b}:1:2:3:4:5:6`)
    out.add(`2001:0db8:${a}:${b}:0:0:0:1`)
  }
  out.add('172.19.204.8')
  out.add('172.019.204.8')
  out.add('172.19.256.8')
  out.add('2a01:0db8:0000:0042:0000:8a2e:0370:7abc')
  out.add('2a01:db8:0:42:0:7abc')
  out.add('2a01:db8:0:42:0:8a2e:370:7abg')
  out.add('')
  return [...out]
}

test('every generated candidate matches the whole-string regex oracle', () => {
  for (const ip of candidates()) {
    assert.equal(buildTrace(parseInput(ip)).result, oracle(ip), `ip=${ip}`)
  }
})

test('the presets resolve to the expected family', () => {
  assert.equal(buildTrace(parseInput('172.19.204.8')).result, 'IPv4')
  assert.equal(buildTrace(parseInput('172.019.204.8')).result, 'Neither')
  assert.equal(buildTrace(parseInput('172.19.256.8')).result, 'Neither')
  assert.equal(buildTrace(parseInput('2a01:0db8:0000:0042:0000:8a2e:0370:7abc')).result, 'IPv6')
  assert.equal(buildTrace(parseInput('2a01:db8:0:42:0:7abc')).result, 'Neither')
  assert.equal(buildTrace(parseInput('2a01:db8:0:42:0:8a2e:370:7abg')).result, 'Neither')
})

test('rejects characters outside the official alphabet', () => {
  assert.throws(() => parseInput('1.2.3.4!'), /only English letters/)
  assert.throws(() => parseInput('1 2 3 4'), /only English letters/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const ip of ['172.19.204.8', '2a01:db8:0:42:0:8a2e:370:7abg', 'nothing']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(ip)))
    assert.equal(run.frames.at(-1).phase, 'verdict')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(candidates().flatMap(ip => buildTrace(parseInput(ip)).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on candidates', () => {
  const inputs = candidates()
  const script = `${python}\nimport json,sys\nprint(json.dumps([validate_ip(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((ip, index) => assert.equal(results[index], oracle(ip), `ip=${ip}`))
})
