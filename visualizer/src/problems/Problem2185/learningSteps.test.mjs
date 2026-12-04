import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = input => ({ input, ...buildTrace(input) })
const current = run({ words: ['pay', 'attention', 'practice', 'attend'], pref: 'at' })

test('every requirement scene, including one per edge case, yields a narrated beat', () => {
  const scenes = stage('requirements').scenes
  assert.equal(scenes.length, 9)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('the edge examples are at most six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge examples give the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.prefixLonger).result, 1)
  assert.equal(buildTrace(edgeExamples.internalFragment).result, 2)
  assert.equal(buildTrace(edgeExamples.duplicates).result, 2)
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.noMatch).result, 0)
  assert.equal(buildTrace(edgeExamples.allMatch).result, 3)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const init = getLearningSteps({ scene: { id: 'init-count', title: 'Start' }, run: current })
  assert.ok(init.length >= 1 && init.every(beat => beat.step.phase === 'start'))
  const scan = getLearningSteps({ scene: { id: 'scan-words', title: 'Check' }, run: current })
  assert.equal(scan.length, current.input.words.length)
  assert.ok(scan.every(beat => beat.step.phase === 'scan' && beat.narration.includes(beat.step.message)))
  const done = getLearningSteps({ scene: { id: 'return-count', title: 'Return' }, run: current })
  assert.ok(done.length >= 1 && done.every(beat => beat.step.phase === 'done'))
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'scan-words', title: 'Check' }, run: null })
  assert.deepEqual(beats, [])
})
