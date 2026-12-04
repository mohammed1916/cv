import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = id => stages.flatMap(stage => stage.scenes ?? []).find(scene => scene.id === id)
const sample = buildTrace({ text: 'sunnyideas', k: 4 })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement scene exists and matches a fixed edge example', () => {
  const requirements = stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length >= 8, true)
  assert.deepEqual(requirements.slice().sort(), Object.keys(EDGE_CASES).sort())
})

test('stage order and walkthrough source follow the required sequence', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.ok(stages.find(stage => stage.id === 'intuition').scenes.length >= 3)
  assert.ok(stages.find(stage => stage.id === 'alternatives').scenes.length >= 3)
  assert.equal(stages.find(stage => stage.id === 'selection').scenes.length, 1)
})

test('every scene yields at least one beat with narration', () => {
  for (const stage of stages) {
    if (stage.source) continue
    for (const scene of stage.scenes) {
      const beats = getLearningSteps({ scene, run: sample })
      assert.ok(beats.length >= 1, `${scene.id} has no beats`)
      for (const beat of beats) assert.ok(beat.narration.length > 0, `${scene.id} has empty narration`)
    }
  }
})

test('text scenes use two to four sentences', () => {
  for (const stage of stages) {
    if (stage.source || ['requirements', 'implementation'].includes(stage.id)) continue
    for (const scene of stage.scenes) {
      for (const beat of getLearningSteps({ scene, run: sample })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'first-window': 'start', slide: 'update', compare: 'inspect', complete: 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: sceneOf(id), run: sample })
    const frames = sample.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], `${id} beat ${i}`))
  }
})

test('implementation scenes still yield a beat when the trace has no frame of that kind', () => {
  const single = buildTrace({ text: 'a', k: 1 })
  const beats = getLearningSteps({ scene: sceneOf('slide'), run: single })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge scenes state the answer their fixed example produces', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    const result = buildTrace(edge.input).result
    assert.equal(result, edge.answer, id)
    const [beat] = getLearningSteps({ scene: sceneOf(id), run: sample })
    assert.ok(beat.narration.includes(`The answer is ${edge.answer}.`), id)
  }
})

test('tie and best-at-end edge examples keep the stated best window start', () => {
  assert.equal(buildTrace(EDGE_CASES['tie-keeps-first'].input).frames.at(-1).snapshot.bestStart, 0)
  assert.equal(buildTrace(EDGE_CASES['best-at-end'].input).frames.at(-1).snapshot.bestStart, 3)
})

test('authored example inputs in index.jsx are valid, unique and at most six', () => {
  const source = readFileSync(join(here, 'index.jsx'), 'utf8')
  const inputs = [...source.matchAll(/input: '(\{[^']*\})'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.doesNotThrow(() => parseInput(input), input)
})
