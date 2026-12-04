import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, edgeRun, sentences } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = maze => ({ input: maze, ...buildTrace(maze) })
const EXPECTED = { openBorder: 1, lone: -1, walled: -1, fourExits: 1, detour: 4, diagonal: -1 }
const EDGE_SCENES = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
const ALL_SCENES = guide.stages.flatMap(s => s.scenes ?? [])

test('requirements has one scene per edge case, at least 8', () => {
  assert.ok(EDGE_SCENES.length >= 8)
  assert.equal(new Set(EDGE_SCENES.map(scene => scene.id)).size, EDGE_SCENES.length)
})

test('every requirement edge scene yields a beat of 2 to 4 sentences', () => {
  for (const scene of EDGE_SCENES) {
    const beats = getLearningSteps({ scene, run: null })
    assert.equal(beats.length, 1, scene.id)
    const n = sentences(beats[0].narration)
    assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
  }
})

test('every non-trace scene yields narrated beats', () => {
  for (const scene of ALL_SCENES) {
    if (scene.source === 'algorithm-trace' || scene.id === 'expand' || scene.id === 'done') continue
    const beats = getLearningSteps({ scene, run: run(parseInput(JSON.stringify(edgeExamples.fourExits))) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from matching trace frames', () => {
  const current = run(edgeExamples.detour)
  for (const id of ['expand', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
    assert.ok(beats.every(beat => beat.narration.length > 0))
  }
})

test('edge examples produce the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [key, expected] of Object.entries(EXPECTED)) {
    assert.equal(buildTrace(edgeExamples[key]).result, expected, key)
  }
  for (const scene of EDGE_SCENES) {
    const narration = getLearningSteps({ scene, run: null })[0].narration
    assert.ok(narration.endsWith(`Answer for this example: ${edgeRun(scene.id).result}.`), scene.id)
  }
})
