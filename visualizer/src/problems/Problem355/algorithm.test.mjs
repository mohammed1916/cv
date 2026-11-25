import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep one global log of every tweet in posting order and answer each feed by
// filtering that log to the user and their followees, then taking the ten newest.
function oracle(ops) {
  const log = []
  const follows = new Map()
  const feeds = []
  for (const { name, args } of ops) {
    const [a, b] = args
    if (name === 'postTweet') log.push({ author: a, id: b })
    else if (name === 'follow') { if (a !== b) { if (!follows.has(a)) follows.set(a, new Set()); follows.get(a).add(b) } }
    else if (name === 'unfollow') follows.get(a)?.delete(b)
    else {
      const visible = new Set([a, ...(follows.get(a) ?? [])])
      const mine = log.map((entry, order) => ({ ...entry, order })).filter(entry => visible.has(entry.author))
      feeds.push(mine.reverse().slice(0, 10).map(entry => entry.id))
    }
  }
  return feeds
}

const toText = ops => ops.map(({ name, args }) => [name, ...args].join(' ')).join('; ')

const PRESETS = [
  [{ name: 'postTweet', args: [11, 101] }, { name: 'postTweet', args: [12, 202] }, { name: 'postTweet', args: [12, 203] },
    { name: 'follow', args: [11, 12] }, { name: 'postTweet', args: [11, 102] }, { name: 'getNewsFeed', args: [11] },
    { name: 'unfollow', args: [11, 12] }, { name: 'getNewsFeed', args: [11] }],
  [{ name: 'postTweet', args: [21, 301] }, { name: 'postTweet', args: [21, 302] }, { name: 'getNewsFeed', args: [21] }],
  [{ name: 'getNewsFeed', args: [31] }],
]

// Deterministic random sequences with a small id space so follows and unfollows collide often.
function randomOps(count) {
  let seed = 4242
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  const ops = []
  for (let i = 0; i < count; i++) {
    const pick = next() % 4
    const u = 1 + (next() % 4)
    if (pick === 0) ops.push({ name: 'postTweet', args: [u, next() % 50] })
    else if (pick === 1) ops.push({ name: 'follow', args: [u, 1 + (next() % 4)] })
    else if (pick === 2) ops.push({ name: 'unfollow', args: [u, 1 + (next() % 4)] })
    else ops.push({ name: 'getNewsFeed', args: [u] })
  }
  return ops
}

test('every getNewsFeed result equals the global-log oracle on presets and random sequences', () => {
  const sequences = [...PRESETS]
  for (let s = 0; s < 120; s++) sequences.push(randomOps(5 + (s % 14)))
  for (const ops of sequences) {
    const run = buildTrace(ops)
    assert.deepEqual(run.result, oracle(ops), toText(ops))
  }
})

test('feeds never exceed ten tweets and are newest first', () => {
  const ops = [...Array.from({ length: 12 }, (_, i) => ({ name: 'postTweet', args: [7, 100 + i] })), { name: 'getNewsFeed', args: [7] }]
  const feed = buildTrace(ops).result[0]
  assert.equal(feed.length, 10)
  assert.deepEqual(feed, [111, 110, 109, 108, 107, 106, 105, 104, 103, 102])
})

test('rejects unknown operations, bad arity and out-of-range ids', () => {
  assert.throws(() => parseInput('deleteTweet 1'), /Unknown operation/)
  assert.throws(() => parseInput('follow 1'), /takes 2/)
  assert.throws(() => parseInput('getNewsFeed 0'), /between 1 and 500/)
  assert.throws(() => parseInput('postTweet 1 20000'), /at most/)
})

test('frames name known phases and existing pseudocode lines; last frame holds the final feed', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const ops of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(ops))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).feed, run.result.at(-1) ?? null)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python Twitter agrees with the oracle', () => {
  const sequences = [...PRESETS, randomOps(40)]
  const script = `${python}
import json,sys
seqs=json.loads(sys.argv[1])
out=[]
for ops in seqs:
    t=Twitter(); feeds=[]
    for name,*args in ops:
        if name=='getNewsFeed': feeds.append(t.getNewsFeed(*args))
        else: getattr(t,name)(*args)
    out.append(feeds)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sequences.map(ops => ops.map(o => [o.name, ...o.args])))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  sequences.forEach((ops, index) => assert.deepEqual(results[index], oracle(ops), `sequence ${index}`))
})
