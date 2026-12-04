import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const current = { s: 'catdog', words: ['cat', 'dog', 'bird'] }
const run = { input: current, ...buildTrace(current) }

test('every requirement edge case has its own scene with an authored example', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  assert.deepEqual(requirements.slice().sort(), Object.keys(edgeScenes).sort())
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of Object.keys(edgeScenes)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every scene yields a narrated beat for the current run', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const build = getLearningSteps({ scene: { id: 'build', title: 'Build' }, run })
  assert.deepEqual(build.map(beat => beat.step), run.frames.filter(frame => frame.phase === 'build'))
  assert.ok(build.every(beat => beat.step.phase === 'build'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run })
  assert.deepEqual(done.map(beat => beat.step), run.frames.filter(frame => frame.phase === 'done'))
  assert.equal(done.length, 1)
})

test('each edge example produces the answer its scene describes', () => {
  for (const [id, { example, answer }] of Object.entries(edgeScenes)) {
    const trace = buildTrace(edgeExamples[example])
    assert.equal(trace.result, answer, `${id} uses ${example}`)
    const done = getLearningSteps({ scene: { id, title: id }, run: trace })
    assert.equal(done.length, 1, id)
  }
})

test('expected-answer scene reports the current run result', () => {
  const [beat] = getLearningSteps({ scene: { id: 'expected-answer', title: 'Expected' }, run })
  assert.ok(beat.narration.includes(run.result ? 'true' : 'false'))
})
