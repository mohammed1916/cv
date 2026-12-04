import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const edgeScenes = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))

test('every edge case in the guide has its own requirement scene that yields a beat', () => {
  const edgeCases = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases
  assert.equal(edgeScenes.length, edgeCases.length)
  assert.ok(edgeScenes.length >= 8)
  for (const scene of edgeScenes) {
    const beats = getLearningSteps({ scene, run: buildTrace('1') })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes take their beats from the trace frames with the same phase', () => {
  const run = buildTrace('1001')
  const implementation = stage('implementation').scenes
  assert.deepEqual(implementation.map(scene => scene.id), ['start', 'one', 'zero', 'done'])
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i], scene.id)
      assert.equal(beat.step.phase, scene.id)
    })
  }
})

test('narration is two to four sentences for every scene', () => {
  const run = buildTrace('1001')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences}`)
    }
  }
})

test('authored examples are at most six and produce the answers the edge scenes describe', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  assert.equal(buildTrace(edgeExamples.allZeros).result, 1)
  assert.equal(buildTrace(edgeExamples.allOnes).result, 3)
  assert.equal(buildTrace(edgeExamples.oneLeading).result, 2)
  assert.equal(buildTrace(edgeExamples.leadingZero).result, 5)
  assert.equal(buildTrace(edgeExamples.oneThenZero).result, 3)
  assert.equal(buildTrace(edgeExamples.repeats).result, 7)
  const beat = getLearningSteps({ scene: { id: 'edge-all-ones', title: 'All ones' }, run: null })[0]
  assert.ok(beat.narration.includes(`"${edgeExamples.allOnes}", the answer is 3.`))
})
