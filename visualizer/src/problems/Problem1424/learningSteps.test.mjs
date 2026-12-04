import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)
const mainRun = buildTrace([[1, 2, 3], [4, 5], [6]])

test('the requirements stage has at least eight edge scenes, each with a fixed input', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  for (const id of ids) assert.ok(EDGE_CASES[id], `missing edge scene ${id}`)
})

test('every edge example gives the answer its scene states', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    assert.deepEqual(buildTrace(edge.input).result, edge.answer, id)
    assert.ok(edge.narration.includes(`The answer is ${edge.answerText}.`), id)
  }
})

test('every scene in every stage yields at least one beat', () => {
  for (const s of guide.stages) {
    for (const scene of s.scenes ?? []) {
      const beats = getLearningSteps({ scene, run: mainRun })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(b => b.narration && b.title), scene.id)
    }
  }
})

test('stage counts meet the brief', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('text narration is two to four full sentences', () => {
  const textScenes = ['problem', 'requirements', 'intuition', 'alternatives', 'selection']
    .flatMap(id => stage(id).scenes)
  for (const scene of textScenes) {
    for (const beat of getLearningSteps({ scene, run: mainRun })) {
      const count = sentences(beat.narration).length
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const map = { 'place-values': 'bucket', 'next-diagonal': 'order', 'read-diagonal': 'emit', finish: 'result' }
  for (const [id, phase] of Object.entries(map)) {
    const scene = stage('implementation').scenes.find(s => s.id === id)
    const beats = getLearningSteps({ scene, run: mainRun })
    const expected = mainRun.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => {
      assert.equal(beat.step.phase, phase, id)
      assert.equal(beat.step, expected[k], id)
    })
  }
})
