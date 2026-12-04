import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sample = run(parseInput('{"nums":[1,3,1,4,1,4,1,3,1,3],"key":1}'))

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edgeIds = requirements.map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.equal(edgeIds.length, 8)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('non-trace scenes yield a narrated beat for the current run', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples give the answers the scenes describe', () => {
  const expected = { finalKey: 7, consecutiveKeys: 4, pairOnly: 0, zeroFollower: 0, farOccurrence: 9, leaderChanges: 3 }
  for (const [name, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(input).result, expected[name], name)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const scan = getLearningSteps({ scene: { id: 'scan-pairs', title: 'Scan' }, run: sample })
  assert.ok(scan.length >= 1 && scan.every(beat => beat.step.phase === 'start'))
  const count = getLearningSteps({ scene: { id: 'count-follower', title: 'Count' }, run: sample })
  assert.ok(count.length >= 1 && count.every(beat => beat.step.phase === 'count'))
  const done = getLearningSteps({ scene: { id: 'return-answer', title: 'Return' }, run: sample })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scenes fall back to text when no frame matches', () => {
  const noFollower = run(parseInput('{"nums":[2,2],"key":2}'))
  const beats = getLearningSteps({ scene: { id: 'count-follower', title: 'Count' }, run: { frames: noFollower.frames.filter(f => f.phase !== 'count') } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
