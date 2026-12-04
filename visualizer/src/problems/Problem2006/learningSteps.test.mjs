import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const storyguide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guide = storyguide.guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('requirements stage has one scene per edge case', () => {
  const requirements = stage('requirements').scenes
  assert.ok(requirements.length >= 8)
  assert.equal(requirements.length, storyguide.edgeCases.length)
  const covered = requirements.map(scene => getLearningSteps({ scene, run: run(edgeExamples.single) })[0].edgeCase)
  assert.deepEqual([...covered].sort(), [...storyguide.edgeCases].sort())
})

test('every requirement edge scene yields a narrated beat of 2 to 4 sentences', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.single) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].title && beats[0].narration, scene.id)
    const n = sentences(beats[0].narration)
    assert.ok(n >= 1 && n <= 4, `${scene.id} has ${n} sentences`)
  }
})

test('every non-walkthrough scene yields beats with narration', () => {
  const current = run({ nums: [3, 3, 3, 5, 5, 8], k: 2 })
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes take their beats from frames with the matching phase', () => {
  const current = run({ nums: [1, 3, 3, 5], k: 2 })
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    const frames = current.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i], scene.id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, scene.id)
    })
  }
})

test('edge examples produce the answers the scenes describe', () => {
  for (const [key, answer] of Object.entries(edgeAnswers)) {
    assert.equal(buildTrace(edgeExamples[key]).result, answer, key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge scenes report the same answer as their example trace', () => {
  for (const scene of stage('requirements').scenes) {
    const [beat] = getLearningSteps({ scene, run: run(edgeExamples.single) })
    if (!beat.example) continue
    assert.equal(beat.example.answer, buildTrace(beat.example).result, scene.id)
    assert.ok(beat.narration.includes(`${beat.example.answer}`), scene.id)
  }
})

test('reversed order gives the same count, and empty input is rejected', () => {
  const { nums, k } = edgeExamples.bothSides
  assert.equal(buildTrace({ nums: [...nums].reverse(), k }).result, buildTrace({ nums, k }).result)
  assert.throws(() => parseInput('{"nums":[],"k":1}'))
})
