import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, TEXT, STEP_PHASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const sampleRun = buildTrace({ nums: [4, 5, 6, 1, 2, 3], n: 3 })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('the guided stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene exists in the guide', () => {
  const ids = new Set(stage('requirements').scenes.map(scene => scene.id))
  assert.ok(stage('requirements').scenes.length >= 8)
  for (const id of Object.keys(EDGE_CASES)) assert.ok(ids.has(id), id)
})

test('stage scene counts meet the contract', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('implementation').scenes.length, 4)
})

test('every scene in the guide yields at least one beat', () => {
  for (const item of guide.stages) {
    for (const scene of item.scenes ?? []) {
      assert.ok(getLearningSteps({ scene, run: sampleRun }).length >= 1, scene.id)
    }
  }
})

test('every text scene narrates in two to four full sentences', () => {
  for (const item of guide.stages) {
    for (const scene of item.scenes ?? []) {
      if (STEP_PHASES[scene.id]) continue
      const beats = getLearningSteps({ scene, run: sampleRun })
      for (const beat of beats) {
        const count = sentences(beat.narration).length
        assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
      }
    }
  }
})

test('every text scene in the guide has its narration in TEXT', () => {
  for (const item of guide.stages) {
    for (const scene of item.scenes ?? []) {
      if (STEP_PHASES[scene.id]) continue
      assert.ok(TEXT[scene.id], scene.id)
    }
  }
})

test('edge examples give the answers the scenes state', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    const result = buildTrace(edge.input).result
    assert.deepEqual(result, edge.answer, id)
    if (edge.answer.length <= 8) {
      assert.ok(TEXT[id].includes(`[${edge.answer.join(', ')}]`), `${id} narration states the answer`)
    }
  }
})

test('implementation beats come from the matching trace phases', () => {
  const run = buildTrace({ nums: [4, 5, 6, 1, 2, 3], n: 3 })
  for (const [id, phases] of Object.entries(STEP_PHASES)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(frame => phases.includes(frame.phase))
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => {
      assert.ok(phases.includes(beat.step.phase), id)
      assert.equal(beat.step, expected[i], id)
    })
  }
})

test('the implementation scenes together cover every trace frame once', () => {
  const run = buildTrace({ nums: [4, 5, 6, 1, 2, 3], n: 3 })
  const covered = Object.keys(STEP_PHASES).flatMap(id => getLearningSteps({ scene: { id, title: id }, run }).map(beat => beat.step))
  assert.equal(covered.length, run.frames.length)
})
