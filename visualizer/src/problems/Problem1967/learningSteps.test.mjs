import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every requirement edge case has its own scene that yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  for (const scene of requirements) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.duplicates) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields narrated beats', () => {
  const current = run({ patterns: ['ab', 'cd', 'a'], word: 'xaby' })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const current = run({ patterns: ['ab', 'cd', 'a'], word: 'xaby' })
  const check = getLearningSteps({ scene: { id: 'check', title: 'Check' }, run: current })
  assert.equal(check.length, 3)
  assert.ok(check.every(beat => beat.step.phase === 'check'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('edge examples produce the answers the scenes describe', () => {
  const expected = { duplicates: 2, tooLong: 1, wholeWord: 1, repeated: 1, subsequence: 0, singleLetter: 1 }
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [key, answer] of Object.entries(expected)) {
    assert.equal(buildTrace(edgeExamples[key]).result, answer, key)
  }
  const dup = getLearningSteps({ scene: { id: 'edge-duplicates', title: 'Dup' }, run: null })
  assert.match(dup[0].narration, /the answer is 2\./)
  const sub = getLearningSteps({ scene: { id: 'edge-subsequence', title: 'Sub' }, run: null })
  assert.match(sub[0].narration, /the answer is 0\./)
})
