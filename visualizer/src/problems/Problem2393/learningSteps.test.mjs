import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('requirements stage has one rule and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'rule-strictly-greater')
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('stage counts match the required outline', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes?.length
  assert.equal(guide.stages.find(stage => stage.id === 'problem').scenes.length, 2)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every authored example is valid input and has the expected answer', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const [key, nums] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify({ nums })), key)
    assert.equal(buildTrace({ nums }).result, edgeAnswers[key], key)
  }
})

test('every non-trace scene yields 2 to 4 sentences of narration for the current run', () => {
  const current = run([3, 3, 3, 5, 5, 8])
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([3, 3, 3, 5, 5, 8])
  const grow = getLearningSteps({ scene: { id: 'extend-run', title: 'Extend' }, run: current })
  assert.ok(grow.length > 0 && grow.every(beat => beat.step.phase === 'grow'))
  const restart = getLearningSteps({ scene: { id: 'restart-run', title: 'Restart' }, run: current })
  assert.ok(restart.every(beat => beat.step.phase === 'restart'))
  const done = getLearningSteps({ scene: { id: 'return-total', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation beats without a matching phase fall back to a text beat', () => {
  const single = run([7])
  const grow = getLearningSteps({ scene: { id: 'extend-run', title: 'Extend' }, run: single })
  assert.equal(grow.length, 1)
  assert.equal(grow[0].step, undefined)
})
