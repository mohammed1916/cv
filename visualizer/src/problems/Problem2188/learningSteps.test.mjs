import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, sceneExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const runOf = input => ({ input, ...buildTrace(input) })

// Brute force: every split of the laps into stints, each stint on its cheapest tire.
function oracle({ tires, changeTime, numLaps }) {
  const stintCost = (len, [f, r]) => {
    let total = 0
    let t = f
    for (let k = 0; k < len; k++) { total += t; t *= r }
    return total
  }
  let best = Infinity
  const go = (remaining, sofar, stints) => {
    if (remaining === 0) { best = Math.min(best, sofar + changeTime * (stints - 1)); return }
    for (let len = 1; len <= remaining; len++) {
      let cheapest = Infinity
      for (const tire of tires) cheapest = Math.min(cheapest, stintCost(len, tire))
      go(remaining - len, sofar + cheapest, stints + 1)
    }
  }
  go(numLaps, 0, 0)
  return best
}

test('the requirements stage has a rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'race-rule')
  assert.equal(requirements.slice(1).filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: runOf(edgeExamples.mixed) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene in the guide yields a beat, except the algorithm-trace walkthrough', () => {
  const current = runOf(edgeExamples.mixed)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples give the expected answers from buildTrace and match the oracle', () => {
  const expected = { single: 2, oneTire: 22, equal: 8, cheapChange: 19, expensiveChange: 13, mixed: 18 }
  for (const [key, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(input).result, expected[key], key)
    assert.equal(buildTrace(input).result, oracle(input), key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('each edge-case scene points at an authored example', () => {
  const edgeIds = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id).filter(id => id.startsWith('edge-'))
  for (const id of edgeIds) assert.ok(edgeExamples[sceneExamples[id]], id)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = runOf(edgeExamples.mixed)
  const costs = getLearningSteps({ scene: { id: 'stint-costs', title: 'Costs' }, run: current })
  assert.ok(costs.length >= 1 && costs.every(beat => beat.step.phase === 'costs'))
  const table = getLearningSteps({ scene: { id: 'lap-table', title: 'Table' }, run: current })
  assert.equal(table.length, current.input.numLaps)
  assert.ok(table.every(beat => beat.step.phase === 'dp'))
  const result = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.phase, 'done')
  assert.equal(result[0].step.f.at(-1), current.result)
})
