import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = expression => ({ input: { expression }, ...buildTrace({ expression }) })

test('the requirements stage has one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids[0], 'placement-rule')
  assert.equal(ids.length - 1, 8)
  assert.ok(ids.slice(1).every(id => id.startsWith('edge-')))
})

test('the stages meet the scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('authored examples are six distinct valid expressions', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  assert.equal(new Set(values).size, 6)
  for (const e of values) assert.match(e, /^[1-9]+\+[1-9]+$/)
})

test('every non-walkthrough scene yields narrated beats', () => {
  const current = run('23+6')
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = run('67+5')
  const phaseOf = { 'split-plus': 'setup', 'try-placements': 'try', 'return-best': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
})

test('the tie example has two placements with the same smallest value', () => {
  const current = run(edgeExamples.tie)
  const best = current.frames.at(-1).value
  assert.equal(current.frames.filter(f => f.phase === 'try' && f.value === best).length, 2)
  assert.equal(current.result, '(67+5)')
})

test('edge scenes narrate the value of their authored example', () => {
  const [beat] = getLearningSteps({ scene: { id: 'edge-longest-input', title: 'Longest' } })
  assert.ok(beat.narration.includes(String(buildTrace({ expression: edgeExamples.longest }).frames.at(-1).value)))
})
