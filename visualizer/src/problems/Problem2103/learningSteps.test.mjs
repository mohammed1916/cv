import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_EXAMPLE, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = rings => ({ input: { rings }, ...buildTrace({ rings }) })

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('colour-rule'))
  for (const id of Object.keys(EDGE_EXAMPLE)) assert.ok(requirements.includes(id), id)
  assert.ok(requirements.includes('edge-empty'))
})

test('every requirement scene yields a narrated beat', () => {
  const current = run('R1G1B1R2G2B2R3G3')
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene in the guide yields narrated beats, except the trace walkthrough', () => {
  const current = run('R1G1B1R2G2B2R3G3')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the answers their scenes describe', () => {
  assert.equal(buildTrace({ rings: edgeExamples.single }).result, 0)
  assert.equal(buildTrace({ rings: edgeExamples.repeated }).result, 0)
  assert.equal(buildTrace({ rings: edgeExamples.anyOrder }).result, 1)
  assert.equal(buildTrace({ rings: edgeExamples.boundary }).result, 2)
  assert.equal(buildTrace({ rings: edgeExamples.apart }).result, 0)
  assert.equal(buildTrace({ rings: edgeExamples.mixed }).result, 2)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('the empty input is rejected by the parser rather than traced', () => {
  assert.throws(() => parseInput(''))
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('R1G1B1R2G2B2R3G3')
  const phases = { 'init-rods': 'start', 'place-rings': 'place', 'count-full-rods': 'count', 'return-answer': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, index) => {
      assert.equal(beat.step, expected[index], id)
      assert.ok(beat.narration.includes(expected[index].message), id)
    })
  }
  const placed = getLearningSteps({ scene: { id: 'place-rings', title: 'Place' }, run: current })
  assert.equal(placed.length, 8)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'init-rods', title: 'Init' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
