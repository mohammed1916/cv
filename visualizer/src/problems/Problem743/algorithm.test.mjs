import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--743.js'

// Independent oracle: Floyd-Warshall all-pairs shortest paths, then the largest distance from k.
function oracle({ n, k, times }) {
  const INF = Infinity
  const d = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === j ? 0 : INF)))
  for (const [u, v, w] of times) d[u][v] = Math.min(d[u][v], w)
  for (let m = 1; m <= n; m++) {
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        if (d[i][m] + d[m][j] < d[i][j]) d[i][j] = d[i][m] + d[m][j]
      }
    }
  }
  let worst = 0
  for (let j = 1; j <= n; j++) worst = Math.max(worst, d[k][j])
  return worst === INF ? -1 : worst
}

function lcg(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

function randomInput(seed) {
  const rand = lcg(seed)
  const n = 1 + Math.floor(rand() * 6)
  const k = 1 + Math.floor(rand() * n)
  const target = Math.floor(rand() * n * 2)
  const pairs = new Set()
  const times = []
  for (let attempt = 0; attempt < 60 && times.length < target; attempt++) {
    const u = 1 + Math.floor(rand() * n)
    const v = 1 + Math.floor(rand() * n)
    if (u === v || pairs.has(`${u},${v}`)) continue
    pairs.add(`${u},${v}`)
    times.push([u, v, Math.floor(rand() * 101)])
  }
  return { n, k, times }
}

test('random graphs and the authored presets match the Floyd-Warshall oracle', () => {
  for (let seed = 1; seed <= 80; seed++) {
    const text = JSON.stringify(randomInput(seed))
    const parsed = parseInput(text)
    assert.equal(buildTrace(parsed).result, oracle(parsed), `seed=${seed}`)
  }
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify({ n: preset.n, k: preset.k, times: preset.times }))
    assert.equal(buildTrace(parsed).result, oracle(parsed), preset.label)
  }
})

test('boundary case: a single node is at distance zero from itself', () => {
  assert.equal(buildTrace(parseInput('{"n":1,"k":1,"times":[]}')).result, 0)
})

test('rejects inputs outside the official constraints and the visual limit', () => {
  assert.throws(() => parseInput('{"n":3,"k":4,"times":[]}'), /k must/)
  assert.throws(() => parseInput('{"n":3,"k":1,"times":[[1,1,2]]}'), /different nodes/)
  assert.throws(() => parseInput('{"n":3,"k":1,"times":[[1,2,2],[1,2,5]]}'), /more than once/)
  assert.throws(() => parseInput('{"n":3,"k":1,"times":[[1,2,101]]}'), /weight/)
  assert.throws(() => parseInput('{"n":3,"k":1,"times":[[1,4,1]]}'), /endpoints/)
  assert.throws(() => parseInput('{"n":3,"k":1,"times":[]'), /JSON object/)
})

test('frames use known phases and pseudocode lines, and settled nodes only grow', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ n: preset.n, k: preset.k, times: preset.times }))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result ?? run.result, run.result)
    run.frames.forEach((frame, index) => {
      if (index === 0) return
      const before = run.frames[index - 1]
      assert.ok(frame.settled.length >= before.settled.length, `settled shrank at frame ${index}`)
      assert.notEqual(frame.dist, before.dist, `dist array shared at frame ${index}`)
    })
  }
})

test('every pseudocode line highlighted by a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random graphs', () => {
  const cases = [...presets.map(p => ({ n: p.n, k: p.k, times: p.times })), ...Array.from({ length: 40 }, (_, i) => randomInput(i + 1))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([network_delay_time(c['times'], c['n'], c['k']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c), `case ${index}`))
})
