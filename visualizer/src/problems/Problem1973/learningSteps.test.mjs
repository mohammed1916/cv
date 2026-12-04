import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeScenes, edgeRun, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = text => buildTrace(parseInput(text))

test('every requirement edge scene yields a beat with narration', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of edges) {
    assert.ok(edgeScenes[id], `${id} has an authored edge entry`)
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples.zeroLeaf) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run('[6,2,4,1,1,null,3]')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run('[6,2,4,1,1,null,3]')
  for (const [id, phase] of [['visit', 'visit'], ['done', 'done']]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k]))
  }
})

test('authored examples produce the answers the edge scenes describe', () => {
  for (const [id, edge] of Object.entries(edgeScenes)) {
    if (!edge.example) continue
    assert.equal(edgeRun(edge.example).result, edge.answer, id)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('empty and null-root inputs are rejected before any step runs', () => {
  assert.throws(() => parseInput('[]'))
  assert.throws(() => parseInput('[null,1]'))
})
