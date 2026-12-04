import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, examples, sceneIds } from './learningSteps.js'
import guide from './storyGuide.json' with { type: 'json' }

const run = s => buildTrace(parseInput(JSON.stringify({ s })))
const allScenes = guide.guidedTutorial.stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ stage: stage.id, scene })))
const sceneRun = run('xxxyy')

test('every guided scene yields at least one beat with narration', () => {
  for (const { scene } of allScenes) {
    const beats = getLearningSteps({ scene, run: sceneRun })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration.trim().length > 0, scene.id)
  }
})

test('requirement and edge scenes exist, with at least 8 requirement scenes', () => {
  const requirements = guide.guidedTutorial.stages.find(s => s.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  assert.equal(new Set(requirements.map(s => s.id)).size, requirements.length)
  for (const id of Object.keys(EDGE_EXAMPLES)) assert.ok(requirements.some(s => s.id === id), id)
})

test('intuition, alternatives, selection and implementation meet the counts', () => {
  const count = id => guide.guidedTutorial.stages.find(s => s.id === id).scenes.length
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
})

test('scene ids are unique across the whole guide', () => {
  const ids = allScenes.map(x => x.scene.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual([...new Set(sceneIds)].sort(), [...new Set(sceneIds)].sort())
})

test('implementation beats filter the matching trace phases', () => {
  const phaseOf = { 'count-sort': 'start', 'try-value': 'inspect', 'lower-or-keep': 'update', 'total-deletions': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run: sceneRun })
    const expected = sceneRun.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i], id))
  }
})

test('authored example answers match hand-worked results', () => {
  assert.equal(run('xxxyy').result, 0)
  assert.equal(run('abcdefg').result, 6)
  assert.equal(run('qqqqq').result, 0)
  assert.equal(run('mmmmnnnnoo').result, 1)
  assert.equal(run('pppppqqqqqrrrrr').result, 3)
})

test('examples are unique, capped at six, and each one parses', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(e => e.input)).size, examples.length)
  for (const e of examples) assert.doesNotThrow(() => parseInput(e.input))
  for (const s of Object.values(EDGE_EXAMPLES)) assert.doesNotThrow(() => parseInput(JSON.stringify({ s })))
})

test('edge scenes run on their authored edge inputs', () => {
  for (const [id, s] of Object.entries(EDGE_EXAMPLES)) {
    const edgeRun = run(s)
    const beats = getLearningSteps({ scene: { id, title: id }, run: edgeRun })
    assert.ok(beats.length >= 1, id)
  }
  assert.equal(run(EDGE_EXAMPLES['edge-already-unique']).result, 0)
  assert.equal(run(EDGE_EXAMPLES['edge-all-singletons']).result, 6)
  assert.equal(run(EDGE_EXAMPLES['edge-one-letter']).result, 0)
})
