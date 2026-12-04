import test from 'node:test'
import assert from 'node:assert/strict'
import { EDGE_EXAMPLES, getLearningSteps, sceneTitles } from './learningSteps.js'
import { buildTrace } from './algorithm.js'
import { readFileSync } from 'node:fs'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))

const stages = guide.guidedTutorial.stages
const sceneOf = id => stages.flatMap(stage => stage.scenes ?? []).find(scene => scene.id === id)
const requirementEdges = ['one-element-zero', 'one-element-one', 'all-ones', 'all-zeros', 'zero-at-start', 'zero-at-end', 'adjacent-zeros', 'separated-zeros', 'max-length']

test('every requirement edge scene exists in the requirements stage and the guide', () => {
  const requirements = stages.find(stage => stage.id === 'requirements')
  const ids = requirements.scenes.map(scene => scene.id)
  for (const id of requirementEdges) {
    assert.ok(ids.includes(id), `missing ${id}`)
    assert.ok(sceneOf(id), `guide lacks ${id}`)
    assert.ok(EDGE_EXAMPLES[id], `no fixed example for ${id}`)
  }
  assert.ok(requirements.scenes.length >= 8)
})

test('every guided scene yields at least one beat with narration', () => {
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      const run = buildTrace({ nums: [1, 0, 1, 1, 0, 1] })
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
      assert.ok(beats.every(beat => typeof beat.narration === 'string' && beat.narration.length > 0), `empty narration for ${scene.id}`)
    }
  }
})

test('text scenes have two to four sentences of narration', () => {
  for (const stage of stages) {
    if (['implementation', 'walkthrough'].includes(stage.id)) continue
    for (const scene of stage.scenes ?? []) {
      const [beat] = getLearningSteps({ scene, run: null })
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id} has ${sentences.length} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const run = buildTrace({ nums: [1, 0, 0, 1, 1] })
  const expected = { 'build-start': 'start', 'build-extend': 'extend', 'build-zero': 'zero', 'build-shrink': 'shrink', 'build-record': 'record', 'build-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: sceneTitles[id] }, run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) {
      assert.equal(beats.length, frames.length, id)
      beats.forEach((beat, k) => assert.equal(beat.step, frames[k], id))
    }
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const id of requirementEdges) {
    const { nums, answer } = EDGE_EXAMPLES[id]
    assert.equal(buildTrace({ nums }).result, answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: sceneTitles[id] }, run: null })
    assert.ok(beat.narration.includes(String(answer)), `${id} narration omits ${answer}`)
  }
})

test('authored examples in the page are distinct and parse', () => {
  const inputs = ['{"nums":[1,0,1,1,1,0,1,1]}', '{"nums":[1,1,0,1,1,1,0,1]}', '{"nums":[1,1,0,0,1,1,1]}', '{"nums":[0,1,0,1,0,1,0]}', '{"nums":[1,1,1,0,1,1,0,1,1,1,1,0,1,1,1,1,1,0,1,1]}']
  assert.equal(new Set(inputs).size, inputs.length)
  assert.ok(inputs.length <= 6)
  for (const text of inputs) assert.ok(buildTrace(JSON.parse(text)).result >= 0)
})
