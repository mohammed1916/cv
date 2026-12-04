import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeExampleFor, getLearningSteps, solveExample } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ nums: ['3', '10', '3', '7'], k: 2 })

test('every requirement edge case has its own scene, with at least eight scenes', () => {
  const requirements = stage('requirements').scenes.map(s => s.id)
  assert.ok(requirements.length >= 8)
  for (const id of Object.keys(edgeExampleFor)) assert.ok(requirements.includes(id), id)
  assert.ok(requirements.includes('edge-leading-zero'))
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('non-implementation scenes yield two to four sentences per beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || ['start', 'sort', 'pick', 'done'].includes(scene.id)) continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences}`)
    }
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  for (const id of ['start', 'sort', 'pick', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i])
      assert.equal(beat.step.phase, id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${id}: ${sentences}`)
    })
  }
  assert.deepEqual(getLearningSteps({ scene: { id: 'start', title: 'Start' } }), [])
})

test('implementation scene ids match the trace phases', () => {
  const phaseIds = [...new Set(current.frames.map(frame => frame.phase))]
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), phaseIds)
})

test('edge-case examples produce the answers the scenes describe', () => {
  const expected = {
    single: '42',
    zero: '0',
    large: '10000000000000000000',
    lengthBeatsDigits: '813',
    smallest: '18',
    duplicates: '64',
  }
  assert.equal(Object.keys(edgeExamples).length <= 6, true)
  for (const [key, answer] of Object.entries(expected)) {
    assert.equal(solveExample(edgeExamples[key]).answer, answer, key)
    assert.equal(buildTrace(edgeExamples[key]).result, answer, key)
  }
  for (const [sceneId, key] of Object.entries(edgeExampleFor)) {
    const narration = getLearningSteps({ scene: { id: sceneId, title: sceneId } })[0].narration
    assert.ok(narration.includes(expected[key]), sceneId)
  }
})

test('the leading-zero edge case is rejected by the input check', () => {
  assert.throws(() => parseInput(JSON.stringify({ nums: ['07'], k: 1 })))
})
