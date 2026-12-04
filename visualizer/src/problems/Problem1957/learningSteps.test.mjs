import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, decisions, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace(parseInput(s)) })
const stage = id => guide.stages.find(item => item.id === id)

test('every requirement edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8, `requirements has ${ids.length} scenes`)
  for (const id of ['edge-paired-runs', 'edge-long-run', 'edge-single-letter', 'edge-exact-triple', 'edge-reset-after-break', 'edge-two-runs']) {
    assert.ok(ids.includes(id), id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  const current = run('aaabaaa')
  for (const scene of scenes) {
    if (['scan', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('requirement edge scenes each yield a beat from the examples', () => {
  for (const scene of stage('requirements').scenes.filter(item => item.id.startsWith('edge-'))) {
    const beats = getLearningSteps({ scene, run: run('a') })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.split(/[.!?]/).filter(part => part.trim()).length >= 1, scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('aaab')
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.equal(scan.length, 4)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step, current.frames.at(-1))
})

test('authored examples produce the answers the scenes describe', () => {
  assert.equal(decisions(edgeExamples.single).result, 'z')
  assert.equal(decisions(edgeExamples.pairedRuns).result, 'aabbcc')
  assert.equal(decisions(edgeExamples.longRun).result, 'aa')
  assert.equal(decisions(edgeExamples.exactTriple).result, 'aab')
  assert.equal(decisions(edgeExamples.resetAfterBreak).result, 'aabaa')
  assert.equal(decisions(edgeExamples.twoRuns).result, 'xxyzz')
  for (const text of Object.values(edgeExamples)) {
    assert.equal(decisions(text).result, buildTrace(parseInput(text)).result, text)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
