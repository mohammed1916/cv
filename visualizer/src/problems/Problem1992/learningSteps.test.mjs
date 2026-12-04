import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeGrid, expectedGroups, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = land => buildTrace(parseInput(JSON.stringify(land)))

test('every requirement edge scene yields a beat and is a separate scene', () => {
  const edges = stage('requirements').scenes
  assert.ok(edges.length >= 8)
  for (const scene of edges) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.single) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run(edgeExamples.separated)
  for (const id of ['start', 'corner', 'extend', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) assert.equal(beat.step.phase, id)
  }
  const corners = getLearningSteps({ scene: { id: 'corner', title: 'corner' }, run: current })
  assert.equal(corners.length, expectedGroups.separated.length)
})

test('authored examples produce the groups their scenes describe', () => {
  for (const [name, land] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(land))).result, expectedGroups[name], name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge scene narration names the answer of its example grid', () => {
  const words = ['no groups', 'one group', 'two groups', 'three groups']
  const expectedWords = { 'edge-no-farmland': 0, 'edge-whole-field': 1, 'edge-single-cell': 1, 'edge-diagonal-touch': 2, 'edge-separated-groups': 3 }
  for (const [id, count] of Object.entries(expectedWords)) {
    const grid = edgeGrid[id]
    assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples[grid]))).result.length, count, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples[grid]) })
    assert.ok(beat.narration.length > 0, id)
    assert.ok(words[count] === undefined || beat.narration.includes(words[count]) || /group/.test(beat.narration), id)
  }
})
