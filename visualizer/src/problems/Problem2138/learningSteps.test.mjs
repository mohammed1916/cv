import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every requirement scene yields a narrated beat', () => {
  const current = run({ s: 'abcdexy', k: 3, fill: 'x' })
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('there is one rule scene and eight edge-case scenes in requirements', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.includes('group-rule'))
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('edge examples produce the expected groups', () => {
  assert.deepEqual(buildTrace(edgeExamples.exact).result, ['abc', 'def'])
  assert.deepEqual(buildTrace(edgeExamples.groupOne).result, ['h', 'e', 'l', 'l', 'o'])
  assert.deepEqual(buildTrace(edgeExamples.wider).result, ['mqqq'])
  assert.deepEqual(buildTrace(edgeExamples.lastShort).result, ['abc', 'dex', 'yxx'])
  assert.deepEqual(buildTrace(edgeExamples.repeated).result, ['bb', 'bb', 'bc'])
  assert.deepEqual(buildTrace(edgeExamples.whole).result, ['mat'])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge scenes narrate the groups their example produces', () => {
  const beats = getLearningSteps({ scene: { id: 'edge-last-group-padded', title: 'Short last group' }, run: null })
  assert.match(beats[0].narration, /"yxx"/)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ s: 'abcdexy', k: 3, fill: 'x' })
  const cut = getLearningSteps({ scene: { id: 'cut-group', title: 'Cut' }, run: current })
  assert.ok(cut.length >= 1)
  assert.ok(cut.every(beat => beat.step.phase === 'cut'))
  const pad = getLearningSteps({ scene: { id: 'pad-group', title: 'Pad' }, run: current })
  assert.ok(pad.length >= 1)
  assert.ok(pad.every(beat => beat.step.phase === 'pad'))
  const result = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.ok(result.every(beat => beat.step.phase === 'done'))
})

test('implementation scenes without matching frames fall back to text', () => {
  const exact = run(edgeExamples.exact)
  const pad = getLearningSteps({ scene: { id: 'pad-group', title: 'Pad' }, run: exact })
  assert.equal(pad.length, 1)
  assert.equal(pad[0].step, undefined)
  assert.ok(pad[0].narration.length > 0)
})

test('every non-trace scene has a beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    assert.ok(getLearningSteps({ scene, run: run(edgeExamples.exact) }).length >= 1, scene.id)
  }
})
