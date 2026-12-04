import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const stage = id => guide.stages.find(s => s.id === id)

test('every requirement edge case has its own scene that yields a beat', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  for (const id of requirements) {
    assert.ok(EDGE_SCENES[id], `${id} has no edge example`)
    const beats = getLearningSteps({ scene: { id, title: id } })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('edge scene narration is two to four sentences', () => {
  for (const [id, { text }] of Object.entries(EDGE_SCENES)) {
    const sentences = text.split(/(?<=\.)\s+/).length
    assert.ok(sentences >= 2 && sentences <= 4, `${id}: ${sentences}`)
  }
})

test('every scene yields at least one narrated beat for the current run', () => {
  const current = buildTrace([9, 4, 6])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene: { id: scene.id, title: scene.title }, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = buildTrace([9, 4, 6])
  for (const id of ['start', 'factor', 'check', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => {
      assert.equal(beat.step, frames[k])
      assert.equal(beat.step.phase, id)
    })
  }
  assert.equal(getLearningSteps({ scene: { id: 'check', title: 'check' }, run: current }).length, 3)
})

test('the teaching examples produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [id, { example, answer, text }] of Object.entries(EDGE_SCENES)) {
    assert.equal(buildTrace(edgeExamples[example]).result, answer, id)
    assert.ok(text.endsWith(answer ? 'The answer is true.' : 'The answer is false.'), id)
  }
})
