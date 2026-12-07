import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, ruleExample, getLearningSteps, PHASES_BY_SCENE } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = (nums, target) => ({ ...buildTrace(parseInput(JSON.stringify({ nums, target }))) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
// Independent oracle: plain membership, ignoring the rotation entirely.
const oracle = ({ nums, target }) => nums.some(value => value === target)

test('requirements stage has one rule and eight edge-case scenes', () => {
  const ids = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'rule-presence')
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.deepEqual(new Set(edges), new Set(Object.keys(edgeExamples)))
})

test('stage counts match the required outline', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes?.length
  assert.equal(count('problem'), 2)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
  for (const scene of guide.stages.find(stage => stage.id === 'implementation').scenes) assert.ok(PHASES_BY_SCENE[scene.id], scene.id)
})

test('every authored example is valid input and its expected answer matches the membership oracle', () => {
  for (const [key, example] of Object.entries({ ...edgeExamples, rule: ruleExample })) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(example)), key)
    if (key !== 'rule') assert.equal(edgeAnswers[key], oracle(example), key)
    assert.equal(buildTrace(parseInput(JSON.stringify(example))).result, oracle(example), key)
  }
})

test('every non-trace scene yields 2 to 4 sentences of narration', () => {
  const current = run([4, 5, 6, 1, 2, 4], 2)
  for (const scene of scenes) {
    if (PHASES_BY_SCENE[scene.id]) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats are real trace frames of the matching phases', () => {
  for (const current of [run([2, 2, 2, 0, 2, 2], 0), run([5, 6, 0, 1, 3, 4], 2)]) {
    for (const scene of guide.stages.find(stage => stage.id === 'implementation').scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      const expected = current.frames.filter(frame => PHASES_BY_SCENE[scene.id].includes(frame.phase))
      if (expected.length) {
        assert.equal(beats.length, expected.length, scene.id)
        beats.forEach((beat, k) => assert.equal(beat.frame, expected[k], scene.id))
      } else {
        assert.equal(beats.length, 1)
        assert.equal(beats[0].frame, undefined)
      }
    }
  }
})

test('the duplicate sample reaches the shrink step and the gap sample reaches the empty window', () => {
  const dup = getLearningSteps({ scene: { id: 'impl-duplicates', title: 'Shrink' }, run: run([2, 2, 2, 0, 2, 2], 0) })
  assert.ok(dup.length >= 1 && dup.every(beat => beat.frame.phase === 'handle_duplicates'))
  const empty = getLearningSteps({ scene: { id: 'impl-not-found', title: 'Empty' }, run: run([5, 6, 0, 1, 3, 4], 2) })
  assert.equal(empty.length, 1)
  assert.equal(empty[0].frame.phase, 'not_found')
})
