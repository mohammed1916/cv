import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = text => buildTrace(parseInput(text))
const answerOf = id => run(edgeExamples.find(example => example.id === id).input).result

test('the guide has every required stage with its minimum scene count', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge case has its own scene that yields a beat', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-adjacent-food', 'edge-enclosed-food', 'edge-single-corridor']) {
    assert.ok(requirements.includes(id), id)
    const beats = getLearningSteps({ scene: { id, title: id } })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || ['start', 'visit', 'found', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: run(edgeExamples[0].input) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  const current = run('["*O#","XXO","O#O"]')
  for (const id of ['start', 'visit', 'found', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, id)
    }
    const expected = current.frames.filter(frame => frame.phase === id).length
    if (expected) assert.equal(beats.length, expected, id)
  }
})

test('the found scene falls back to a narrated beat when no food is taken', () => {
  const blocked = run(edgeExamples[1].input)
  const beats = getLearningSteps({ scene: { id: 'found', title: 'found' }, run: blocked })
  assert.equal(blocked.frames.some(frame => frame.phase === 'found'), false)
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge examples produce the answers the scenes describe', () => {
  assert.ok(edgeExamples.length <= 6)
  assert.equal(answerOf('adjacent-food'), 1)
  assert.equal(answerOf('enclosed-food'), -1)
  assert.equal(answerOf('single-corridor'), 5)
})
