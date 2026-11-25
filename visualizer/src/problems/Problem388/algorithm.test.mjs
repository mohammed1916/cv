import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build every full path as a joined string, then measure file paths directly.
function oracle(text) {
  const components = []
  let best = 0
  for (const line of text.split('\n')) {
    const depth = line.length - line.replace(/^\t+/, '').length
    const name = line.slice(depth)
    const ancestors = components.slice(0, depth)
    if (name.includes('.')) {
      best = Math.max(best, [...ancestors, name].join('/').length)
    } else {
      components.length = 0
      components.push(...ancestors, name)
    }
  }
  return best
}

// Seeded generator of valid trees: each line is at most one level deeper than the previous line.
function randomTree(seed, lines) {
  let state = seed
  const next = max => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % max }
  const out = []
  let depth = 0
  let lastFile = false
  for (let i = 0; i < lines; i++) {
    const isFile = next(2) === 0
    // A file cannot hold entries, so the line after a file may not go deeper.
    if (i > 0) depth = Math.min(depth + (lastFile ? 0 : 1), next(depth + 2))
    lastFile = isFile
    const base = ['a', 'bb', 'c.d', 'top', 'x1.md', 'lo', 'z.txt'][next(7)]
    out.push('\t'.repeat(depth) + (isFile ? base.replace(/\.?$/, '.ext') : base.replace('.', '')))
  }
  return out.join('\n')
}

test('official-style examples match the independent path-join oracle', () => {
  const examples = [
    'archive\n\tphotos\n\t\tautumn.png\n\tnotes\n\t\tfield\n\t\t\triver.txt\nreadme.md',
    'forest\n\tpine\n\t\tcedar',
    'lantern.txt',
    'notes\n\ta.md\n\tlong-report.txt',
  ]
  const expected = [29, 0, 11, 21]
  examples.forEach((text, index) => {
    const run = buildTrace(parseInput(text))
    assert.equal(run.result, expected[index], text)
    assert.equal(run.result, oracle(text), text)
  })
})

test('seeded random valid trees agree with the oracle', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const text = randomTree(seed, 1 + (seed % 12))
    assert.equal(buildTrace(parseInput(text)).result, oracle(text), `seed=${seed}`)
  }
})

test('rejects empty text, characters outside the alphabet, and skipped depths', () => {
  assert.throws(() => parseInput(''), /at least one character/)
  assert.throws(() => parseInput('a\u0001b.txt'), /printable characters/)
  assert.throws(() => parseInput('dir\n\t\tfile.txt'), /more than one tab deeper/)
  assert.throws(() => parseInput('dir\n'), /no file or directory name/)
  assert.throws(() => parseInput('a.txt\n\tb'), /inside a file/)
  assert.throws(() => parseInput('x'.repeat(10001)), /at most 10000/)
})

test('escaped newlines and tabs typed into the box are accepted', () => {
  assert.equal(parseInput('dir\\n\\tfile.txt'), 'dir\n\tfile.txt')
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['lantern.txt', 'forest\n\tpine\n\t\tcedar', 'archive\n\tphotos\n\t\tautumn.png\n\tnotes\n\t\tfield\n\t\t\triver.txt\nreadme.md']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'complete')
    assert.equal(last.best, run.result)
    // Snapshots are independent: no earlier frame shows a best value above the final one.
    for (const frame of run.frames) assert.ok(frame.best <= run.result)
  }
})

test('every pseudocode line a frame highlights has a Python line', () => {
  const used = new Set(buildTrace(parseInput('archive\n\tphotos\n\t\tautumn.png')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle (skipped when python3 is absent)', () => {
  const inputs = [
    'lantern.txt',
    'forest\n\tpine\n\t\tcedar',
    'notes\n\ta.md\n\tlong-report.txt',
    'archive\n\tphotos\n\t\tautumn.png\n\tnotes\n\t\tfield\n\t\t\triver.txt\nreadme.md',
    randomTree(7, 9),
    randomTree(99, 12),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([length_longest_path(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((text, index) => assert.equal(results[index], oracle(text), `input ${index}`))
})
