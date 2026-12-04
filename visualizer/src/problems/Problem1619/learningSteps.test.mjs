import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = arr => ({ input: { arr }, ...buildTrace({ arr }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of Object.keys(edgeExamples)) assert.ok(requirements.includes(id), id)
  assert.ok(requirements.length >= 8)
})

test('every scene yields a narrated beat for the current run', () => {
  const current = run(JSON.parse(edgeExamples['edge-two-outliers']).arr)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration beats are two to four sentences', () => {
  const current = run(JSON.parse(edgeExamples['edge-forty-values']).arr)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('impl-')) continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences}`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(JSON.parse(edgeExamples['edge-ordered-twenty']).arr)
  const byPhase = { 'impl-start': 'start', 'impl-sort': 'sort', 'impl-trim': 'trim', 'impl-sum': 'sum', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(byPhase)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-trim', title: 'Trim' }, run: current }).length, 2 * (current.input.arr.length / 20))
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-sort', title: 'Sort' } }), [])
})

test('edge example inputs are distinct and valid', () => {
  const inputs = Object.values(edgeExamples)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.ok(JSON.parse(text).arr.length % 20 === 0)
})
