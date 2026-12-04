import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_CASES, edgeInput, answerFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const current = { input: edgeExamples.allOccupied, ...buildTrace(edgeExamples.allOccupied) }

test('every requirement edge case is its own scene and every edge scene yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edgeScenes = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 8, `found ${edgeScenes.length} edge scenes`)
  assert.deepEqual(edgeScenes, EDGE_CASES.map(edge => edge.id))
  for (const id of edgeScenes) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every scene yields narrated beats with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const replay = getLearningSteps({ scene: { id: 'replay', title: 'Replay' }, run: current })
  const replayFrames = current.frames.filter(frame => frame.phase === 'replay')
  assert.equal(replay.length, replayFrames.length)
  assert.ok(replay.every((beat, i) => beat.step === replayFrames[i]))
  assert.ok(replay.every(beat => beat.step.phase === 'replay'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.result, current.result)
})

test('the authored examples produce the answers their edge scenes describe', () => {
  for (const edge of EDGE_CASES) {
    assert.equal(answerFor(edgeInput(edge)), edge.answer, edge.id)
  }
})

test('examples are authored, limited in number and valid for the parser', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  for (const input of inputs) {
    assert.ok(input.times.length >= 2 && input.times.length <= 8)
    assert.ok(input.times.every(([a, l]) => a >= 1 && l > a && l <= 30))
    assert.ok(input.targetFriend >= 0 && input.targetFriend < input.times.length)
  }
})
