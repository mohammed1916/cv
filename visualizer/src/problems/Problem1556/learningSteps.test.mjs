import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, edgeExamples, edgeSceneInputs } from './learningSteps.js'
import { readFileSync } from 'node:fs'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(s => s.id === id)?.scenes ?? []
const allScenes = stages.flatMap(s => s.scenes ?? [])
const sentences = text => (text.match(/[.!?](?=\s|$)/g) ?? []).length

test('every scene in the guide yields a beat of 2 to 4 sentences', () => {
  for (const input of ['0', '58', '500', '4096', '86420', '2147483647']) {
    const run = buildTrace(Number(input))
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat for ${input}`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences for ${input}: ${beat.narration}`)
      }
    }
  }
})

test('stage counts meet the brief', () => {
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 4)
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every requirement scene has its own edge example', () => {
  const reqIds = scenesOf('requirements').map(s => s.id)
  const ids = new Set(reqIds)
  assert.equal(ids.size, reqIds.length, 'scene ids must be unique')
  const edgeIds = reqIds.filter(id => id in edgeSceneInputs)
  assert.ok(edgeIds.length >= 6, 'edge scenes exist')
  const inputs = new Set(edgeExamples.map(e => e.input))
  for (const id of edgeIds) assert.ok(inputs.has(edgeSceneInputs[id]), `${id} input is in the example list`)
})

test('examples are authored, unique and at most six', () => {
  assert.ok(edgeExamples.length <= 6)
  assert.equal(new Set(edgeExamples.map(e => e.input)).size, edgeExamples.length)
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace(123456789)
  const byScene = id => getLearningSteps({ scene: { id, title: id }, run })
  assert.equal(byScene('trace-read').length, 9)
  assert.ok(byScene('trace-read').every(b => b.step.phase === 'read'))
  assert.equal(byScene('trace-group').length, 2)
  assert.ok(byScene('trace-group').every(b => b.step.phase === 'group'))
  assert.equal(byScene('trace-start').length, 1)
  assert.equal(byScene('trace-done').length, 1)
})

test('an input without a dot still yields a fallback beat for the group scene', () => {
  const beats = getLearningSteps({ scene: { id: 'trace-group', title: 'Insert a dot' }, run: buildTrace(58) })
  assert.equal(beats.length, 1)
  assert.ok(beats[0].narration.length > 0)
})
