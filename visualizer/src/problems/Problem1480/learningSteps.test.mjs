import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const current = buildTrace([3, -1, 4, 1, -5, 9])
const EDGE_IDS = ['edge-single-value', 'edge-empty-rejected', 'edge-all-zeros', 'edge-negative-prefix',
  'edge-return-to-zero', 'edge-repeated-values', 'edge-value-extremes', 'edge-maximum-length']
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('requirements stage has at least eight scenes, each edge case with its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  for (const id of EDGE_IDS) assert.ok(requirements.includes(id), id)
  assert.equal(new Set(requirements).size, requirements.length)
})

test('stage counts meet the brief', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes?.length ?? 0
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.ok(count('implementation') >= 4)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('every scene yields at least one narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('text scenes narrate in two to four full sentences', () => {
  for (const scene of scenes) {
    if (scene.id.startsWith('impl-') || scene.source) continue
    const [beat] = getLearningSteps({ scene, run: current })
    const n = sentences(beat.narration)
    assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const phaseOf = { 'impl-start': 'start', 'impl-accumulate': 'accumulate', 'impl-store': 'store', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
})

test('edge examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace(edgeExamples['edge-single-value']).result, [7])
  assert.deepEqual(buildTrace(edgeExamples['edge-all-zeros']).result, [0, 0, 0, 0])
  assert.deepEqual(buildTrace(edgeExamples['edge-negative-prefix']).result, [2, -3, -2, 2])
  assert.deepEqual(buildTrace(edgeExamples['edge-return-to-zero']).result, [3, 0, 3, 0])
  assert.deepEqual(buildTrace(edgeExamples['edge-repeated-values']).result, [5, 10, 15, 20])
  assert.deepEqual(buildTrace(edgeExamples['edge-value-extremes']).result, [1000, 2000, 1000, 0, 1000])
  assert.equal(buildTrace(edgeExamples['edge-maximum-length']).result.at(-1), 200000)
  assert.deepEqual(buildTrace(edgeExamples['output-length']).result, [4, 5, 3])
  assert.throws(() => parseInput('[]'), /1 to 200/)
})

test('edge narrations state the answers from the fixed examples', () => {
  const narrate = id => getLearningSteps({ scene: { id, title: id }, run: current })[0].narration
  assert.ok(narrate('edge-negative-prefix').includes('[2,-3,-2,2]'))
  assert.ok(narrate('edge-return-to-zero').includes('[3,0,3,0]'))
  assert.ok(narrate('edge-maximum-length').includes('200000'))
})
