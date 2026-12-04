import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const sceneStages = guide.stages.filter(stage => stage.source !== 'algorithm-trace')
const allScenes = sceneStages.flatMap(stage => stage.scenes.map(scene => ({ stage: stage.id, scene })))
const stageScenes = id => guide.stages.find(stage => stage.id === id).scenes

const runs = [...examples.map(e => e.input), ...edgeExamples.map(e => e.input)].map(text => buildTrace(parseInput(text)))

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('guide stage order and minimum scene counts', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stageScenes('requirements').length >= 8)
  assert.ok(stageScenes('intuition').length >= 3)
  assert.ok(stageScenes('alternatives').length >= 3)
  assert.equal(stageScenes('selection').length, 1)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
  const ids = allScenes.map(item => item.scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields a beat with 2 to 4 sentences for each run', () => {
  for (const run of runs) {
    for (const { scene } of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields no beat`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        if (scene.id.startsWith('impl-')) continue
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('implementation narration is 2 to 4 sentences for every run', () => {
  for (const run of runs) {
    for (const scene of stageScenes('implementation').filter(s => s.id !== 'walkthrough')) {
      for (const beat of getLearningSteps({ scene, run })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('edge scenes exist and describe their own inputs', () => {
  const requirementIds = stageScenes('requirements').map(scene => scene.id)
  const edgeScenes = requirementIds.filter(id => id.startsWith('edge-'))
  assert.deepEqual(edgeScenes, ['edge-all-unique', 'edge-all-equal', 'edge-one-value'])
  const unique = buildTrace(parseInput(edgeExamples[0].input))
  const beat = getLearningSteps({ scene: { id: 'edge-all-unique', title: 'x' }, run: runs[0] })[0]
  assert.ok(beat.narration.includes(String(unique.result)))
  const equal = getLearningSteps({ scene: { id: 'edge-all-equal', title: 'x' }, run: runs[0] })[0]
  assert.ok(equal.narration.includes('4'))
})

test('implementation beats filter the matching trace frames', () => {
  const phases = { 'impl-start': 'start', 'impl-shrink': 'shrink', 'impl-extend': 'extend', 'impl-record': 'record', 'impl-done': 'done' }
  for (const run of runs) {
    for (const [id, phase] of Object.entries(phases)) {
      const scene = { id, title: id }
      const expected = run.frames.filter(frame => frame.phase === phase)
      const beats = getLearningSteps({ scene, run })
      if (!expected.length) {
        assert.equal(beats.length, 1)
        assert.equal(beats[0].step, undefined)
        continue
      }
      assert.equal(beats.length, expected.length, `${id} beat count`)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
      beats.forEach(beat => assert.equal(beat.step.phase, phase))
    }
  }
})

test('edge inputs are authored, valid and not duplicated', () => {
  assert.ok(edgeExamples.length <= 6)
  const inputs = edgeExamples.map(e => e.input)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.doesNotThrow(() => parseInput(input))
})
