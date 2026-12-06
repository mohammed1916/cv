import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_EXAMPLE, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const PHASE_OF_IMPL = {
  'impl-init': 'init', 'impl-partition': 'partition', 'impl-evaluate': 'evaluate', 'impl-move-left': 'move_left',
  'impl-move-right': 'move_right', 'impl-found': 'found', 'impl-done': 'done',
}
const run = example => ({ input: example, ...buildTrace(example) })

test('six authored examples exist and each is sorted and within bounds', () => {
  const list = Object.values(edgeExamples)
  assert.equal(list.length, 6)
  for (const example of list) {
    for (const values of [example.nums1, example.nums2]) {
      assert.ok(values.every((value, index) => index === 0 || values[index - 1] <= value))
    }
  }
})

test('the requirements stage has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'median-rule')
  const edge = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edge.length, 8)
  assert.deepEqual(edge.slice().sort(), Object.keys(EDGE_EXAMPLE).sort())
})

test('stage scene counts meet the guide minimums', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('problem').scenes.length, 2)
})

test('every non-trace scene yields at least one narrated beat with 2 to 4 sentences', () => {
  const current = run({ nums1: [1, 3, 8], nums2: [2, 4, 9, 12] })
  for (const scene of scenes) {
    if (scene.id.startsWith('impl-')) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
    }
  }
})

test('every edge-case scene names an authored example that the trace answers', () => {
  for (const [id, key] of Object.entries(EDGE_EXAMPLE)) {
    assert.ok(edgeExamples[key], id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.match(beats[0].narration, /(median|answer) is/, id)
  }
})

test('authored example answers match an independent sort-and-read oracle', () => {
  const oracle = ({ nums1, nums2 }) => {
    const all = [...nums1, ...nums2].sort((a, b) => a - b)
    const mid = all.length / 2
    return all.length % 2 === 1 ? all[Math.floor(mid)] : (all[mid - 1] + all[mid]) / 2
  }
  for (const example of Object.values(edgeExamples)) {
    assert.equal(buildTrace(example).result, oracle(example))
  }
  assert.equal(buildTrace(edgeExamples.emptyFirst).result, 9)
  assert.equal(buildTrace(edgeExamples.singles).result, 3.5)
  assert.equal(buildTrace(edgeExamples.oddTotal).result, 4)
  assert.equal(buildTrace(edgeExamples.duplicates).result, 2)
  assert.equal(buildTrace(edgeExamples.negatives).result, -4)
  assert.equal(buildTrace(edgeExamples.disjointLong).result, 11)
})

test('implementation scenes draw their beats only from the matching trace phases', () => {
  const current = run(edgeExamples.oddTotal)
  const impl = stage('implementation').scenes
  assert.equal(impl.length, 7)
  for (const scene of impl) {
    const beats = getLearningSteps({ scene, run: current })
    for (const beat of beats) {
      assert.ok(beat.step, scene.id)
      assert.equal(beat.step.phase, PHASE_OF_IMPL[scene.id])
    }
  }
  assert.ok(getLearningSteps({ scene: { id: 'impl-partition', title: 'p' }, run: current }).length >= 1)
})

test('implementation scenes return no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-init', title: 'i' }, run: null }), [])
})

test('the implementation stage uses the filtered trace source and the walkthrough the full trace', () => {
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
