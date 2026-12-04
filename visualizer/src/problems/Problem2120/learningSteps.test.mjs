import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.ok(requirements.includes('move-rule'))
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run({ n: 3, startPos: [0, 1], s: 'UDRL' })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ n: 3, startPos: [0, 1], s: 'UDRL' })
  const start = getLearningSteps({ scene: { id: 'pick-start', title: 'Pick' }, run: current })
  assert.ok(start.length === 4 && start.every(beat => beat.step.phase === 'start'))
  const step = getLearningSteps({ scene: { id: 'execute-step', title: 'Execute' }, run: current })
  assert.ok(step.length > 0 && step.every(beat => beat.step.phase === 'step'))
  const stop = getLearningSteps({ scene: { id: 'stop-edge', title: 'Stop' }, run: current })
  assert.ok(stop.length > 0 && stop.every(beat => beat.step.phase === 'stop'))
  const result = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.phase, 'done')
})

test('a scene with no matching frame falls back to text', () => {
  const noStop = run({ n: 12, startPos: [5, 5], s: 'UD' })
  assert.ok(noStop.frames.every(frame => frame.phase !== 'stop'))
  const beats = getLearningSteps({ scene: { id: 'stop-edge', title: 'Stop' }, run: noStop })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples produce the answers the scenes describe', () => {
  const expected = {
    oneCell: [0, 0, 0, 0],
    topEdge: [0, 3, 2, 1],
    shortLoop: [3, 0, 1, 0],
    cornerStart: [4, 1, 0, 0],
    singleInstruction: [1],
    restart: [3, 2, 1],
  }
  for (const [name, answer] of Object.entries(expected)) {
    assert.deepEqual(buildTrace(edgeExamples[name]).result, answer, name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('the empty instruction string is rejected before any step runs', () => {
  assert.throws(() => parseInput('{"n":2,"startPos":[0,0],"s":""}'), /s holds/)
})
