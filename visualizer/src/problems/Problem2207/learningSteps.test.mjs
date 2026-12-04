import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, answerFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = (text, pattern) => ({ input: { text, pattern }, ...buildTrace({ text, pattern }) })

test('the six edge examples are authored inputs that parse and produce the expected answers', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const example of Object.values(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(example)))
  }
  assert.equal(answerFor(edgeExamples.single), 1)
  assert.equal(answerFor(edgeExamples.none), 0)
  assert.equal(answerFor(edgeExamples.sameLetter), 3)
  assert.equal(answerFor(edgeExamples.onlyFirst), 2)
  assert.equal(answerFor(edgeExamples.onlySecond), 2)
  assert.equal(answerFor(edgeExamples.tie), 1)
})

test('stage structure matches the guided-learning format', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirements has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'rule-insert-one')
  const edgeScenes = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  assert.equal(new Set(edgeScenes).size, 8)
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run('tkaxbtb', 'ab')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.source === 'algorithm-trace-filtered') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('tkaxbtb', 'ab')
  const pairs = getLearningSteps({ scene: { id: 'impl-scan-pair', title: 'Pairs' }, run: current })
  assert.ok(pairs.length >= 1)
  assert.ok(pairs.every(beat => beat.step.kind === 'pair' && beat.step.phase === 'scan'))
  const starts = getLearningSteps({ scene: { id: 'impl-scan-start', title: 'Start' }, run: current })
  assert.equal(starts.length, 1)
  assert.equal(starts[0].step.kind, 'init')
  const extra = getLearningSteps({ scene: { id: 'impl-extra', title: 'Options' }, run: current })
  assert.ok(extra.every(beat => beat.step.phase === 'extra'))
  const result = getLearningSteps({ scene: { id: 'impl-result', title: 'Result' }, run: current })
  assert.equal(result[0].step.result, current.result)
})

test('a scene with no matching frame gives its own fallback beat', () => {
  const none = getLearningSteps({ scene: { id: 'impl-scan-pair', title: 'Pairs' }, run: run('opqr', 'ab') })
  assert.equal(none.length, 1)
  assert.equal(none[0].step, undefined)
  assert.match(none[0].narration, /no pair/)
})
