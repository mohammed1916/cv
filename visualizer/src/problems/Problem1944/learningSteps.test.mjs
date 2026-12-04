import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, sceneExample } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = heights => ({ input: { heights }, ...buildTrace({ heights }) })

test('every requirement edge case has its own scene', () => {
  const scenes = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-increasing', 'edge-decreasing', 'edge-no-right', 'edge-single', 'edge-two-people', 'edge-distinct']) {
    assert.ok(scenes.includes(id), id)
  }
  assert.ok(scenes.length >= 8, `requirements has ${scenes.length} scenes`)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.mixed) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes take their beats from the matching trace phase', () => {
  const current = run(edgeExamples.mixed)
  for (const id of ['pop', 'see', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === id), id)
  }
  const pops = getLearningSteps({ scene: { id: 'pop', title: 'pop' }, run: current })
  assert.equal(pops.length, current.frames.filter(frame => frame.phase === 'pop').length)
})

test('pop beats name the pair the trace compared', () => {
  const current = run([7, 3, 9, 1, 4])
  const pops = getLearningSteps({ scene: { id: 'pop', title: 'pop' }, run: current })
  assert.ok(pops.some(beat => beat.narration.includes('Person 2 (height 9) sees person 3')))
})

test('authored examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace({ heights: edgeExamples.mixed }).result, [2, 1, 2, 1, 0])
  assert.deepEqual(buildTrace({ heights: edgeExamples.increasing }).result, [1, 1, 1, 0])
  assert.deepEqual(buildTrace({ heights: edgeExamples.decreasing }).result, [1, 1, 1, 0])
  assert.deepEqual(buildTrace({ heights: edgeExamples.single }).result, [0])
  assert.deepEqual(buildTrace({ heights: edgeExamples.twoPeople }).result, [1, 0])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('scene examples match the narrated answers', () => {
  assert.deepEqual(sceneExample('edge-increasing').answer, [1, 1, 1, 0])
  assert.deepEqual(sceneExample('edge-no-right').answer.at(-1), 0)
  const beats = getLearningSteps({ scene: { id: 'edge-increasing', title: 'x' }, run: run(edgeExamples.increasing) })
  assert.ok(beats[0].narration.includes('1, 1, 1, 0'))
})

test('the parser rejects repeated heights, as the distinct-heights scene states', () => {
  assert.throws(() => parseInput('[3,3]'))
})
