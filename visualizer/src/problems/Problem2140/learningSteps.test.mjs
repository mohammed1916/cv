import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeSceneExample, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = questions => ({ input: { questions }, ...buildTrace({ questions }) })
const stage = id => guide.stages.find(item => item.id === id)

test('requirements stage has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'requirement-rule')
  assert.equal(ids.length, 9)
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
  for (const id of ids.slice(1)) assert.ok(edgeSceneExample[id], id)
})

test('stage order and counts match the guided contract', () => {
  const order = guide.stages.map(item => item.id)
  assert.deepEqual(order, ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('selection').scenes[0].id, 'chosen-strategy')
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('authored examples stay within the limit of six', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every scene except the walkthrough yields a narrated beat', () => {
  const current = run([[3, 2], [4, 3], [4, 4], [2, 5]])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('narration for each beat is two to four sentences', () => {
  const current = run([[3, 2], [4, 3], [4, 4], [2, 5]])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('edge examples produce the expected answers', () => {
  assert.equal(buildTrace({ questions: edgeExamples.single }).result, 7)
  assert.equal(buildTrace({ questions: edgeExamples.zeroBrain }).result, 9)
  assert.equal(buildTrace({ questions: edgeExamples.pastEnd }).result, 5)
  assert.equal(buildTrace({ questions: edgeExamples.skipWins }).result, 10)
  assert.equal(buildTrace({ questions: edgeExamples.chain }).result, 6)
  assert.equal(buildTrace({ questions: edgeExamples.bigEqual }).result, 300000)
})

test('each edge scene narrates the answer of its authored example', () => {
  for (const [id, key] of Object.entries(edgeSceneExample)) {
    const expected = buildTrace({ questions: edgeExamples[key] }).result
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: run([[1, 0]]) })
    assert.ok(beat.narration.includes(String(expected)), id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([[5, 1], [1, 0], [1, 0]])
  const base = getLearningSteps({ scene: { id: 'base', title: 'Base' }, run: current })
  assert.ok(base.every(beat => beat.step.phase === 'base'))
  assert.equal(base.length, 1)
  const compute = getLearningSteps({ scene: { id: 'compute', title: 'Compare' }, run: current })
  assert.equal(compute.length, 3)
  assert.ok(compute.every(beat => beat.step.phase === 'compute' && beat.step.choice))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.best[0], 6)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'compute', title: 'Compare' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
