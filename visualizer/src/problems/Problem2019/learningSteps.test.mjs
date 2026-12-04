import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ s: '2*3+4', answers: [10, 14, 7] })

test('every requirement scene has its own scene for the rule and each edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.includes('grading-rule'))
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `found ${edges.length} edge-case scenes`)
})

test('every scene except the trace walkthrough yields at least one narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples produce the totals their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace(edgeExamples.singleOperation).result, 5)
  assert.equal(buildTrace(edgeExamples.allAdditions).result, 5)
  assert.equal(buildTrace(edgeExamples.zeroProduct).result, 7)
  assert.equal(buildTrace(edgeExamples.repeatedAnswers).result, 12)
  assert.equal(buildTrace(edgeExamples.mixedGrades).result, 7)
  assert.equal(buildTrace(edgeExamples.maximumDigits).result, 0)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  for (const id of ['start', 'orders', 'grade', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === id), id)
  }
})

test('an implementation scene without a matching frame returns a text fallback beat', () => {
  const beats = getLearningSteps({ scene: { id: 'missing', title: 'Missing' }, run: current })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
