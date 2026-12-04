import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, EDGE_SCENES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = word => buildTrace({ word })

test('every requirement edge case has its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  for (const id of Object.keys(EDGE_SCENES)) assert.ok(requirements.includes(id), id)
})

test('every requirement edge scene yields a narrated beat of 2 to 4 sentences', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run('abc') })
    assert.equal(beats.length, 1, scene.id)
    const sentences = beats[0].narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
    assert.ok(sentences >= 2 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run('bza')
  for (const id of ['move', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
  const moves = getLearningSteps({ scene: { id: 'move', title: 'Move' }, run: current })
  assert.ok(moves.every(beat => beat.step.phase === 'move'))
})

test('every stage scene other than the walkthrough yields a beat', () => {
  const current = run('bza')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('authored examples produce the answers the edge scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace({ word: edgeExamples.startAtA }).result, 1)
  assert.equal(buildTrace({ word: edgeExamples.singleLetter }).result, 13)
  assert.equal(buildTrace({ word: edgeExamples.repeated }).result, 3)
  assert.equal(buildTrace({ word: edgeExamples.wrapBack }).result, 3)
  assert.equal(buildTrace({ word: edgeExamples.tie }).result, 15)
  assert.equal(buildTrace({ word: edgeExamples.longest }).result, 59)
  const narration = getLearningSteps({ scene: { id: 'edge-opposite-tie', title: 'Tie' } })[0].narration
  assert.match(narration, /total is 15 seconds/)
})

test('rejected edge inputs are refused by the parser', () => {
  assert.throws(() => parseInput('Abc'))
  assert.throws(() => parseInput(''))
})
