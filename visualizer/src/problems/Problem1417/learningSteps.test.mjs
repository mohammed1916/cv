import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: s, ...buildTrace(s) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-surplus-digit', 'edge-tie', 'edge-impossible', 'edge-single-digit', 'edge-empty']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run('a1b2c3')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw beats from the matching trace phases', () => {
  const current = run('123abc4')
  const phasesFor = {
    'split-groups': ['split'],
    'check-counts': ['check'],
    'start-longer': ['start'],
    'interleave': ['interleave'],
    'result': ['result'],
  }
  for (const [id, phases] of Object.entries(phasesFor)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && phases.includes(beat.step.phase)), id)
  }
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.surplusDigit).result, '1a2')
  assert.equal(buildTrace(edgeExamples.tie).result, 'a1')
  assert.equal(buildTrace(edgeExamples.impossible).result, '')
  assert.equal(buildTrace(edgeExamples.singleDigit).result, '7')
  assert.throws(() => parseInput('""'))
})

const stageScenes = id => guide.stages.find(stage => stage.id === id).scenes ?? []
const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('the guided tutorial has the required stages in order and enough scenes', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stageScenes('requirements').length >= 8)
  assert.ok(stageScenes('intuition').length >= 3)
  assert.ok(stageScenes('alternatives').length >= 3)
  assert.equal(stageScenes('selection').length, 1)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('text scenes narrate with two to four full sentences', () => {
  const textScenes = scenes.filter(scene => scene.source !== 'algorithm-trace'
    && !['split-groups', 'check-counts', 'start-longer', 'interleave', 'result'].includes(scene.id))
  for (const scene of textScenes) {
    const [beat] = getLearningSteps({ scene, run: run('a1b2c3') })
    const count = sentenceCount(beat.narration)
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
})

test('the implementation stage has one scene per trace operation kind', () => {
  const ids = stageScenes('implementation').map(scene => scene.id)
  assert.deepEqual(ids, ['split-groups', 'check-counts', 'start-longer', 'interleave', 'result'])
})

test('edge-case examples are distinct and yield the answers their scenes state', () => {
  const values = Object.values(edgeExamples)
  assert.equal(new Set(values).size, values.length)
  assert.equal(buildTrace(edgeExamples.singleLetter).result, 'a')
  assert.equal(buildTrace(edgeExamples.onlyOneKind).result, '')
  assert.throws(() => parseInput(JSON.stringify(edgeExamples.empty)))
})
