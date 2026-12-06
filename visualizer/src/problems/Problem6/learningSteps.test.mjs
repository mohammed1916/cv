import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = (s, numRows) => ({ input: { s, numRows }, ...buildTrace({ s, numRows }) })
const sentences = text => (text.match(/[.!?](\s|$)/g) ?? []).length

test('stage scene counts match the guided-learning contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 6)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('there are six distinct authored examples that parse as valid input', () => {
  assert.equal(edgeExamples.length, 6)
  assert.equal(new Set(edgeExamples.map(item => item.id)).size, 6)
  for (const example of edgeExamples) {
    const parsed = parseInput(`${example.s}\n${example.numRows}`)
    assert.deepEqual(parsed, { s: example.s, numRows: example.numRows })
  }
})

test('edge examples produce the readings their scenes describe', () => {
  const byId = Object.fromEntries(edgeExamples.map(item => [item.id, item]))
  assert.equal(buildTrace(byId['one-row']).result, 'RIVERBED')
  assert.equal(buildTrace(byId['short-input']).result, 'Q')
  assert.equal(buildTrace(byId['rows-equal']).result, 'LIGHT')
  assert.equal(buildTrace(byId['two-rows']).result, 'NRHIDOTWN')
  assert.equal(buildTrace(byId.punctuation).result, 'ace,.,.bd')
  assert.equal(buildTrace(byId['four-rows']).result, 'AGBFHLCEIKDJ')
})

test('every scene yields at least one narrated beat for the current run', () => {
  const current = run('LANTERNSBESIDE', 4)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration for authored scenes is two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source) continue
    for (const beat of getLearningSteps({ scene, run: run('ABCDEFGHIJKL', 4) })) {
      if (beat.step) continue
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run('LANTERN', 3)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.phase, scene.id)
    }
  }
  const place = getLearningSteps({ scene: { id: 'impl-place', title: 'Place' }, run: current })
  assert.equal(place.length, 7)
  assert.ok(place.every(beat => beat.step.phase === 'place'))
})

test('impl-early-return narrates only when the early-return frame exists', () => {
  const early = getLearningSteps({ scene: { id: 'impl-early-return', title: 'Return early' }, run: run('RIVERBED', 1) })
  assert.ok(early.every(beat => beat.step?.phase === 'early_return' || beat.step === undefined))
  assert.ok(early.length >= 1)
  const normal = getLearningSteps({ scene: { id: 'impl-early-return', title: 'Return early' }, run: run('LANTERN', 3) })
  assert.equal(normal.length, 1)
  assert.equal(normal[0].step, undefined)
})

test('implementation scenes return no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-setup', title: 'Setup' }, run: null }), [])
})
