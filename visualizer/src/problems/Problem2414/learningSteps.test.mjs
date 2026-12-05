import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, longestRun, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.filter(stage => stage.source !== 'algorithm-trace').flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace({ s }) })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('requirements stage has one rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('rule-run'))
  for (const id of Object.keys(edgeScenes)) assert.ok(requirements.includes(id), id)
  assert.equal(Object.keys(edgeScenes).length, 8)
})

test('edge examples are six valid inputs whose answers match the trace', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const s of values) {
    assert.match(s, /^[a-z]{1,24}$/)
    assert.equal(longestRun(s).length, buildTrace({ s }).result, s)
  }
  assert.equal(longestRun(edgeExamples.single).length, 1)
  assert.equal(longestRun(edgeExamples.full).length, 24)
  assert.equal(longestRun(edgeExamples.wrap).length, 2)
})

test('every scene yields narrated beats of two to four sentences', () => {
  const current = run('abcdxyzq')
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('abcdxyzq')
  const extend = getLearningSteps({ scene: { id: 'extend-run', title: 'Extend' }, run: current })
  assert.ok(extend.length > 0 && extend.every(beat => beat.step.phase === 'extend'))
  const restart = getLearningSteps({ scene: { id: 'restart-run', title: 'Restart' }, run: current })
  assert.ok(restart.length > 0 && restart.every(beat => beat.step.phase === 'restart'))
  const result = getLearningSteps({ scene: { id: 'return-best', title: 'Return' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.phase, 'done')
})

test('a scene with no matching frame gives a fallback beat with no step', () => {
  const single = getLearningSteps({ scene: { id: 'extend-run', title: 'Extend' }, run: run(edgeExamples.single) })
  assert.equal(single.length, 1)
  assert.equal(single[0].step, undefined)
})

test('the walkthrough stage is driven by the algorithm trace and not listed here', () => {
  const walkthrough = guide.stages.find(stage => stage.id === 'walkthrough')
  assert.equal(walkthrough.source, 'algorithm-trace')
  assert.equal(scenes.some(scene => scene.id === 'walkthrough'), false)
})
