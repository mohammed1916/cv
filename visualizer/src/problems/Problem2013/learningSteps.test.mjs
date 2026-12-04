import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, EDGE } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = ops => ({ input: ops, ...buildTrace(ops) })
const current = run(edgeExamples.duplicates)

test('every requirement edge case has its own scene, and every scene yields a beat', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 8)
  for (const id of Object.keys(EDGE)) assert.ok(requirements.includes(id), id)
  for (const id of requirements) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.narration.split(/[.!?]\s/).length <= 4), id)
  }
})

test('every guided scene outside the trace yields a narrated beat', () => {
  for (const { id } of [...stage('problem').scenes, ...stage('intuition').scenes, ...stage('alternatives').scenes, ...stage('selection').scenes]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.title && beat.narration), id)
  }
})

test('implementation scenes take their beats from the trace frames of the matching phase', () => {
  const ids = stage('implementation').scenes.map(scene => scene.id)
  assert.deepEqual(ids, ['start', 'add', 'count', 'done'])
  for (const id of ids) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], id))
  }
})

test('authored edge examples produce the answers their scenes describe', () => {
  for (const [id, { example, answer }] of Object.entries(EDGE)) {
    assert.deepEqual(buildTrace(edgeExamples[example]).result, answer, id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples[example]) })
    assert.ok(beats[0].narration.includes(`The answer is ${answer[0]}.`), id)
  }
})

test('edge examples are authored and at most six', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
