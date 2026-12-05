import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, tally, split, minimumRounds, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = tasks => ({ input: { tasks }, ...buildTrace({ tasks }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  for (const id of ['edge-singleton', 'edge-pair', 'edge-triple', 'edge-four', 'edge-five', 'edge-six', 'edge-seven', 'edge-mixed-singleton']) assert.ok(requirements.includes(id), id)
})

test('every non-trace scene yields at least one narrated beat for the current run', () => {
  const current = run([3, 3, 3, 5, 5, 8, 8, 8])
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([3, 3, 3, 5, 5, 8, 8, 8])
  const count = getLearningSteps({ scene: { id: 'count-tasks', title: 'Count' }, run: current })
  assert.ok(count.length >= 1 && count.every(beat => beat.step.phase === 'count'))
  const add = getLearningSteps({ scene: { id: 'add-rounds', title: 'Add' }, run: current })
  assert.ok(add.length >= 1 && add.every(beat => beat.step.phase === 'add'))
  const stuck = getLearningSteps({ scene: { id: 'stuck-return', title: 'Return -1' }, run: current })
  assert.equal(stuck.length, 1)
  assert.equal(stuck[0].step, undefined)
})

test('a lone task produces the stuck beat and no add beats for its difficulty', () => {
  const single = run(edgeExamples.single)
  const stuck = getLearningSteps({ scene: { id: 'stuck-return', title: 'Return -1' }, run: single })
  assert.ok(stuck.length >= 1 && stuck.every(beat => beat.step.phase === 'stuck'))
  assert.equal(single.result, -1)
})

test('authored edge examples have six inputs and do not use the statement examples', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  const statementExamples = [[2, 2, 3, 3, 2, 4, 4, 4, 4, 4], [2, 3, 3]]
  for (const example of Object.values(edgeExamples)) {
    assert.ok(!statementExamples.some(s => JSON.stringify(s) === JSON.stringify(example)))
  }
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(minimumRounds(edgeExamples.single), -1)
  assert.equal(minimumRounds(edgeExamples.pair), 1)
  assert.equal(minimumRounds(edgeExamples.triple), 1)
  assert.equal(minimumRounds(edgeExamples.seven), 3)
  assert.equal(minimumRounds(edgeExamples.mixed), -1)
  assert.equal(minimumRounds(edgeExamples.twoGroups), 3)
  assert.deepEqual(tally(edgeExamples.pair), [[4, 2]])
  assert.equal(buildTrace({ tasks: edgeExamples.seven }).result, 3)
})

test('split gives the fewest rounds for counts two to seven', () => {
  assert.equal(split(1), null)
  assert.deepEqual([2, 3, 4, 5, 6, 7].map(c => split(c).rounds), [1, 1, 2, 2, 2, 3])
  for (let c = 2; c <= 30; c++) assert.equal(split(c).rounds, Math.ceil(c / 3), `count ${c}`)
})
