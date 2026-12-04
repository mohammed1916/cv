import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { getLearningSteps, EDGE_CASES, edgeRun, EDGE_BY_ID, IMPLEMENTATION_PHASES } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const requirement = guide.stages.find(stage => stage.id === 'requirements').scenes
const sample = buildTrace(parseInput('{"bloomDay":[7,3,9,2,8,4,6,5],"m":2,"k":3}'))

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage order and counts match the brief', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(requirement.length >= 8)
  assert.equal(guide.stages.find(stage => stage.id === 'intuition').scenes.length >= 3, true)
  assert.equal(guide.stages.find(stage => stage.id === 'alternatives').scenes.length >= 3, true)
  assert.equal(guide.stages.find(stage => stage.id === 'selection').scenes.length, 1)
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene exists and every edge case has a scene', () => {
  for (const scene of requirement) assert.ok(EDGE_BY_ID.has(scene.id), scene.id)
  for (const edge of EDGE_CASES) assert.ok(requirement.some(scene => scene.id === edge.id), edge.id)
})

test('edge examples give the answers their scenes state', () => {
  for (const edge of EDGE_CASES) {
    const stated = Number(edge.narration.match(/answer is (-?\d+)/)?.[1])
    assert.equal(edgeRun(edge).result, edge.answer, edge.id)
    assert.equal(stated, edge.answer, edge.id)
  }
})

test('every scene yields at least one beat, with and without a run', () => {
  for (const scene of scenes) {
    for (const run of [sample, null, buildTrace(parseInput('{"bloomDay":[4,9,2],"m":2,"k":2}'))]) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
    }
  }
})

test('text scenes narrate in two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.id in IMPLEMENTATION_PHASES || EDGE_CASES.some(e => e.id === scene.id)) continue
    for (const beat of getLearningSteps({ scene, run: sample })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching frame phases', () => {
  for (const scene of guide.stages.find(stage => stage.id === 'implementation').scenes) {
    const allowed = IMPLEMENTATION_PHASES[scene.id]
    assert.ok(allowed, scene.id)
    for (const run of [sample, buildTrace(parseInput('{"bloomDay":[4,9,2],"m":2,"k":2}'))]) {
      for (const beat of getLearningSteps({ scene, run })) {
        if (beat.step) {
          assert.ok(allowed.includes(beat.step.phase), `${scene.id} got ${beat.step.phase}`)
        }
      }
    }
  }
  const probes = getLearningSteps({ scene: { id: 'impl-test', title: 'x' }, run: sample }).filter(b => b.step)
  assert.equal(probes.length, sample.frames.filter(f => f.phase === 'probe' && f.snapshot.mid !== null).length)
})
