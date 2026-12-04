import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, countWeak, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = props => ({ input: props, ...buildTrace(props) })
const EDGE_SCENES = ['edge-equal-attack', 'edge-equal-defense', 'edge-no-dominator', 'edge-tied-group', 'edge-identical', 'edge-two-characters', 'edge-largest', 'edge-limits']

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  for (const id of EDGE_SCENES) assert.ok(requirements.includes(id), id)
})

test('every requirement edge scene yields a beat', () => {
  const current = run([[4, 9], [2, 3], [7, 1]])
  for (const id of EDGE_SCENES) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  const current = run([[4, 9], [2, 3], [7, 1]])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run([[4, 9], [2, 3], [7, 1], [7, 5]])
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.equal(beat.step.phase, scene.id)
      assert.ok(current.frames.includes(beat.step))
    }
  }
})

test('edge examples produce the answers their scenes describe', () => {
  assert.equal(countWeak(edgeExamples.equalAttack), 0)
  assert.equal(countWeak(edgeExamples.equalDefense), 0)
  assert.equal(countWeak(edgeExamples.noDominator), 0)
  assert.equal(countWeak(edgeExamples.tiedGroup), 1)
  assert.equal(countWeak(edgeExamples.identical), 0)
  assert.equal(countWeak(edgeExamples.twoCharacters), 1)
  for (const [name, props] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(props).result, countWeak(props), name)
    assert.ok(parseInput(JSON.stringify(props)), name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('limit scene rejects out-of-domain characters', () => {
  assert.throws(() => parseInput('[[0,1],[2,2]]'))
  assert.throws(() => parseInput('[[1,1]]'))
})
