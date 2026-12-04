import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const stages = Object.fromEntries(guide.stages.map(stage => [stage.id, stage]))
const allScenes = guide.stages.flatMap(stage => stage.scenes ?? [])

// One run that fills the truck, and one that never does.
const fullRun = buildTrace(parseInput(examples[0].input))
const roomyRun = buildTrace(parseInput('{"boxTypes":[[2,3],[1,1]],"truckSize":10}'))

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

function brute({ boxTypes, truckSize }) {
  let best = 0
  const go = (i, room, units) => {
    if (i === boxTypes.length) { best = Math.max(best, units); return }
    const [count, per] = boxTypes[i]
    for (let take = 0; take <= Math.min(count, room); take++) go(i + 1, room - take, units + take * per)
  }
  go(0, truckSize, 0)
  return best
}

test('guide order and minimum scene counts', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stages.requirements.scenes.length >= 8)
  assert.ok(stages.intuition.scenes.length >= 3)
  assert.ok(stages.alternatives.scenes.length >= 3)
  assert.equal(stages.selection.scenes.length, 1)
  assert.equal(stages.implementation.scenes.length, 4)
  assert.equal(stages.walkthrough.source, 'algorithm-trace')
  assert.equal(new Set(allScenes.map(scene => scene.id)).size, allScenes.length)
})

test('every scene yields a beat with two to four sentences', () => {
  for (const scene of allScenes) {
    for (const run of [fullRun, roomyRun]) {
      const beats = getLearningSteps({ scene, run })
      if (scene.id === 'trace-full' && run === roomyRun) assert.ok(beats.length >= 1, scene.id)
      else assert.ok(beats.length >= 1, `${scene.id} has no beat`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('edge scenes exist and each has a valid example input', () => {
  const edgeScenes = allScenes.filter(scene => scene.id.startsWith('edge-')).map(scene => scene.id)
  assert.ok(edgeScenes.length >= 3)
  for (const id of edgeScenes) assert.ok(EDGE_EXAMPLES[id], `no edge input for ${id}`)
  for (const [id, { input }] of Object.entries(EDGE_EXAMPLES)) {
    const parsed = parseInput(input)
    assert.equal(buildTrace(parsed).result, brute(parsed), id)
    assert.ok(edgeScenes.includes(id), `${id} is not a guide scene`)
  }
})

test('implementation beats filter the matching frames', () => {
  const phases = { 'trace-sort': 'sort', 'trace-load': 'load', 'trace-full': 'full', 'trace-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run: fullRun })
    const frames = fullRun.frames.filter(frame => frame.phase === phase)
    if (frames.length) {
      assert.equal(beats.length, frames.length, id)
      beats.forEach((beat, i) => assert.equal(beat.step, frames[i], id))
      for (const beat of beats) assert.equal(beat.step.phase, phase, id)
    } else {
      assert.ok(beats.every(beat => beat.step === undefined), id)
    }
  }
  // The roomy run never fills the truck, so its full beat is the fallback and carries no frame.
  const fallback = getLearningSteps({ scene: { id: 'trace-full', title: 'full' }, run: roomyRun })
  assert.equal(fallback.length, 1)
  assert.equal(fallback[0].step, undefined)
})
