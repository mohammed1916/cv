import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const runFor = input => ({ input, ...buildTrace(input) })

test('every requirement edge case has its own scene that yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 6)
  const current = runFor({ text: 'tree sun gold', broken: 'xq' })
  for (const scene of edgeScenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-walkthrough scene yields narrated beats', () => {
  const current = runFor({ text: 'tree sun gold', broken: 'xq' })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = runFor({ text: 'tree sun gold', broken: 'xq' })
  const check = getLearningSteps({ scene: { id: 'check', title: 'Check each word' }, run: current })
  assert.equal(check.length, 3)
  assert.ok(check.every(beat => beat.step.phase === 'check'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Return the count' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.typable, 3)
})

test('authored edge examples produce the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length <= 6, true)
  assert.deepEqual(edgeAnswers, {
    noBroken: 2,
    sameKey: 0,
    repeatedWords: 2,
    repeatedLetter: 1,
    singleWord: 1,
    absentLetters: 1,
  })
  const sceneAnswers = {
    'edge-no-broken': 'noBroken',
    'edge-same-key': 'sameKey',
    'edge-repeated-words': 'repeatedWords',
    'edge-repeated-letter': 'repeatedLetter',
    'edge-single-word': 'singleWord',
    'edge-absent-letters': 'absentLetters',
  }
  for (const [sceneId, example] of Object.entries(sceneAnswers)) {
    const [beat] = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: null })
    assert.ok(beat.narration.includes(`The answer is ${edgeAnswers[example]}.`), sceneId)
  }
})
