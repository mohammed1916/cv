import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = statements => ({ input: { statements }, ...buildTrace({ statements }) })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.filter(scene => scene.id.startsWith('edge-')).length, 8)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.isolated) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.equal(buildTrace({ statements: edgeExamples.noStatements }).result, 3)
  assert.equal(buildTrace({ statements: edgeExamples.mutualAccuse }).result, 1)
  assert.equal(buildTrace({ statements: edgeExamples.isolated }).result, 3)
  assert.equal(buildTrace({ statements: edgeExamples.badIgnored }).result, 2)
  assert.equal(buildTrace({ statements: edgeExamples.allGood }).result, 6)
  assert.equal(buildTrace({ statements: edgeExamples.allAccuse }).result, 1)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.badIgnored)
  const consistent = getLearningSteps({ scene: { id: 'consistent', title: 'Consistent' }, run: current })
  assert.ok(consistent.length >= 1)
  assert.ok(consistent.every(beat => beat.step.phase === 'valid'))
  const contradiction = getLearningSteps({ scene: { id: 'contradiction', title: 'Contradiction' }, run: current })
  assert.ok(contradiction.every(beat => beat.step.phase === 'broken'))
  const result = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.phase, 'done')
  assert.equal(result[0].step.best, 2)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'contradiction', title: 'Contradiction' }, run: run(edgeExamples.allGood) })
  assert.ok(beats.length >= 1 && beats.every(beat => beat.narration))
})
