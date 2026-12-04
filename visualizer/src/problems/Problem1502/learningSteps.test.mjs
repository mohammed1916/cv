import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import { phases } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(s => s.id)
const scenesOf = s => s.scenes ?? []
const DEFAULT = buildTrace({ arr: [7, 1, 5, 9, 3] })
const sentences = text => text.split(/[.!?](?=\s|$)/).map(s => s.trim()).filter(Boolean).length

test('every requirement edge scene exists and has a fixed example', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8)
  assert.deepEqual([...ids].sort(), Object.keys(EDGE_EXAMPLES).sort())
})

test('stage order and minimum scene counts follow the brief', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  const all = guide.stages.flatMap(s => scenesOf(s).map(x => x.id))
  assert.equal(new Set(all).size, all.length)
})

test('every scene yields at least one beat with 2 to 4 sentences of narration', () => {
  for (const s of guide.stages) for (const scene of scenesOf(s)) {
    for (const run of [DEFAULT, buildTrace({ arr: [2, 2] })]) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) {
        assert.ok(beat.narration, scene.id)
        if (s.id === 'walkthrough') continue
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, ex] of Object.entries(EDGE_EXAMPLES)) {
    const run = buildTrace({ arr: ex.arr })
    assert.equal(run.result, ex.answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: DEFAULT })
    assert.ok(beat.narration.includes(`The answer is ${ex.answer}.`), id)
  }
})

test('implementation beats come from the matching frame kinds', () => {
  const map = { 'set-up': 'start', 'sort-values': 'sort', 'compare-gaps': 'compare', 'report-answer': 'done' }
  for (const [id, kind] of Object.entries(map)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: DEFAULT })
    const expected = DEFAULT.frames.filter(f => f.kind === kind)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i], id))
  }
  for (const frame of DEFAULT.frames) assert.equal(frame.kind, frame.phase)
  const phaseIds = new Set(phases.map(p => p.id))
  assert.ok(DEFAULT.frames.every(f => phaseIds.has(f.kind)))
})

test('a two-value run has no compare beats and says so', () => {
  const run = buildTrace({ arr: [3, 8] })
  const [beat] = getLearningSteps({ scene: { id: 'compare-gaps', title: 'c' }, run })
  assert.equal(beat.step, undefined)
  assert.ok(beat.narration.includes('skipped'))
})
