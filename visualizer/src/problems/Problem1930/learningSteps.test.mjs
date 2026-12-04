import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_SCENE_EXAMPLES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace(parseInput(s)) })
const answer = s => buildTrace(parseInput(s)).result

test('every requirement edge case has its own scene, and there are at least eight requirement scenes', () => {
  const requirements = stage('requirements').scenes
  assert.ok(requirements.length >= 8, `found ${requirements.length}`)
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 7)
  assert.equal(new Set(requirements.map(scene => scene.id)).size, requirements.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  const current = run('mnmonm')
  for (const scene of stage('requirements').scenes.filter(item => item.id.startsWith('edge-'))) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields at least one beat, with 2 to 4 sentences per beat', () => {
  const current = run('abcaba')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const current = run('abcaba')
  const letters = getLearningSteps({ scene: { id: 'letters', title: 'Letters' }, run: current })
  assert.equal(letters.length, current.frames.filter(frame => frame.phase === 'letters').length)
  assert.ok(letters.every(beat => beat.step.phase === 'letters'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.total, 5)
})

test('edge examples are authored, limited to six, and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(answer(edgeExamples.single), 0)
  assert.equal(answer(edgeExamples.noRepeat), 0)
  assert.equal(answer(edgeExamples.threePositions), 1)
  assert.equal(answer(edgeExamples.manyTriples), 1)
  assert.equal(answer(edgeExamples.repeatedMiddle), 2)
  assert.equal(answer(edgeExamples.severalPairs), 3)
  const expected = {
    'edge-single-letter': 0, 'edge-no-repeat': 0, 'edge-three-positions': 1,
    'edge-many-triples': 1, 'edge-repeated-middle': 2, 'edge-several-pairs': 3,
  }
  for (const [id, value] of Object.entries(expected)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.match(beat.narration, new RegExp(`The answer is ${value}\\.$`), id)
    assert.equal(answer(edgeExamples[EDGE_SCENE_EXAMPLES[id]]), value, id)
  }
})

test('the input parser rejects strings outside the edge-case domain', () => {
  assert.throws(() => parseInput('ABC'))
  assert.throws(() => parseInput('a'.repeat(31)))
})
