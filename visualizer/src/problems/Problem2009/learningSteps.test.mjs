import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => buildTrace(parseInput(JSON.stringify(nums)))
const sentences = text => text.split(/[.!?]+\s/).filter(part => part.trim()).length

test('every requirement edge case has its own scene and each yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edges = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(requirements.length >= 8, 'requirements need at least 8 scenes')
  assert.equal(new Set(edges.map(scene => scene.id)).size, edges.length)
  assert.equal(edges.length, 6)
  const current = run(edgeExamples.duplicates)
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run(edgeExamples.shuffledRun) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the frames of the matching phase', () => {
  const trace = run([3, 3, 4, 4, 5, 20])
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes
  const phases = new Set(trace.frames.map(frame => frame.phase))
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run: trace })
    const expected = trace.frames.filter(frame => frame.phase === scene.id)
    assert.ok(phases.has(scene.id), `trace has phase ${scene.id}`)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
    assert.ok(beats.every(beat => sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4), scene.id)
  }
  assert.deepEqual(implementation.map(scene => scene.id), ['start', 'window', 'move', 'done'])
})

test('the walkthrough stage is sourced from the algorithm trace', () => {
  const walkthrough = guide.stages.find(stage => stage.id === 'walkthrough')
  assert.equal(walkthrough.source, 'algorithm-trace')
})

test('edge examples are authored, limited in number, and produce the answers the scenes describe', () => {
  const entries = Object.entries(edgeExamples)
  assert.ok(entries.length <= 6)
  for (const [key, nums] of entries) {
    assert.equal(buildTrace(nums).result, edgeAnswers[key], key)
    assert.ok(nums.every(v => Number.isInteger(v) && v >= 1 && v <= 100), key)
  }
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.allEqual).result, 3)
  assert.equal(buildTrace(edgeExamples.duplicates).result, 3)
  assert.equal(buildTrace(edgeExamples.wideGap).result, 4)
  assert.equal(buildTrace(edgeExamples.boundary).result, 3)
})
