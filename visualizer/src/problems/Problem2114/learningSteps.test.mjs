import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = sentences => ({ input: { sentences }, ...buildTrace({ sentences }) })

test('every requirement scene yields a narrated beat', () => {
  const current = run(edgeExamples.laterMax)
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  const current = run(['ab cd', 'ef'])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples are at most six and give the expected answers', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace({ sentences: edgeExamples.single }).result, 1)
  assert.equal(buildTrace({ sentences: edgeExamples.ties }).result, 2)
  assert.equal(buildTrace({ sentences: edgeExamples.laterMax }).result, 4)
  assert.equal(buildTrace({ sentences: edgeExamples.firstMax }).result, 3)
  assert.equal(buildTrace({ sentences: edgeExamples.maxLength }).result, 10)
  assert.equal(buildTrace({ sentences: edgeExamples.manySentences }).result, 1)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.laterMax)
  const expected = { 'implement-count': ['count'], 'implement-best': ['best'], 'implement-result': ['done'] }
  for (const [id, phases] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => phases.includes(beat.step?.phase)), id)
  }
  const count = getLearningSteps({ scene: { id: 'implement-count', title: 'Count' }, run: current })
  assert.equal(count.length, edgeExamples.laterMax.length)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'implement-best', title: 'Best' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
