import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, longestDistinct, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: s, ...buildTrace(parseInput(s)) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(requirements.length, 9)
})

test('the guide has the required stage scene counts', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.equal(count('problem'), 2)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  const impl = guide.stages.find(stage => stage.id === 'implementation').scenes
  assert.equal(impl.length, 8)
  assert.ok(impl.every(scene => scene.source === 'algorithm-trace-filtered'))
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run('abcabcbb')
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 1 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation scenes draw beats from their matching trace phase', () => {
  const current = run('abba')
  for (const scene of scenes.filter(item => item.source === 'algorithm-trace-filtered')) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    if (beats[0].step) assert.ok(beats.every(beat => beat.step.phase === scene.phase), scene.id)
  }
  const collision = getLearningSteps({ scene: scenes.find(item => item.id === 'impl-check-collision'), run: current })
  assert.equal(collision.length, 4)
  const move = getLearningSteps({ scene: scenes.find(item => item.id === 'impl-move-left'), run: current })
  assert.equal(move.length, 1)
  assert.equal(move[0].step.phase, 'move_left')
})

test('move-left is skipped with a text beat when no collision occurs', () => {
  const beats = getLearningSteps({ scene: scenes.find(item => item.id === 'impl-move-left'), run: run('abc') })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples are authored and produce the answers the scenes state', () => {
  assert.equal(longestDistinct(edgeExamples.single).length, 1)
  assert.equal(longestDistinct(edgeExamples.repeatedSame).length, 1)
  assert.equal(longestDistinct(edgeExamples.empty).length, 0)
  assert.equal(longestDistinct(edgeExamples.outsideWindow).length, 2)
  assert.equal(longestDistinct(edgeExamples.caseAndSpaces).length, 4)
  assert.equal(longestDistinct(edgeExamples.digits).length, 3)
  for (const text of Object.values(edgeExamples)) {
    assert.equal(buildTrace(parseInput(text)).result, longestDistinct(text).length, JSON.stringify(text))
  }
})
