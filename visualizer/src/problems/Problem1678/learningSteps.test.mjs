import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeSceneExample, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = command => ({ input: command, ...buildTrace(command) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-only-letters', 'edge-only-pairs', 'edge-single-al', 'edge-empty-rejected']) assert.ok(requirements.includes(id), id)
  assert.ok(requirements.length >= 8)
})

test('every non-trace scene yields a narrated beat with two to four sentences', () => {
  const current = run('G(al)G()')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run('G(al)G()')
  for (const [id, phase] of [['phase-start', 'start'], ['phase-read', 'read'], ['phase-emit', 'emit'], ['phase-done', 'done']]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  const reads = getLearningSteps({ scene: { id: 'phase-read', title: 'Read' }, run: current })
  assert.equal(reads.length, 4)
})

test('the walkthrough stage is driven by the algorithm trace', () => {
  const walkthrough = guide.stages.find(stage => stage.id === 'walkthrough')
  assert.equal(walkthrough.source, 'algorithm-trace')
})

test('edge scenes demonstrate their authored inputs', () => {
  assert.equal(buildTrace(edgeExamples.onlyLetters).result, 'GGG')
  assert.equal(buildTrace(edgeExamples.onlyPairs).result, 'ooo')
  assert.equal(buildTrace(edgeExamples.singleAl).result, 'al')
  for (const key of Object.values(edgeSceneExample)) assert.ok(edgeExamples[key], key)
  assert.throws(() => parseInput('""'), /tokens/)
})

test('the three-token oracle replacement agrees with the trace on sample commands', () => {
  for (const command of ['G(al)G()', '()()G', '(al)()G(al)G()', 'G']) {
    assert.equal(buildTrace(command).result, command.replaceAll('()', 'o').replaceAll('(al)', 'al'), command)
  }
})
