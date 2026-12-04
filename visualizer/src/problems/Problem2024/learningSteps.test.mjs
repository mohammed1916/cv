import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => buildTrace(input)

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `found ${edges.length} edge scenes`)
  assert.ok(requirements.includes('flip-rule'))
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run(parseInput('{"answerKey":"TTFTTFTT","k":1}'))
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(parseInput('{"answerKey":"TTFTTFTT","k":1}'))
  const phases = { 'choose-letter': 'start', 'slide-window': 'window', 'return-best': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('edge examples produce the answers the edge scenes describe', () => {
  const expected = { single: 1, uniform: 4, zeroBudget: 2, budgetCovers: 4, alternating: 3, mixed: 4 }
  for (const [name, input] of Object.entries(edgeExamples)) {
    assert.ok(Object.keys(input).length === 2, name)
    assert.equal(run(parseInput(JSON.stringify(input))).result, expected[name], name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
