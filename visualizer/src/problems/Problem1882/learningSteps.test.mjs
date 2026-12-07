import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { definition } from './definition.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const requirementIds = stage('requirements').scenes.map(scene => scene.id)
const edgeIds = requirementIds.filter(id => id.startsWith('edge-'))

test('every edge case has its own requirement scene and the guide lists one per edge case', () => {
  const storyEdges = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases
  assert.equal(edgeIds.length, storyEdges.length)
  assert.deepEqual(edgeIds.slice().sort(), Object.keys(edgeScenes).sort())
  assert.ok(requirementIds.length >= 8)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of edgeIds) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
    assert.ok(beats[0].title, id)
  }
})

test('implementation beats come from the trace frames with the matching phase', () => {
  const run = definition.build({ servers: [3, 1], tasks: [4, 3, 1, 2] })
  for (const phase of ['start', 'inspect', 'update', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, phase)
    beats.forEach((beat, index) => {
      assert.equal(beat.step, frames[index], phase)
      assert.equal(beat.step.phase, phase)
      assert.ok(beat.narration.includes(frames[index].message), phase)
    })
  }
  const implementationIds = stage('implementation').scenes.map(scene => scene.id)
  assert.deepEqual(implementationIds, ['case-check', 'case-wait', 'case-rerelease', 'case-choose', 'case-assign', 'case-done', 'start', 'inspect', 'update', 'done'])
})

test('edge examples are authored, limited in number, and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [id, { example, answer, narration }] of Object.entries(edgeScenes)) {
    const run = definition.build(edgeExamples[example])
    assert.deepEqual(run.result, answer, id)
    assert.ok(narration.includes(JSON.stringify(answer)), id)
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats[0].narration, narration, id)
  }
})

test('edge examples keep the claimed behaviour (tie, idle gap, single server, simultaneous finish)', () => {
  const tie = definition.build(edgeExamples.tie).frames.find(frame => frame.scheduling?.event === 'Choose' && frame.scheduling.nextTask === 1)
  assert.deepEqual(tie.scheduling.eligible, [1, 2])
  assert.equal(definition.build(edgeExamples.idle).result.every(server => server === 1), true)
  assert.equal(definition.build(edgeExamples.single).result.length, 1)
  const simultaneous = definition.build(edgeExamples.simultaneous)
  assert.deepEqual(simultaneous.frames.filter(frame => frame.scheduling?.event === 'Choose' && frame.scheduling.time === 4).map(frame => frame.scheduling.selected), [1, 0])
})

test('each case reaches its flow state from the state before it', async () => {
  const { CASES, FLOW } = await import('./learningSteps.js')
  const { caseFrames, caseForFlowItems } = await import('../../components/shared/caseLessons.js')
  const ids = new Set(FLOW.nodes.map(node => node.id))
  const edges = new Set(FLOW.edges.map(edge => `${edge.from}>${edge.to}`))
  for (const item of CASES) {
    const { before, after } = caseFrames(definition, item)
    assert.equal(after.node, item.target, item.id)
    assert.ok(edges.has(`${before.node}>${after.node}`), item.id)
    const beats = getLearningSteps({ scene: { id: item.id, title: item.title }, run: null })
    assert.equal(beats[0].caseId, item.id)
  }
  for (const frame of definition.build({ servers: [3, 1], tasks: [4, 3, 1, 2] }).frames) assert.ok(ids.has(frame.node), frame.node)
  assert.ok(Object.keys(caseForFlowItems(definition, CASES)).length > 0)
})
