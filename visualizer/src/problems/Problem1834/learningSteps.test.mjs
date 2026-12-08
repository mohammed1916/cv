import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { edgeExamples, edgeScenes, expectedOrder, getLearningSteps, solve, teachingRun } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement edge case has its own scene and each scene yields a beat', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 8)
  assert.deepEqual(requirements.slice().sort(), Object.keys(edgeScenes).sort())
  const run = teachingRun(edgeExamples.noPreempt)
  for (const id of requirements) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].title && beats[0].narration, id)
    assert.ok(sentences(beats[0].narration) >= 2 && sentences(beats[0].narration) <= 4, id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  const run = teachingRun(edgeExamples.allTogether)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.narration, scene.id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, `${scene.id}: ${beat.narration}`)
    }
  }
})

test('stage counts match the brief', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw one beat per matching trace frame', () => {
  const run = teachingRun(edgeExamples.idleJump)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run })
    if (scene.id.startsWith('case-')) {
      assert.equal(beats.length, 1, scene.id)
      assert.equal(beats[0].caseId, scene.id)
      continue
    }
    const matching = run.frames.filter(frame => frame.phase === scene.id)
    if (scene.id === 'start') {
      assert.equal(matching.length, 1)
      assert.equal(beats[0].step, matching[0])
      assert.equal(run.frames[0].scheduling.event, 'Ready')
      continue
    }
    assert.equal(beats.length, matching.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, matching[i])
      assert.equal(beat.step.phase, scene.id)
    })
  }
})

test('authored examples produce the answers the scenes describe', () => {
  for (const [name, order] of Object.entries(expectedOrder)) {
    assert.deepEqual(solve(edgeExamples[name]), order, name)
  }
  const run = teachingRun(edgeExamples.allTogether)
  const narration = getLearningSteps({ scene: { id: 'edge-equal-duration', title: 'Equal' }, run })[0].narration
  assert.ok(narration.includes('[1, 0, 2]'))
  const overtake = getLearningSteps({ scene: { id: 'edge-overtake', title: 'Overtake' }, run })[0].narration
  assert.ok(overtake.includes('[0, 2, 1]'))
  const unsorted = getLearningSteps({ scene: { id: 'edge-unsorted-input', title: 'Unsorted' }, run })[0].narration
  assert.ok(unsorted.includes('[1, 2, 0]'))
})

test('every traced step is an arrow of the solution flow, and every case reaches its state', async () => {
  const { FLOW, CASES } = await import('./flow.js')
  const { caseFrames } = await import('../../components/shared/caseLessons.js')
  const { teachingDefinition } = await import('./teaching.js')
  const arrows = new Set(FLOW.edges.map(edge => `${edge.from}>${edge.to}`))
  for (const tasks of [[[0, 2], [1, 1]], [[0, 1], [5, 1]], [[1, 8], [2, 2], [4, 1]], [[5, 1], [1, 1], [3, 1]]]) {
    const frames = teachingDefinition.build({ tasks }).frames
    frames.slice(1).forEach((frame, i) => assert.ok(arrows.has(`${frames[i].node}>${frame.node}`), `${frames[i].node}>${frame.node}`))
  }
  for (const item of CASES) {
    const { before, after } = caseFrames(teachingDefinition, item)
    assert.equal(after.node, item.target, item.id)
    assert.ok(arrows.has(`${before.node}>${after.node}`), item.id)
  }
})
