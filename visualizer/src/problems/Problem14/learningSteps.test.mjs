import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = strs => ({ input: { strs }, ...buildTrace({ strs }) })

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(ids.length - edges.length, 1)
})

test('the stage layout matches the guided tutorial contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields at least one narrated beat for the current run', () => {
  const current = run(['flaw', 'flack', 'flaar'])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration for text beats is two to four sentences', () => {
  const current = run(['alpha', 'alpine'])
  for (const scene of scenes.filter(item => !item.tracePhase)) {
    const [beat] = getLearningSteps({ scene, run: current })
    const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
    assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id} has ${sentences.length} sentences`)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(['harbor', 'harness', 'hard'])
  const implementation = stage('implementation').scenes.filter(scene => scene.tracePhase)
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.tracePhase, scene.id)
    }
  }
  const pick = getLearningSteps({ scene: { id: 'pick-column', title: 'Pick' }, run: current })
  assert.ok(pick.some(beat => beat.step?.phase === 'check_col'))
})

test('the edge-case examples produce the answers their scenes describe', () => {
  assert.equal(buildTrace({ strs: edgeExamples.single }).result, 'harbor')
  assert.equal(buildTrace({ strs: edgeExamples.noSharedStart }).result, '')
  assert.equal(buildTrace({ strs: edgeExamples.emptyMember }).result, '')
  assert.equal(buildTrace({ strs: edgeExamples.prefixIsWord }).result, 'cloud')
  assert.equal(buildTrace({ strs: edgeExamples.identical }).result, 'ridge')
  assert.equal(buildTrace({ strs: edgeExamples.divergeLate }).result, 'str')
})

test('edgeExamples holds six authored inputs', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
})
