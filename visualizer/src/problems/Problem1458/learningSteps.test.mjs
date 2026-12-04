import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, IMPLEMENTATION_KINDS, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const defaultInput = { nums1: [3, -9, 2], nums2: [4, 9, 5] }
const pageRun = buildTrace(defaultInput)

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('1458 guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('1458 requirement scenes cover at least eight distinct edge cases', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ids) assert.ok(EDGE_CASES[id], `missing edge input for ${id}`)
})

test('1458 intuition, alternatives and selection meet their minimum scene counts', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
})

test('1458 every scene yields at least one beat', () => {
  for (const s of guide.stages) {
    for (const scene of s.scenes ?? []) {
      const beats = getLearningSteps({ scene, run: pageRun })
      assert.ok(beats.length >= 1, `${scene.id} has no beats`)
    }
  }
})

test('1458 implementation scenes draw beats from the matching frame kinds', () => {
  for (const scene of stage('implementation').scenes) {
    const { kind } = IMPLEMENTATION_KINDS[scene.id]
    assert.ok(kind, `no kind mapped for ${scene.id}`)
    const beats = getLearningSteps({ scene, run: pageRun })
    const expected = pageRun.frames.filter(f => f.kind === kind)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => assert.equal(beat.frame, expected[k]))
  }
})

test('1458 requirement edge inputs give the answers their scenes state', () => {
  for (const [id, { input, answer }] of Object.entries(EDGE_CASES)) {
    const run = buildTrace(input)
    assert.equal(run.result, answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: pageRun })
    assert.ok(beat.narration.includes(`${answer}`), `${id} narration omits ${answer}`)
  }
})

test('1458 text scenes narrate in two to four full sentences', () => {
  for (const s of guide.stages) {
    if (s.id === 'implementation' || s.id === 'walkthrough') continue
    for (const scene of s.scenes) {
      const [beat] = getLearningSteps({ scene, run: pageRun })
      const count = sentences(beat.narration).length
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})
