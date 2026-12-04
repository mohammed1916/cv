import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => buildTrace(parseInput(s))
const sentences = text => text.split(/[.!?]+(?:\s|$)/).filter(part => part.trim()).length

test('every stage has the required scene counts', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 5)
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(new Set(requirements).size, requirements.length)
  for (const id of ['edge-entire-cancel', 'edge-same-case-survives', 'edge-single-character', 'edge-no-cancel']) assert.ok(requirements.includes(id), id)
})

test('every scene yields a narrated beat of two to four sentences', () => {
  const current = run('bBaAcCdD')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation beats filter the matching trace frames', () => {
  const current = run('MaAcdD')
  for (const phase of ['start', 'inspect', 'cancel', 'push', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.ok(beats.length >= 1, phase)
    assert.ok(beats.every(beat => beat.step.phase === phase), phase)
    assert.equal(beats.length, current.frames.filter(frame => frame.phase === phase).length, phase)
  }
  const cancels = getLearningSteps({ scene: { id: 'cancel', title: 'Cancel' }, run: current })
  assert.equal(cancels.length, 2)
})

test('implementation scenes without a run give no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'inspect', title: 'Compare' }, run: null }), [])
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(run(edgeExamples.entireCancel).result, '')
  assert.equal(run(edgeExamples.single).result, 'k')
  assert.equal(run(edgeExamples.sameCase).result, 'bb')
  assert.equal(run(edgeExamples.noCancel).result, 'mNoP')
})
