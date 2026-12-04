import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenes = stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ ...scene, stage: stage.id })))

const runFor = s => buildTrace({ s })

test('every authored scene yields at least one beat with narration', () => {
  for (const example of ['mnopqmrs', 'quartz']) {
    const run = runFor(example)
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat for ${example}`)
      for (const beat of beats) assert.ok(beat.narration.length > 20, scene.id)
    }
  }
})

test('stage counts match the brief', () => {
  const count = id => stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('scene ids are unique and edge scenes exist', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
  const requirementIds = stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const edge of ['no-repeat-edge', 'adjacent-endpoints-edge', 'whole-interior-edge']) {
    assert.ok(requirementIds.includes(edge), edge)
  }
  assert.equal(EDGE_EXAMPLES.noRepeat.s, 'quartz')
  assert.equal(buildTrace(EDGE_EXAMPLES.noRepeat).result, -1)
  assert.equal(buildTrace(EDGE_EXAMPLES.adjacentEndpoints).result, 0)
  assert.equal(buildTrace(EDGE_EXAMPLES.wholeInterior).result, 3)
})

test('implementation beats filter the matching trace phase', () => {
  const run = runFor('zabzcdcyz')
  const expected = { 'impl-start': 'start', 'impl-first': 'first', 'impl-gap': 'gap', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frameCount = run.frames.filter(frame => frame.phase === phase).length
    assert.equal(beats.length, frameCount, id)
    for (const beat of beats) assert.equal(beat.step.phase, phase, id)
  }
})

test('implementation beat without a matching frame explains the absence', () => {
  const run = runFor('quartz')
  const beats = getLearningSteps({ scene: { id: 'impl-gap', title: 'gap' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.match(beats[0].narration, /does not happen/)
})

test('scene without a run still yields a beat', () => {
  const beats = getLearningSteps({ scene: { id: 'question', title: 'Q' }, run: null })
  assert.equal(beats.length, 1)
})
