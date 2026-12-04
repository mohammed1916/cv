import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { definitions } from '../families/collectionStories/definitionGroups/broad.js'
import { edgeExamples, solveExample, getLearningSteps, IMPLEMENTATION } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => definitions[1871].build(input)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every edge case has its own scene in the requirements stage', () => {
  const ids = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 6)
  assert.equal(new Set(edges).size, edges.length)
  for (const id of ['edge-last-blocked', 'edge-empty-window', 'edge-fixed-distance', 'edge-expired-launch', 'edge-two-cells', 'edge-no-open-landing']) assert.ok(edges.includes(id), id)
})

test('stage counts match the guided contract', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes?.length ?? 0
  assert.equal(count('problem'), 2)
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields a narrated beat, with 2 to 4 sentences for the trace-free beats', () => {
  const current = run(edgeExamples.expiredLaunch)
  for (const scene of scenes) {
    if (IMPLEMENTATION.includes(scene.id) || scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the frames with the matching codeStage', () => {
  const current = run(edgeExamples.expiredLaunch)
  for (const id of IMPLEMENTATION) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.codeStage === id)
    assert.equal(beats.length, Math.max(1, frames.length), id)
    if (frames.length) beats.forEach((beat, k) => assert.equal(beat.step, frames[k]))
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, id)
  }
  assert.ok(getLearningSteps({ scene: { id: 'leave', title: 'x' }, run: current }).some(beat => beat.step?.codeStage === 'leave'))
})

test('authored examples are at most six and produce the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(solveExample(edgeExamples.lastBlocked), false)
  assert.equal(solveExample(edgeExamples.emptyWindow), true)
  assert.equal(solveExample(edgeExamples.fixedDistance), false)
  assert.equal(solveExample(edgeExamples.expiredLaunch), true)
  assert.equal(solveExample(edgeExamples.twoCells), true)
  assert.equal(solveExample(edgeExamples.noOpenLanding), false)
  const narration = getLearningSteps({ scene: { id: 'edge-last-blocked', title: 'x' }, run: run(edgeExamples.lastBlocked) })[0].narration
  assert.match(narration, /answer is false\.$/)
})
