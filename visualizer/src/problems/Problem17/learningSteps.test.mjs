import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, combinationsFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = digits => ({ input: digits, ...buildTrace(digits) })

test('the requirements stage has one rule and one scene for each of the eight edge cases', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  for (const id of ['edge-empty', 'edge-single-three-letter', 'edge-single-four-letter', 'edge-two-digits', 'edge-four-digits', 'edge-repeated-digit', 'edge-digit-too-long', 'edge-invalid-digit']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run('79')
  for (const scene of scenes) {
    if (scene.tracePhase) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run('23')
  for (const scene of guide.stages.find(stage => stage.id === 'implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    for (const beat of beats.filter(beat => beat.step)) assert.equal(beat.step.phase, scene.tracePhase, scene.id)
  }
  const records = getLearningSteps({ scene: { id: 'record-combination', title: 'Record' }, run: current })
  assert.equal(records.filter(beat => beat.step).length, 9)
})

test('edge-case examples are authored, and the scenes describe their real answers', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.deepEqual(combinationsFor(edgeExamples.empty), [])
  assert.equal(combinationsFor(edgeExamples.threeLetter).length, 3)
  assert.equal(combinationsFor(edgeExamples.fourLetter).length, 4)
  assert.equal(combinationsFor(edgeExamples.pair).length, 9)
  assert.equal(combinationsFor(edgeExamples.repeated).length, 9)
  assert.equal(combinationsFor(edgeExamples.fullLength).length, 3 * 4 * 3 * 4)
})

test('inputs outside the rules are rejected by the parser that the scenes describe', () => {
  assert.throws(() => parseInput('23456'), /at most four/)
  assert.throws(() => parseInput('1'), /2 through 9/)
})
