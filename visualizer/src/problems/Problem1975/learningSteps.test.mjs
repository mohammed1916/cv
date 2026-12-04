import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = matrix => ({ input: { matrix }, ...buildTrace(parseInput(JSON.stringify(matrix))) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const current = run([[3, -1, 2], [-4, 5, 0], [1, -2, 6]])

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-zero-absorbs', 'edge-even-parity', 'edge-all-nonnegative']) assert.ok(requirements.includes(id), id)
  assert.ok(requirements.length >= 8)
})

test('every requirement edge scene yields a narrated beat', () => {
  const edgeScenes = guide.stages.find(stage => stage.id === 'requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 3)
  for (const scene of edgeScenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields beats of two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    if (['scan', 'parity', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  for (const phase of ['scan', 'parity', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, phase)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i], phase)
      assert.equal(beat.step.phase, phase)
    })
  }
  assert.equal(getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: null }).length, 0)
})

test('authored examples are few, distinct and produce the answers the scenes describe', () => {
  const examples = Object.values(edgeExamples)
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(m => JSON.stringify(m))).size, examples.length)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.zeroAbsorbs))).result, 6)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.evenParity))).result, 10)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.allNonnegative))).result, 16)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.oddNoZero))).result, 9)
  const expected = { 'edge-zero-absorbs': 6, 'edge-even-parity': 10, 'edge-all-nonnegative': 16, 'req-one-negative-left': 9 }
  for (const [id, answer] of Object.entries(expected)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beat.narration.endsWith(`the answer is ${answer}.`), id)
  }
})
