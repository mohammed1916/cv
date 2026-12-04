import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => buildTrace(nums)
const stage = id => guide.stages.find(s => s.id === id)

test('every requirement edge case has its own scene, and there are at least 8', () => {
  const edges = stage('requirements').scenes.map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `found ${edges.length}`)
  assert.equal(new Set(edges).size, edges.length)
  assert.equal(edges.length, JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  const current = run([1, 2, 2, 6, 10, 15])
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the frames of the matching phase', () => {
  const current = run(edgeExamples.onesDouble)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.id)
    }
  }
  const values = getLearningSteps({ scene: { id: 'value', title: 'Value' }, run: current })
  assert.ok(values.length >= 1 && values.every(beat => beat.step?.phase === 'value'))
  assert.equal(values.length, current.frames.filter(frame => frame.phase === 'value').length)
})

test('every trace phase id used by the implementation stage exists in the trace', () => {
  const current = run([4, 6, 10, 15, 1])
  const phases = new Set(current.frames.map(frame => frame.phase))
  for (const scene of stage('implementation').scenes) assert.ok(phases.has(scene.id) || scene.id === 'value', scene.id)
})

test('edge examples are authored, within the limit, and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [name, expected] of Object.entries(edgeAnswers)) {
    assert.equal(buildTrace(edgeExamples[name]).result, expected, name)
    assert.doesNotThrow(() => parseInput(JSON.stringify(edgeExamples[name])), name)
  }
})

test('the edge scene text states the answers that the examples produce', () => {
  const answers = { 'edge-only-ones': 0, 'edge-squared': 0, 'edge-repeated': 3, 'edge-ones-double': 4, 'edge-shared-prime': 3, 'edge-single-value': 1 }
  for (const scene of stage('requirements').scenes) {
    if (!(scene.id in answers)) continue
    const [beat] = getLearningSteps({ scene, run: null })
    assert.match(beat.narration, new RegExp(`\\b${answers[scene.id]}\\b`), scene.id)
  }
})
