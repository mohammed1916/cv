import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sceneIds = id => (stage(id).scenes ?? []).map(scene => scene.id)

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.includes('circular-rule'))
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const current = run([1, 0, 0, 1, 1, 0, 1])
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples are at most six and give the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const expected = { noOnes: 0, allOnes: 0, singleOne: 0, linearGroup: 0, wrapContiguous: 0, oppositePair: 1 }
  for (const [name, answer] of Object.entries(expected)) {
    assert.equal(buildTrace({ nums: edgeExamples[name] }).result, answer, name)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([1, 0, 1, 0, 1])
  const phaseOf = { 'window-size': 'count', 'first-window': 'start', 'slide-window': 'slide', result: 'done' }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step?.phase === phaseOf[scene.id]), scene.id)
  }
})

test('a phase absent from the trace falls back to a text beat', () => {
  const zeros = run([0, 0, 0])
  const beats = getLearningSteps({ scene: { id: 'slide-window', title: 'Slide' }, run: zeros })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
