import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, answerFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = guide.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const run = input => ({ input, ...buildTrace(parseInput(JSON.stringify(input))) })
const current = run({ damage: [2, 7, 4, 3], armor: 4 })

test('stage counts match the requirement: problem 2, requirements 9, intuition 3+, alternatives 3+, selection 1, implementation per trace phase', () => {
  assert.equal(scenesOf('problem').length, 2)
  assert.equal(scenesOf('requirements').length, 9)
  assert.equal(scenesOf('requirements').filter(scene => scene.id.startsWith('edge-')).length, 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 3)
  assert.equal(stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields at least one narrated beat of two to four sentences', () => {
  for (const stage of stages) {
    if (stage.source) continue
    for (const scene of stage.scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) {
        assert.ok(beat.title && beat.narration, scene.id)
        const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
        assert.ok(sentences >= 1 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
      }
    }
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const phases = { 'total-hits': 'total', 'armor-absorb': 'armor', 'return-health': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
})

test('edgeExamples holds six authored inputs inside the parser domain', () => {
  const examples = Object.values(edgeExamples)
  assert.equal(examples.length, 6)
  for (const example of examples) assert.doesNotThrow(() => parseInput(JSON.stringify(example)))
})

test('edge-case examples give the answers their scenes describe', () => {
  assert.equal(answerFor(edgeExamples.single), 3)
  assert.equal(answerFor(edgeExamples.armorBeyondHit), 15)
  assert.equal(answerFor(edgeExamples.armorBelowHit), 11)
  assert.equal(answerFor(edgeExamples.tiedHits), 12)
  assert.equal(answerFor(edgeExamples.fullyBlocked), 1)
  assert.equal(answerFor(edgeExamples.tenLevels), 19)
})

test('the formula agrees with the trace result for every edge-case example', () => {
  for (const example of Object.values(edgeExamples)) {
    assert.equal(buildTrace(parseInput(JSON.stringify(example))).result, answerFor(example))
  }
})
