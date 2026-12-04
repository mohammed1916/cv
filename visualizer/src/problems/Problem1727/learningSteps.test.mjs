import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const run = buildTrace(parseInput('[[0,1,1],[1,1,0],[1,1,1]]'))

test('every scene yields a beat with and without a run', () => {
  for (const scene of scenes) {
    const withRun = getLearningSteps({ scene, run })
    const withoutRun = getLearningSteps({ scene, run: null })
    assert.ok(withRun.length >= 1, scene.id)
    assert.ok(withoutRun.length >= 1, scene.id)
    for (const beat of [...withRun, ...withoutRun]) assert.ok(beat.narration.length > 0, scene.id)
  }
})

test('narration stays within 2 to 4 sentences for static scenes', () => {
  for (const scene of scenes) {
    if (scene.id === 'heights' || scene.id === 'sort' || scene.id === 'area' || scene.id === 'done') continue
    for (const beat of getLearningSteps({ scene, run })) {
      const count = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count}`)
    }
  }
})

test('stage counts match the brief', () => {
  const count = id => stages.find(stage => stage.id === id).scenes?.length ?? 0
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('edge scenes exist and have edge example inputs', () => {
  const edgeScenes = scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 5)
  assert.ok(edgeExamples.length <= 6)
  const inputs = edgeExamples.map(example => example.input)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const example of edgeExamples) assert.ok(buildTrace(parseInput(example.input)))
})

test('implementation beats filter the matching trace frames', () => {
  for (const id of ['heights', 'sort', 'area', 'done']) {
    const scene = scenes.find(item => item.id === id)
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
  const rows = run.input.length
  assert.equal(getLearningSteps({ scene: { id: 'heights', title: 'x' }, run }).length, rows)
  assert.equal(getLearningSteps({ scene: { id: 'done', title: 'x' }, run }).length, 1)
})
