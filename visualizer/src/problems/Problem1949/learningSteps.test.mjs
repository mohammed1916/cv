import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeSceneExample, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = friendship => ({ input: { friendship }, ...buildTrace({ friendship }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const requirementEdges = guide.stages.find(stage => stage.id === 'requirements').scenes.map(s => s.id).filter(id => id.startsWith('edge-'))

test('every requirement edge case has its own scene that yields a beat', () => {
  assert.ok(requirementEdges.length >= 8)
  for (const id of requirementEdges) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples.boundary) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.cliqueFive)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  const current = run(edgeExamples.boundary)
  for (const id of ['source', 'join', 'group', 'order']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    assert.ok(beats.every((beat, i) => beat.step === frames[i]), id)
  }
})

test('authored examples are valid inputs and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const expected = {
    boundary: [[1, 2, 3]],
    twoCommon: [],
    nonFriendCommon: [],
    lonePair: [],
    cliqueFour: [],
    cliqueFive: [[1, 2, 3], [1, 3, 3], [1, 4, 3], [1, 5, 3], [2, 3, 3], [2, 4, 3], [2, 5, 3], [3, 4, 3], [3, 5, 3], [4, 5, 3]],
  }
  for (const [key, answer] of Object.entries(expected)) {
    assert.deepEqual(buildTrace({ friendship: edgeExamples[key] }).result, answer, key)
    assert.doesNotThrow(() => parseInput(JSON.stringify({ friendship: edgeExamples[key] })), key)
  }
  const kept = id => getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples.boundary) })[0].narration
  assert.match(kept('edge-boundary'), /kept/)
  assert.match(kept('edge-two-common'), /empty/)
  assert.match(kept('edge-non-friend'), /empty/)
  assert.match(kept('edge-clique-five'), /ten friendships are kept/)
  for (const [scene, key] of Object.entries(edgeSceneExample)) {
    if (key) assert.ok(edgeExamples[key], scene)
  }
})

test('empty friendship list is rejected, matching the edge-empty scene', () => {
  assert.throws(() => parseInput(JSON.stringify({ friendship: [] })))
  assert.equal(edgeSceneExample['edge-empty'], null)
})
