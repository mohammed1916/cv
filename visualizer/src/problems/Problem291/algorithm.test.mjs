import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every way to cut the text into exactly one non-empty piece per
// pattern letter, then accept when equal letters get equal pieces and different letters get
// different pieces (a pairwise check, with no search and no maps).
function oracle(pattern, text) {
  const k = pattern.length
  function cut(start, parts) {
    if (parts.length === k) {
      if (start !== text.length) return false
      for (let a = 0; a < k; a += 1) {
        for (let b = 0; b < k; b += 1) {
          if ((pattern[a] === pattern[b]) !== (parts[a] === parts[b])) return false
        }
      }
      return true
    }
    for (let end = start + 1; end <= text.length; end += 1) {
      if (cut(end, [...parts, text.slice(start, end)])) return true
    }
    return false
  }
  return k === 0 ? text.length === 0 : cut(0, [])
}

test('small patterns and texts agree with the composition oracle', () => {
  const patterns = ['a', 'ab', 'aa', 'aba', 'abb', 'abab', 'abca', 'aaaa']
  const texts = ['', 'x', 'xy', 'xx', 'xyx', 'xyxy', 'xxxx', 'xyzw', 'pineoak', 'oakoak', 'aaaaaa', 'abcdef']
  for (const pattern of patterns) {
    for (const text of texts) {
      if (text.length === 0) continue
      const run = buildTrace(parseInput(`${pattern} ${text}`))
      assert.equal(run.result, oracle(pattern, text), `pattern=${pattern} text=${text}`)
    }
  }
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('ab'), /space/)
  assert.throws(() => parseInput('AB xy'), /lowercase/)
  assert.throws(() => parseInput('ab xy 1'), /space/)
  assert.throws(() => parseInput(`${'a'.repeat(21)} xy`), /1 to 20/)
})

test('frames name known phases and existing pseudocode lines, and end with a done frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['abca pineoakmosspine', 'aaaa mossmossmossmoss', 'ab qq', 'aba xyz']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('abca pineoakmosspine')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [
    ['abca', 'pineoakmosspine'],
    ['aaaa', 'mossmossmossmoss'],
    ['ab', 'qq'],
    ['aba', 'xyz'],
    ['ab', 'xy'],
    ['abab', 'redblueredblue'],
    ['a', 'oak'],
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([word_pattern_match(p, s) for p, s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([pattern, text], index) => {
    assert.equal(results[index], oracle(pattern, text), `pattern=${pattern} text=${text}`)
  })
})
