import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.filter(scene => scene.id.startsWith('edge-')).length, 8)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.equalGrowth) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 2)
  assert.equal(buildTrace(edgeExamples.growthOutlasts).result, 11)
  assert.equal(buildTrace(edgeExamples.equalGrowth).result, 10)
  assert.equal(buildTrace(edgeExamples.shortPlantLongGrow).result, 11)
  assert.equal(buildTrace(edgeExamples.tieFinish).result, 6)
  assert.equal(buildTrace(edgeExamples.identical).result, 10)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ plantTime: [3, 1, 6], growTime: [4, 2, 1] })
  const plant = getLearningSteps({ scene: { id: 'plant-seed', title: 'Plant' }, run: current })
  assert.equal(plant.length, 3)
  assert.ok(plant.every(beat => beat.step.phase === 'plant'))
  const sort = getLearningSteps({ scene: { id: 'sort-by-growth', title: 'Sort' }, run: current })
  assert.ok(sort.every(beat => beat.step.phase === 'sort'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('the walkthrough scene is sourced from the algorithm trace', () => {
  const walk = guide.stages.find(stage => stage.id === 'walkthrough')
  assert.equal(walk.source, 'algorithm-trace')
  assert.ok(scenes.length >= 20)
})
