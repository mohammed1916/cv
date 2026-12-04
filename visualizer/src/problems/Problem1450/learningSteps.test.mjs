import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, implementationPhases, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
// A run with both busy and idle students, so every implementation phase appears.
const current = run(parseInput('{"start":[1,5,2],"end":[4,9,3],"query":3}'))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('scene ids are unique across the guide', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('stage counts match the brief', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, Object.keys(implementationPhases).length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields at least one beat with a title and narration', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('text scenes use 2 to 4 sentences', () => {
  const implementation = new Set(stage('implementation').scenes.map(s => s.id))
  for (const scene of scenes) {
    if (implementation.has(scene.id) || scene.source) continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  for (const [id, phase] of Object.entries(implementationPhases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
    assert.equal(beats.length, current.frames.filter(f => f.phase === phase).length, id)
  }
})

test('implementation scenes fall back to one beat when the input never reaches a phase', () => {
  const allBusy = run(parseInput('{"start":[1],"end":[5],"query":3}'))
  const beats = getLearningSteps({ scene: { id: 'impl-idle', title: 'Skip' }, run: allBusy })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples produce the answers their scenes state', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(parseInput(input)).result, edgeAnswers[id], id)
  }
})

test('edge-case examples are valid and differ from each other', () => {
  const inputs = Object.values(edgeExamples)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) parseInput(input)
})
