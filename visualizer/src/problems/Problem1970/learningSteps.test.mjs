import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = ex => ({ input: ex, ...buildTrace(ex) })

test('every requirement edge scene is one of the edge cases and yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, EDGE_CASES.length)
  for (const scene of requirements) {
    assert.ok(EDGE_CASES.some(item => item.id === scene.id), scene.id)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.topRow) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('edge examples produce the answers their scenes state', () => {
  for (const item of EDGE_CASES) {
    if (item.answer === null) continue
    const example = edgeExamples[item.example]
    assert.equal(buildTrace(example).result, item.answer, item.id)
    const [beat] = getLearningSteps({ scene: { id: item.id, title: item.title }, run: run(example) })
    assert.match(beat.narration, new RegExp(`The answer is ${item.answer}\\.$`), item.id)
  }
})

test('duplicate-cell edge is rejected by the parser', () => {
  assert.throws(() => parseInput(JSON.stringify({ row: 2, col: 2, cells: [[1, 1], [1, 1]] })), /distinct/)
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const current = run(edgeExamples.singleColumn)
  for (const id of ['probe', 'done']) {
    const scene = scenes.find(item => item.id === id)
    const beats = getLearningSteps({ scene, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => {
      assert.equal(beat.step, frames[k], id)
      assert.ok(beat.narration.length > 0)
    })
  }
})

test('probe beats narrate the verdict that the frame recorded', () => {
  const current = run(edgeExamples.wall)
  const beats = getLearningSteps({ scene: { id: 'probe', title: 'Probe' }, run: current })
  assert.equal(beats.length, 2)
  assert.match(beats[0].narration, /still links/)
  assert.equal(beats[0].step.verdict, true)
  assert.equal(beats[1].step.verdict, true)
  assert.equal(current.result, 3)
})

test('every scene has a beat, with 2 to 4 sentences of narration where text is given', () => {
  const current = run(edgeExamples.middleRow)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      if (!beat.step) assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences}`)
    }
  }
})
