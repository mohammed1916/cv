import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

const EDGE_SCENES = ['edge-single-value', 'edge-two-values', 'edge-three-values', 'edge-odd-length', 'edge-negative-zero', 'edge-sorted-input', 'edge-duplicates', 'edge-empty']

test('every requirement edge case has its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of EDGE_SCENES) assert.ok(requirements.includes(id), id)
  assert.equal(new Set(requirements).size, requirements.length)
  assert.ok(requirements.length >= 8)
})

test('every non-trace scene yields a narrated beat with 2 to 4 sentences', () => {
  const current = run([3, 8, 1, 6, 2])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const current = run([3, 8, 1, 6, 2])
  for (const id of ['split', 'weave', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.ok(frames.length >= 1, id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k], id))
  }
})

test('the walkthrough stage is backed by the algorithm trace', () => {
  const walkthrough = guide.stages.find(stage => stage.id === 'walkthrough')
  assert.equal(walkthrough.source, 'algorithm-trace')
})

test('edge-case examples produce the arrangements the scenes describe', () => {
  for (const [key, input] of Object.entries(edgeExamples)) {
    const trace = buildTrace({ nums: input })
    assert.deepEqual(trace.result, edgeAnswers[key], key)
    const sortedOriginal = [...input].sort((a, b) => a - b).join()
    assert.equal([...trace.result].sort((a, b) => a - b).join(), sortedOriginal, `${key} is a permutation`)
    for (let i = 1; i < trace.result.length - 1; i++) {
      assert.notEqual((trace.result[i - 1] + trace.result[i + 1]) / 2, trace.result[i], `${key} position ${i}`)
    }
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('the duplicate and empty edge scenes correspond to parser rejections', () => {
  assert.throws(() => parseInput('[2,2]'))
  assert.throws(() => parseInput('[]'))
})
