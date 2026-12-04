import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, countCells, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = rows => ({ input: rows, ...buildTrace(rows) })
const cellOf = (cells, platform, name) => cells.find(([p, n]) => p === platform && n === name)[2]

const EDGE_IDS = [
  'edge-empty', 'edge-single-row', 'edge-same-cell', 'edge-every-combination',
  'edge-one-platform', 'edge-same-name-two-platforms', 'edge-unknown-category', 'edge-duplicate-id',
]

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.deepEqual(requirements, EDGE_IDS)
})

test('every scene yields at least one narrated beat', () => {
  const current = run(edgeExamples.onePlatform)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every requirement edge scene yields a beat', () => {
  for (const id of EDGE_IDS) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: run([]) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run(edgeExamples.crossName)
  for (const phase of ['start', 'join', 'group', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('implementation scenes are listed in the guide in trace order', () => {
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes.map(scene => scene.id)
  assert.deepEqual(implementation, ['start', 'join', 'group', 'done'])
})

test('edge examples produce the answers the scenes describe', () => {
  const answer = rows => buildTrace(rows).result
  assert.equal(answer(edgeExamples.empty).length, 9)
  assert.ok(answer(edgeExamples.empty).every(([, , c]) => c === 0))

  const single = answer(edgeExamples.single)
  assert.equal(cellOf(single, 'Web', 'Sports'), 1)
  assert.equal(single.filter(([, , c]) => c === 0).length, 8)

  assert.equal(cellOf(answer(edgeExamples.sameCell), 'IOS', 'Reading'), 3)

  assert.ok(answer(edgeExamples.everyCombo).every(([, , c]) => c === 1))

  const one = answer(edgeExamples.onePlatform)
  assert.equal(cellOf(one, 'Android', 'Programming'), 2)
  assert.equal(cellOf(one, 'Android', 'Reading'), 1)
  assert.equal(one.filter(([p]) => p !== 'Android').every(([, , c]) => c === 0), true)

  const cross = answer(edgeExamples.crossName)
  assert.equal(cellOf(cross, 'Web', 'Reading'), 1)
  assert.equal(cellOf(cross, 'IOS', 'Reading'), 1)
  assert.equal(cross.reduce((sum, row) => sum + row[2], 0), 2)
})

test('countCells agrees with the trace result for every authored example', () => {
  for (const rows of Object.values(edgeExamples)) {
    assert.deepEqual(countCells(rows), buildTrace(rows).result)
  }
})

test('edge examples stay within the limit and parse', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const rows of Object.values(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(rows)))
  }
})

test('unknown categories and duplicate ids are rejected by the parser', () => {
  assert.throws(() => parseInput('[[1,"Mobile","Reading"]]'), /Platform must be/)
  assert.throws(() => parseInput('[[1,"Web","Chess"]]'), /Platform must be|name must be/)
  assert.throws(() => parseInput('[[1,"Web","Reading"],[1,"IOS","Sports"]]'), /unique/)
})
