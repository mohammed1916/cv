import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, reachableTotals } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const sceneIds = id => (stage(id).scenes ?? []).map(scene => scene.id)
const run = example => ({ input: example, ...buildTrace(example) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('story guide has the required stage sizes', () => {
  assert.equal(sceneIds('problem').length, 2)
  assert.ok(sceneIds('requirements').length >= 8)
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge case has its own scene that yields a beat', () => {
  const edges = sceneIds('requirements').filter(id => id.startsWith('edge-'))
  assert.deepEqual(edges, ['edge-all-above', 'edge-all-below', 'edge-duplicate-values'])
  const current = run(edgeExamples.duplicates)
  for (const id of edges) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('implementation beats come from the frames of the matching trace phase', () => {
  const current = run({ mat: [[1, 2], [3, 4]], target: 5 })
  const implementation = sceneIds('implementation')
  assert.deepEqual(implementation, ['start', 'row', 'closest', 'done'])
  for (const id of implementation) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k], id))
  }
})

test('row scene yields one beat per row of the input', () => {
  const current = run({ mat: [[5, 6], [7], [1, 2]], target: 20 })
  assert.equal(getLearningSteps({ scene: { id: 'row', title: 'Add each row' }, run: current }).length, 3)
})

test('authored edge examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.allAbove).result, 9)
  assert.equal(buildTrace(edgeExamples.allBelow).result, 47)
  assert.equal(buildTrace(edgeExamples.duplicates).result, 3)
  assert.equal(buildTrace(edgeExamples.exact).result, 0)
  assert.deepEqual(reachableTotals(edgeExamples.allAbove.mat), [12, 13])
  assert.deepEqual(reachableTotals(edgeExamples.duplicates.mat), [7])
  const above = getLearningSteps({ scene: { id: 'edge-all-above', title: 'a' }, run: run(edgeExamples.allAbove) })[0].narration
  assert.ok(above.includes('is 9'))
  const duplicate = getLearningSteps({ scene: { id: 'edge-duplicate-values', title: 'd' }, run: run(edgeExamples.duplicates) })[0].narration
  assert.ok(duplicate.includes('6 possible selections') && duplicate.includes('the answer 3'))
})

test('no more than six authored examples', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every narrated beat is two to four sentences', () => {
  const current = run({ mat: [[2, 2], [3, 1], [4]], target: 6 })
  for (const scene of guide.stages.flatMap(item => item.scenes ?? [])) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})
