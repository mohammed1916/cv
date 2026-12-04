import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = p => ({ input: { p }, ...buildTrace({ p }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement edge case has its own scene and yields a beat', () => {
  const edges = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `found ${edges.length} edge scenes`)
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.threeBits) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const current = run(3)
  for (const phase of ['pairs', 'power', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, phase)
    beats.forEach((beat, index) => assert.equal(beat.step, frames[index], `${phase} beat ${index}`))
  }
})

test('one bit has no pairs, so the pairs scene explains the empty loop without a frame', () => {
  const beats = getLearningSteps({ scene: { id: 'pairs', title: 'Pairs' }, run: run(edgeExamples.oneBit) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace({ p: edgeExamples.oneBit }).result, 1)
  assert.equal(buildTrace({ p: edgeExamples.twoBits }).result, 6)
  assert.equal(buildTrace({ p: edgeExamples.threeBits }).result, 1512)
  const modulo = getLearningSteps({ scene: { id: 'edge-modulo', title: 'Modulo' }, run: null })[0].narration
  assert.ok(modulo.includes(String(buildTrace({ p: edgeExamples.fiveBits }).result)))
  const first = getLearningSteps({ scene: { id: 'edge-first-pair', title: 'Pair' }, run: null })[0].narration
  assert.ok(first.includes('= 6.'))
})

test('authored examples stay within the limit of six inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every non-walkthrough beat has two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const p of [1, 3]) {
      for (const beat of getLearningSteps({ scene, run: run(p) })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} (${count} sentences)`)
      }
    }
  }
})
