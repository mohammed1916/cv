import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples, answerFor, CASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stage = id => guide.guidedTutorial.stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(scene => scene.id)
const run = text => buildTrace(parseInput(text))

test('every requirement edge-case scene yields a beat', () => {
  const edgeScenes = sceneIds('requirements').filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenes.length, guide.edgeCases.length, 'one scene per edge case')
  assert.ok(sceneIds('requirements').length >= 8)
  for (const id of edgeScenes) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beats.length >= 1, `${id} has a beat`)
    assert.ok(beats[0].narration.length > 0, `${id} has narration`)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const trace = run('xxyyzz')
  const phaseFor = { 'impl-count': 'count', 'impl-compare': 'compare', 'impl-done': 'done' }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene: { id: scene.id, title: scene.title }, run: trace })
    const frames = trace.frames.filter(frame => frame.phase === phaseFor[scene.id])
    assert.equal(beats.length, frames.length, `${scene.id} beat count`)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], `${scene.id} beat ${i} uses its frame`))
  }
})

test('authored examples produce the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [id, example] of Object.entries(CASES)) {
    if (!example.s) continue
    assert.equal(answerFor(example.s), example.answer, `${id}: ${example.s}`)
    assert.equal(run(example.s).result, example.answer, `${id} trace result`)
    assert.match(example.text, example.answer ? /true/ : /false/, `${id} text names the answer`)
  }
  assert.equal(answerFor(edgeExamples.extraOccurrence), false)
  assert.equal(answerFor(edgeExamples.oneDistinct), true)
  assert.equal(answerFor(edgeExamples.eachOnce), true)
})

test('every scene in the guide yields at least one beat', () => {
  const trace = run('mmnn')
  for (const stageDef of guide.guidedTutorial.stages) {
    for (const scene of stageDef.scenes ?? []) {
      const beats = getLearningSteps({ scene, run: trace })
      assert.ok(beats.length >= 1, `${scene.id} has a beat`)
      for (const beat of beats) assert.ok(beat.narration.length > 0)
    }
  }
})
