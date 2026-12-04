import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, splitGroups } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const sentences = text => text.split(/[.!?](?=\s|$)/).filter(part => part.trim()).length
const run = nums => ({ input: { nums, pivot: 5 }, ...buildTrace({ nums, pivot: 5 }) })

test('requirements stage has the rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'pivot-rule')
  for (const id of ['edge-single-value', 'edge-all-equal', 'edge-no-value-equal', 'edge-pivot-outside-range',
    'edge-all-larger', 'edge-negative-pivot', 'edge-order-kept', 'edge-input-limits']) assert.ok(ids.includes(id), id)
})

test('every requirement and teaching scene yields a narrated beat of 2 to 4 sentences', () => {
  const current = run([3, 9, 5, 1, 5])
  for (const id of ['input-output', 'expected-answer', ...stage('requirements').scenes.map(s => s.id),
    ...stage('intuition').scenes.map(s => s.id), ...stage('alternatives').scenes.map(s => s.id),
    ...stage('selection').scenes.map(s => s.id)]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${id} has ${count} sentences`)
    }
  }
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(Object.keys(edgeExamples).length <= 6, true)
  assert.deepEqual(buildTrace(edgeExamples.single).result, [4])
  assert.deepEqual(buildTrace(edgeExamples.allEqual).result, [7, 7, 7])
  assert.deepEqual(buildTrace(edgeExamples.noEqual).result, [3, 1, 9])
  assert.deepEqual(buildTrace(edgeExamples.pivotOutside).result, [8, 6, 2])
  assert.deepEqual(buildTrace(edgeExamples.negativePivot).result, [-3, -3, 0, 5])
  assert.deepEqual(buildTrace(edgeExamples.orderKept).result, [1, 1, 5, 5])
  for (const example of Object.values(edgeExamples)) {
    assert.deepEqual(splitGroups(example.nums, example.pivot).result, buildTrace(example).result)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 5, 9, 1, 5, 2])
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.ok(scan.length > 0)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const group = getLearningSteps({ scene: { id: 'group', title: 'Group' }, run: current })
  assert.ok(group.length > 0)
  assert.ok(group.every(beat => beat.step.phase === 'group'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.deepEqual(done[0].step.output, buildTrace(current.input).result)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const allBelow = run([1, 2])
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: allBelow })
  assert.equal(scan.length, 1)
  assert.equal(scan[0].step, undefined)
  assert.ok(scan[0].narration)
  const allAbove = run([8, 9])
  const group = getLearningSteps({ scene: { id: 'group', title: 'Group' }, run: allAbove })
  assert.equal(group.length, 1)
  assert.equal(group[0].step, undefined)
})
