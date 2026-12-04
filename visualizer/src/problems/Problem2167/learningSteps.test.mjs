import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace({ s }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.ok(requirements.includes('cost-rule'))
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run('100101')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('100101')
  const phases = { setup: 'start', prefix: 'prefix', suffix: 'suffix', split: 'split', result: 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('implementation scenes fall back to text when no run is given', () => {
  const beats = getLearningSteps({ scene: { id: 'prefix', title: 'Fill' } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('authored edge examples give the answers the scenes describe', () => {
  assert.equal(buildTrace({ s: edgeExamples.allLegal }).result, 0)
  assert.equal(buildTrace({ s: edgeExamples.allIllegal }).result, 3)
  assert.equal(buildTrace({ s: edgeExamples.singleIllegal }).result, 1)
  assert.equal(buildTrace({ s: edgeExamples.isolatedInterior }).result, 2)
  assert.equal(buildTrace({ s: edgeExamples.bothEnds }).result, 2)
  assert.equal(buildTrace({ s: edgeExamples.adjacentPair }).result, 3)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
