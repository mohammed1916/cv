import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, phases } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const runOf = input => buildTrace(input)

test('every requirement edge case has its own scene and yields a beat', () => {
  const requirements = stage('requirements').scenes
  assert.ok(requirements.length >= 8)
  for (const scene of requirements) {
    assert.match(scene.id, /^edge-/)
    const beats = getLearningSteps({ scene, run: runOf('??:??') })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  const current = runOf('1?:2?')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the frames of the matching phase', () => {
  const current = runOf('?4:?3')
  for (const scene of stage('implementation').scenes) {
    assert.ok(phases.some(p => p.id === scene.id), scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.id)
    }
  }
  const hourTens = getLearningSteps({ scene: { id: 'hour-tens', title: 'Hour tens' }, run: current })
  assert.ok(hourTens.some(beat => beat.step?.phase === 'hour-tens'))
  const minuteTens = getLearningSteps({ scene: { id: 'minute-tens', title: 'Minute tens' }, run: runOf('23:5?') })
  assert.equal(minuteTens.length, 1)
  assert.equal(minuteTens[0].step, undefined)
})

test('authored examples produce the answers the edge scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(runOf(edgeExamples.allHidden).result, '23:59')
  assert.equal(runOf(edgeExamples.twentyPrefix).result, '23:59')
  assert.equal(runOf(edgeExamples.unitsForceTens).result, '15:59')
  assert.equal(runOf(edgeExamples.zeroHour).result, '09:59')
  assert.equal(runOf(edgeExamples.minuteUnitsFree).result, '23:57')
  assert.equal(runOf(edgeExamples.complete).result, '23:59')
  const beat = getLearningSteps({ scene: { id: 'edge-units-force-tens', title: 'Units' } })[0]
  assert.equal(beat.example.result, '15:59')
  assert.match(beat.narration, /15:59/)
})
