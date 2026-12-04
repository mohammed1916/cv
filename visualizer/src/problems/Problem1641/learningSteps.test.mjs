import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, edgeInputs } from './learningSteps.js'
import { buildTrace, parseInput, examples } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id)?.scenes ?? []
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runFor = text => buildTrace(parseInput(text))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with two to four sentences', () => {
  for (const input of ['1', '3', '50']) {
    const run = runFor(input)
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat for n=${input}`)
      for (const beat of beats) {
        assert.ok(beat.narration.trim(), `${scene.id} narration is empty`)
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences for n=${input}`)
      }
    }
  }
})

test('edge scenes exist and each has an exported edge input', () => {
  const edges = scenesOf('requirements').filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edges.length >= 3)
  for (const scene of edges) {
    assert.ok(edgeInputs[scene.id], `missing edge input for ${scene.id}`)
    const beats = getLearningSteps({ scene, run: runFor('3') })
    assert.ok(beats.length >= 1)
  }
})

test('edge scene narration quotes the answer of its own input', () => {
  const one = getLearningSteps({ scene: { id: 'edge-length-one', title: 'x' }, run: runFor('3') })[0].narration
  assert.ok(one.includes('The answer is 5'))
})

test('implementation beats filter the matching trace frames', () => {
  const run = runFor('4')
  const beatsFor = id => getLearningSteps({ scene: { id, title: id }, run })
  const start = beatsFor('build-start')
  const extend = beatsFor('build-extend')
  const done = beatsFor('build-done')
  assert.deepEqual(start.map(beat => beat.step.phase), ['start'])
  assert.ok(extend.every(beat => beat.step.phase === 'extend'))
  assert.equal(extend.length, 3)
  assert.deepEqual(done.map(beat => beat.step.phase), ['done'])
})

test('build-extend has a fallback beat when n is 1', () => {
  const beats = getLearningSteps({ scene: { id: 'build-extend', title: 'x' }, run: runFor('1') })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, null)
})

test('authored examples are unique and within the limit', () => {
  assert.ok(examples.length <= 6)
  const inputs = examples.map(example => example.input)
  assert.equal(new Set(inputs).size, inputs.length)
})
