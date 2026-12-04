import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, EDGE_EXAMPLES, TEXT_SCENES, OPERATIONS, getLearningSteps } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const stageById = id => stages.find(stage => stage.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const sampleRun = buildTrace({ arr: [-20, 13, 4, -1, 9, -5], k: 4 })

test('stages run in the required order', () => {
  assert.deepEqual(stages.map(stage => stage.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stageById('walkthrough').source, 'algorithm-trace')
})

test('stage and scene counts meet the brief', () => {
  assert.equal(stageById('requirements').scenes.length >= 8, true)
  assert.equal(stageById('intuition').scenes.length >= 3, true)
  assert.equal(stageById('alternatives').scenes.length >= 3, true)
  assert.equal(stageById('selection').scenes.length, 1)
  assert.equal(stageById('implementation').scenes.length, Object.keys(OPERATIONS).length)
  for (const stage of stages.filter(s => s.scenes)) {
    for (const scene of stage.scenes) assert.ok(scene.id && scene.title, `${stage.id} scene needs id and title`)
  }
})

test('every requirement edge scene exists in the guide and in the edge table', () => {
  const requirementIds = stageById('requirements').scenes.map(scene => scene.id)
  assert.deepEqual(EDGE_CASES.map(c => c.id).sort(), [...requirementIds].sort())
})

test('edge examples give the answers their scenes state', () => {
  for (const edge of EDGE_CASES) {
    const run = buildTrace(edge.input)
    assert.equal(run.result, edge.answer, edge.id)
    assert.ok(edge.narration.includes(`the answer is ${edge.answer}`), `${edge.id} narration states ${edge.answer}`)
  }
})

test('every scene yields at least one beat, and text scenes have two to four sentences', () => {
  for (const stage of stages.filter(s => s.scenes)) {
    for (const scene of stage.scenes) {
      const beats = getLearningSteps({ scene, run: sampleRun })
      assert.ok(beats.length >= 1, `${scene.id} has a beat`)
      if (TEXT_SCENES[scene.id] || EDGE_CASES.some(c => c.id === scene.id)) {
        for (const beat of beats) {
          const count = sentences(beat.narration)
          assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
        }
      }
    }
  }
})

test('implementation beats come from the matching frame kind', () => {
  for (const [id, operation] of Object.entries(OPERATIONS)) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run: sampleRun })
    const frames = sampleRun.frames.filter(frame => frame.kind === operation.kind)
    if (frames.length) {
      assert.equal(beats.length, frames.length, id)
      beats.forEach((beat, i) => {
        assert.equal(beat.step, frames[i], `${id} beat ${i} is the frame of kind ${operation.kind}`)
        assert.equal(beat.step.kind, operation.kind)
      })
    }
  }
  const counted = getLearningSteps({ scene: { id: 'count-values', title: 'Count' }, run: sampleRun })
  assert.equal(counted.length, sampleRun.input.arr.length)
  assert.equal(getLearningSteps({ scene: { id: 'report', title: 'Report' }, run: sampleRun })[0].step.phase, 'done')
})

test('implementation beats on a run without the kind say so', () => {
  const allSame = buildTrace({ arr: [5, -3], k: 1 })
  const beats = getLearningSteps({ scene: { id: 'pair-classes', title: 'Pairs' }, run: allSame })
  assert.equal(beats.length, 1)
  assert.match(beats[0].narration, /not needed/)
})

test('example inputs are valid, unique, and at most six', () => {
  const source = readFileSync(join(here, 'index.jsx'), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']+)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `count ${inputs.length}`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
  assert.equal(Object.keys(EDGE_EXAMPLES).length, EDGE_CASES.length)
})
