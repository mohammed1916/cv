import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, edgeExamples } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneIds = stages.flatMap(stage => (stage.scenes ?? []).map(scene => scene.id))
const run = buildTrace(parseInput('{"piles":[9,1,5,3,8,2]}'))

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene in the guide yields at least one beat with a run', () => {
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `scene ${scene.id} has no beat`)
      for (const beat of beats) assert.ok(beat.narration.length > 0, `scene ${scene.id} has empty narration`)
    }
  }
})

test('narration beats are 2 to 4 sentences', () => {
  for (const scene of stages.flatMap(stage => stage.scenes ?? [])) {
    for (const beat of getLearningSteps({ scene, run })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `scene ${scene.id} has ${n} sentences`)
    }
  }
})

test('stage counts match the brief', () => {
  const count = id => stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 3)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  assert.equal(new Set(sceneIds).size, sceneIds.length)
})

test('edge scenes exist and have an example input', () => {
  for (const id of ['one-round', 'equal-piles', 'large-gaps']) {
    assert.ok(sceneIds.includes(id), `missing edge scene ${id}`)
    assert.ok(edgeExamples[id], `missing edge example for ${id}`)
    assert.doesNotThrow(() => parseInput(edgeExamples[id]))
  }
})

test('edge example inputs are distinct', () => {
  const values = Object.values(edgeExamples)
  assert.equal(new Set(values).size, values.length)
})

test('implementation beats filter the matching trace phase', () => {
  const expected = { 'implement-start': 'start', 'implement-round': 'round', 'implement-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, `${id} beat count`)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
})

test('implementation scenes return no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'implement-round', title: 'x' }, run: null }), [])
})
