import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, PHASE_SCENES, getLearningSteps, answerOf } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(item => item.id === id)
const sceneIds = id => (stage(id)?.scenes ?? []).map(scene => scene.id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runs = ['1011', '0000', '111', '1010101'].map(input => buildTrace(parseInput(input)))

test('the guided stages appear in the required order', () => {
  assert.deepEqual(stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene exists in the story guide and yields narration', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8)
  for (const edge of EDGE_CASES) assert.ok(ids.includes(edge.id), edge.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('stage scene counts meet the brief', () => {
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
  assert.equal(sceneIds('implementation').length, Object.keys(PHASE_SCENES).length)
})

test('every scene yields at least one beat for several runs', () => {
  for (const { stage: id } of [{ stage: 'problem' }, { stage: 'requirements' }, { stage: 'intuition' }, { stage: 'alternatives' }, { stage: 'selection' }, { stage: 'implementation' }]) {
    for (const scene of stage(id).scenes) for (const run of runs) {
      assert.ok(getLearningSteps({ scene, run }).length >= 1, `${scene.id} on ${run.input.s}`)
    }
  }
})

test('implementation beats come from the frames of the matching phase', () => {
  for (const scene of stage('implementation').scenes) {
    const phase = PHASE_SCENES[scene.id]
    assert.ok(phase, scene.id)
    const beats = getLearningSteps({ scene, run: runs[0] })
    const expected = runs[0].frames.filter(frame => frame.phase === phase).length
    if (expected) {
      assert.equal(beats.length, expected, scene.id)
      for (const beat of beats) assert.equal(beat.step.phase, phase, scene.id)
    }
  }
})

test('edge examples give the answers their scenes state', () => {
  const oracle = s => {
    let count = 0
    for (let i = 0; i < s.length; i++) for (let j = i; j < s.length; j++) if (!s.slice(i, j + 1).includes('0')) count++
    return count % 1000000007
  }
  for (const edge of EDGE_CASES) {
    assert.equal(answerOf(edge.input), edge.answer, edge.id)
    assert.equal(oracle(edge.input), edge.answer, edge.id)
  }
  assert.equal(new Set(EDGE_CASES.map(edge => edge.input)).size, EDGE_CASES.length)
})

test('narration is two to four full sentences in every text scene', () => {
  const textScenes = ['problem', 'intuition', 'alternatives', 'selection'].flatMap(id => stage(id).scenes)
  for (const scene of textScenes) {
    const [beat] = getLearningSteps({ scene, run: runs[0] })
    const count = sentences(beat.narration)
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
  for (const edge of EDGE_CASES) {
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.id }, run: runs[0] })
    const count = sentences(beat.narration)
    assert.ok(count >= 2 && count <= 4, `${edge.id} has ${count} sentences`)
  }
})
