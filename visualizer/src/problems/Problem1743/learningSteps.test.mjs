import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = text => buildTrace(parseInput(text))
const currentRun = run(edgeExamples.twoEnds)

test('every requirement edge case has its own scene with a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edgeCases = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases
  assert.equal(requirements.length, edgeCases.length)
  assert.ok(requirements.length >= 8)
  for (const scene of requirements) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: currentRun })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: currentRun })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  for (const id of ['graph', 'start', 'walk', 'done']) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run: currentRun })
    const expected = currentRun.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
  const walkBeats = getLearningSteps({ scene: { id: 'walk', title: 'walk' }, run: currentRun })
  assert.equal(walkBeats.length, currentRun.input.length)
})

test('authored examples produce the answers the edge scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const expected = {
    single: [5, -2],
    reversed: [9, 4, 1],
    negZero: [0, -7, 3],
    outOfOrder: [28, 0, 43, -22, 3],
    extreme: [-100, 100, 0],
    twoEnds: [1, 2, 3, 4],
  }
  for (const [key, chain] of Object.entries(expected)) {
    const got = run(edgeExamples[key]).result
    assert.deepEqual(got, chain, key)
    const pairs = parseInput(edgeExamples[key])
    for (let i = 0; i + 1 < got.length; i++) {
      const linked = pairs.some(([a, b]) => (a === got[i] && b === got[i + 1]) || (a === got[i + 1] && b === got[i]))
      assert.ok(linked, `${key}: ${got[i]}-${got[i + 1]} is not an adjacent pair`)
    }
  }
})

test('edge scenes mention the answer their example produces', () => {
  const single = getLearningSteps({ scene: { id: 'edge-single-pair', title: 'single' } })[0]
  assert.match(single.narration, /\[5, -2\]/)
  const reversed = getLearningSteps({ scene: { id: 'edge-reversed-pair', title: 'reversed' } })[0]
  assert.match(reversed.narration, /\[9, 4, 1\]/)
})

test('the visual cap rejects a thirteenth pair', () => {
  const thirteen = JSON.stringify(Array.from({ length: 13 }, (_, i) => [2 * i, 2 * i + 1]))
  assert.throws(() => parseInput(thirteen))
})
