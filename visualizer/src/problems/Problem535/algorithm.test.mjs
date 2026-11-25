import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a round trip must return the original URL, and equal URLs must share one code.
function oracle(urls) {
  const firstSeen = new Map()
  const codes = urls.map(url => {
    if (!firstSeen.has(url)) firstSeen.set(url, firstSeen.size)
    return String(firstSeen.get(url))
  })
  return { decoded: urls.slice(), codes }
}

const CASES = [
  ['https://example.org/field-notes/river-walk?season=autumn&day=12#map'],
  ['https://example.org/'],
  ['https://example.org/notes/quiet%20garden'],
  ['https://a.example/x', 'https://b.example/y', 'https://a.example/x'],
  ['https://same.example/p', 'https://same.example/p', 'https://same.example/p'],
  ['http://one.example', 'https://two.example/3', 'https://three.example/a/b/c', 'https://one.example'],
]

test('every case round-trips and repeated URLs reuse their code', () => {
  for (const urls of CASES) {
    const run = buildTrace(parseInput(urls.join('\n')))
    assert.deepEqual(run.result, oracle(urls).decoded, urls.join(' | '))
    const codesByUrl = new Map()
    run.frames.filter(frame => frame.phase === 'encoded').forEach(frame => {
      if (codesByUrl.has(frame.url)) assert.equal(codesByUrl.get(frame.url), frame.code)
      else codesByUrl.set(frame.url, frame.code)
    })
    assert.deepEqual([...codesByUrl.values()].length, new Set(urls).size)
    urls.forEach((url, index) => assert.equal(codesByUrl.get(url), oracle(urls).codes[index]))
  }
})

test('frames name known phases and existing pseudocode lines; the final frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const urls of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(urls.join('\n'))))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('the url maps in each frame are copies: an earlier frame never shows a later assignment', () => {
  const run = buildTrace(parseInput('https://a.example/1\nhttps://b.example/2'))
  assert.equal(run.frames[0].urlToCode.length, 0)
  assert.equal(run.frames.at(-1).urlToCode.length, 2)
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(['https://example.org/a']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects non-URLs, empty input and more than the visual limit', () => {
  assert.throws(() => parseInput(''), /at least one URL/)
  assert.throws(() => parseInput('ftp://example.org'), /http or https/)
  assert.throws(() => parseInput('https://has space.example'), /without spaces/)
  const nine = Array.from({ length: 9 }, (_, i) => `https://example.org/${i}`).join('\n')
  assert.throws(() => parseInput(nine), /visual limit/)
})

test('Python codec agrees with the oracle', () => {
  const script = `${python}
import json, sys
cases = json.loads(sys.argv[1])
out = []
for urls in cases:
    codec = Codec()
    out.append([codec.decode(codec.encode(u)) for u in urls])
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const answers = JSON.parse(out)
  CASES.forEach((urls, index) => assert.deepEqual(answers[index], oracle(urls).decoded, urls.join(' | ')))
})
