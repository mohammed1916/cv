import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_SCENE_INPUTS, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneIds = stage => stages.find(s => s.id === stage).scenes.map(s => s.id)
const allScenes = stages.flatMap(s => s.scenes ?? [])
const SAMPLE_INPUTS = [1, 2, 3, 7, 8, 16, 60]

test('1680 guide has the required stage order and scene counts', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(sceneIds('requirements').length >= 8, 'requirements needs at least 8 scenes')
  assert.ok(sceneIds('intuition').length >= 3, 'intuition needs at least 3 scenes')
  assert.ok(sceneIds('alternatives').length >= 3, 'alternatives needs at least 3 scenes')
  assert.equal(sceneIds('selection').length, 1)
  assert.equal(stages.find(s => s.id === 'walkthrough').source, 'algorithm-trace')
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids must be unique')
})

test('1680 every scene yields a beat with 2 to 4 sentences for several inputs', () => {
  for (const n of SAMPLE_INPUTS) {
    const run = buildTrace(n)
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat for n = ${n}`)
      if (scene.id.startsWith('phase-')) continue
      for (const b of beats) {
        const sentences = b.narration.split(/(?<=\.)\s+/).length
        assert.ok(sentences >= 2 && sentences <= 4, `${scene.id} has ${sentences} sentences for n = ${n}`)
      }
    }
  }
})

test('1680 edge scenes exist and run on their authored inputs', () => {
  const requirements = sceneIds('requirements')
  for (const id of Object.keys(EDGE_SCENE_INPUTS)) {
    assert.ok(requirements.includes(id), `${id} missing from requirements`)
    const run = buildTrace(EDGE_SCENE_INPUTS[id])
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.length >= 1, `${id} has no beat`)
  }
  // The four-bit switch only happens when n reaches 8.
  const short = getLearningSteps({ scene: { id: 'three-to-four-bit' }, run: buildTrace(5) })
  assert.match(short[0].narration, /before the term 8/)
  const crossed = getLearningSteps({ scene: { id: 'three-to-four-bit' }, run: buildTrace(8) })
  assert.equal(crossed.at(-1).step.snapshot.width, 4)
})

test('1680 implementation beats filter the right frames', () => {
  const run = buildTrace(9)
  const count = phase => getLearningSteps({ scene: { id: `phase-${phase}` }, run }).length
  assert.equal(count('start'), 1)
  assert.equal(count('done'), 1)
  assert.equal(count('append'), 9)
  // Powers of two up to 9: 1, 2, 4, 8.
  const grows = getLearningSteps({ scene: { id: 'phase-grow' }, run }).map(b => b.step.snapshot.i)
  assert.deepEqual(grows, [1, 2, 4, 8])
  for (const b of getLearningSteps({ scene: { id: 'phase-append' }, run })) assert.equal(b.step.phase, 'append')
})

test('1680 authored edge examples are unique, within the limit, and inside the visualizer range', () => {
  assert.ok(EDGE_EXAMPLES.length <= 6)
  const values = EDGE_EXAMPLES.map(e => e.n)
  assert.equal(new Set(values).size, values.length)
  for (const n of values) assert.ok(Number.isInteger(n) && n >= 1 && n <= 60)
})

test('1680 no scene returns beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'first-number' }, run: null }), [])
})
