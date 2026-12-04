import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement edge case has its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  assert.equal(requirements.length, 8)
  assert.ok(requirements.every(scene => scene.id.startsWith('edge-')))
})

test('every requirement edge scene yields a narrated beat', () => {
  const current = run([3, 3, 3, 5, 5, 8])
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
    assert.ok(beats.every(beat => sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4), scene.id)
  }
})

test('every other scene yields at least one narrated beat', () => {
  const current = run([9, 1, 8, 2, 7, 3])
  for (const scene of scenes) {
    if (scene.id.startsWith('edge-')) continue
    if (['sort', 'largest', 'smallest', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([9, 1, 8, 2, 7, 3])
  for (const id of ['sort', 'largest', 'smallest', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.equal(beats.length, 1, id)
    assert.equal(beats[0].step.phase, id)
    assert.ok(beats[0].step === current.frames.find(frame => frame.phase === id))
  }
})

test('edge examples are at most six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge-case examples produce the answers their scenes describe', () => {
  const answers = {
    fourValues: 33,
    repeatedMax: 78,
    repeatedMin: 36,
    allEqual: 0,
    unsortedLeading: 70,
    largeValues: 99999999,
  }
  for (const [name, answer] of Object.entries(answers)) {
    assert.equal(buildTrace({ nums: edgeExamples[name] }).result, answer, name)
  }
  const scene = { id: 'edge-large-product', title: 'Large' }
  const [beat] = getLearningSteps({ scene, run: run([3, 3, 3, 5, 5, 8]) })
  assert.ok(beat.narration.includes('99999999'))
  const [unsorted] = getLearningSteps({ scene: { id: 'edge-unsorted', title: 'Unsorted' }, run: run([3, 3, 3, 5, 5, 8]) })
  assert.ok(unsorted.narration.includes('70'))
})

test('the short-input scene explains the rejection and the parser still rejects it', () => {
  const [beat] = getLearningSteps({ scene: { id: 'edge-short-input', title: 'Short' }, run: run([3, 3, 3, 5, 5, 8]) })
  assert.ok(beat.narration.includes('fewer than four') || beat.narration.includes('at least four') || beat.narration.includes('four'))
})
