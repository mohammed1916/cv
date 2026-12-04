import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_EXAMPLE, IMPLEMENTATION_PHASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const sample = buildTrace(parseInput('[[2,5,4],[1,5,1]]'))

// Independent oracle: try every switch column.
function oracle(grid) {
  const n = grid[0].length
  let best = Infinity
  for (let s = 0; s < n; s++) {
    const top = grid[0].slice(s + 1).reduce((a, b) => a + b, 0)
    const bottom = grid[1].slice(0, s).reduce((a, b) => a + b, 0)
    best = Math.min(best, Math.max(top, bottom))
  }
  return best
}

test('the requirements stage has the rule scene and at least eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.includes('grid-rule'))
  assert.ok(ids.filter(id => id.startsWith('edge-')).length >= 8)
})

test('every requirement scene produces a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge-case scene has an authored grid that the scene describes', () => {
  for (const scene of stage('requirements').scenes.filter(s => s.id.startsWith('edge-'))) {
    assert.ok(EDGE_EXAMPLE[scene.id], scene.id)
    assert.ok(edgeExamples[EDGE_EXAMPLE[scene.id]], scene.id)
  }
})

test('edge-case examples produce the answers their narration states', () => {
  assert.equal(buildTrace(edgeExamples.minWidth).result, 2)
  assert.equal(buildTrace(edgeExamples.zeros).result, 0)
  assert.equal(buildTrace(edgeExamples.equalRows).result, 3)
  assert.equal(buildTrace(edgeExamples.topHeavy).result, 2)
  assert.equal(buildTrace(edgeExamples.bottomHeavy).result, 2)
  assert.equal(buildTrace(edgeExamples.maxWidth).result, oracle(edgeExamples.maxWidth))
  assert.equal(buildTrace(edgeExamples.maxWidth).result, oracle(edgeExamples.maxWidth))
})

test('there are at most six authored examples', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const implementation = stage('implementation').scenes
  assert.equal(implementation.length, Object.keys(IMPLEMENTATION_PHASES).length)
  for (const scene of implementation) {
    const phases = IMPLEMENTATION_PHASES[scene.id]
    assert.ok(phases, scene.id)
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step && phases.includes(beat.step.phase)), scene.id)
  }
})

test('implementation scenes fall back to a text beat without trace frames', () => {
  const beats = getLearningSteps({ scene: { id: 'keep-best', title: 'Keep' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('every stage scene has an id and title, and the stage order is correct', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  for (const scene of scenes) {
    assert.ok(scene.id && scene.title, scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (IMPLEMENTATION_PHASES[scene.id]) continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})
