import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE, TRACE_SCENE_PHASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => buildTrace(parseInput(JSON.stringify(nums)))

// Independent oracle: list every distinct arrangement in dictionary order and take the one after the input.
function oracle(nums) {
  const out = new Set()
  const walk = (rest, acc) => {
    if (!rest.length) { out.add(JSON.stringify(acc)); return }
    rest.forEach((v, i) => walk([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, v]))
  }
  walk(nums, [])
  const list = [...out].map(s => JSON.parse(s)).sort((a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]
    return 0
  })
  const at = list.findIndex(p => JSON.stringify(p) === JSON.stringify(nums))
  return list[(at + 1) % list.length]
}

test('guide has the required stages and sources', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every scene has authored narration or trace beats', () => {
  const current = run([1, 3, 2])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(typeof beat.narration === 'string' && beat.narration !== scene.title, scene.id)
  }
})

test('edge examples are valid input and match the arrangement-listing oracle', () => {
  for (const [key, nums] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(nums)), key)
    assert.deepEqual(edgeAnswers[key], oracle(nums), key)
    assert.deepEqual(run(nums).result, edgeAnswers[key], key)
  }
  for (const key of Object.values(EDGE_FOR_SCENE)) assert.ok(edgeExamples[key], key)
})

test('implementation beats are real frames of the matching phases', () => {
  for (const nums of [[1, 3, 2], [3, 2, 1], [2, 3, 3, 1]]) {
    const current = run(nums)
    for (const [id, phases] of Object.entries(TRACE_SCENE_PHASES)) {
      for (const beat of getLearningSteps({ scene: { id, title: id }, run: current })) {
        if (!beat.step) continue
        assert.ok(current.frames.includes(beat.step), id)
        assert.ok(phases.includes(beat.step.phase), id)
      }
    }
  }
})
