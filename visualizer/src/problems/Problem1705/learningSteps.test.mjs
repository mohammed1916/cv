import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, PHASE_SCENES } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ ...scene, stage: stage.id })))
const runFor = text => buildTrace(parseInput(text))
const sentenceCount = text => text.match(/[^.!?]+[.!?]+/g)?.length ?? 0

test('stages are in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => guide.stages.find(stage => stage.id === id).scenes?.length ?? 0
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), PHASE_SCENES.length)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields a beat on the default example and on its edge input', () => {
  const defaultRun = runFor(examples[0].input)
  for (const scene of scenes) {
    assert.ok(getLearningSteps({ scene, run: defaultRun }).length >= 1, `default run: ${scene.id}`)
    const edge = EDGE_EXAMPLES.find(e => e.id === scene.id)
    if (edge) assert.ok(getLearningSteps({ scene, run: runFor(edge.input) }).length >= 1, `edge run: ${scene.id}`)
  }
})

test('edge scenes exist in the requirements stage and have example inputs', () => {
  const requirementIds = new Set(guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id))
  assert.ok(EDGE_EXAMPLES.length >= 3)
  for (const edge of EDGE_EXAMPLES) {
    assert.ok(requirementIds.has(edge.id), edge.id)
    assert.doesNotThrow(() => parseInput(edge.input))
  }
  const authored = new Set(examples.map(e => e.input))
  for (const edge of EDGE_EXAMPLES) assert.ok(!authored.has(edge.input), `duplicate of an example: ${edge.id}`)
})

test('narration is two to four sentences for every beat', () => {
  const runs = [runFor(examples[0].input), ...EDGE_EXAMPLES.map(e => runFor(e.input))]
  for (const run of runs) {
    for (const scene of scenes) {
      for (const beat of getLearningSteps({ scene, run })) {
        const n = sentenceCount(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${beat.narration}`)
      }
    }
  }
})

test('implementation beats filter the matching trace frames', () => {
  const run = runFor(examples[0].input)
  for (const phase of PHASE_SCENES) {
    const scene = { id: phase, title: phase }
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) {
      assert.equal(beats.length, frames.length, phase)
      beats.forEach((beat, i) => assert.equal(beat.step, frames[i], phase))
    } else {
      assert.equal(beats.length, 1, phase)
      assert.equal(beats[0].step, undefined, phase)
    }
  }
})

test('edge runs give the expected answers', () => {
  assert.equal(runFor(EDGE_EXAMPLES[0].input).result, 0)
  assert.equal(runFor(EDGE_EXAMPLES[1].input).result, 1)
  assert.equal(runFor(EDGE_EXAMPLES[2].input).result, 3)
})
