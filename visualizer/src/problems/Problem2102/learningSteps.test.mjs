import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = ops => ({ input: { ops }, ...buildTrace({ ops }) })

test('every requirement scene yields a narrated beat', () => {
  const requirement = stage('requirements').scenes
  const edgeScenes = requirement.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8, 'one scene per edge case')
  for (const scene of requirement) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.single) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run(edgeExamples.tieByName)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('authored edge examples are at most six and give the expected answers', () => {
  const names = Object.keys(edgeExamples)
  assert.ok(names.length <= 6)
  const expected = {
    single: ['solo'],
    tieByName: ['ann', 'bob'],
    answerShifts: ['zed', 'zed'],
    maxScore: ['max', 'min'],
    minScore: ['hi', 'low'],
    addsThenQueries: ['a', 'c', 'b'],
  }
  for (const name of names) assert.deepEqual(buildTrace({ ops: edgeExamples[name] }).result, expected[name], name)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.answerShifts)
  const phaseOf = { 'impl-start': 'start', 'impl-search': 'search', 'impl-insert': 'insert', 'impl-get': 'get', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
      else assert.match(beat.narration, /No /, id)
    }
  }
  const searches = getLearningSteps({ scene: { id: 'impl-search', title: 'Search' }, run: current })
  assert.equal(searches.length, current.frames.filter(frame => frame.phase === 'search').length)
  assert.ok(searches.length > 0)
})

test('the guide declares the required stage order and counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.deepEqual(stage('selection').scenes.map(s => s.id), ['chosen-strategy'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
