import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, TEXT, EDGE, sentences } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const brute = ({ n, lights, requirement }) => {
  let count = 0
  for (let p = 0; p < n; p++) {
    let b = 0
    for (const [pos, r] of lights) if (p >= Math.max(0, pos - r) && p <= Math.min(n - 1, pos + r)) b++
    if (b >= requirement[p]) count++
  }
  return count
}

test('requirements stage has one rule scene and eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'brightness-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
  for (const id of ids.slice(1)) assert.ok(EDGE[id], id)
})

test('problem, intuition, alternatives, selection and implementation have the required scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), ['impl-setup', 'impl-mark', 'impl-sweep', 'impl-result'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('edge examples are six authored inputs with consistent shapes', () => {
  const list = Object.values(edgeExamples)
  assert.equal(list.length, 6)
  for (const ex of list) {
    assert.ok(Number.isInteger(ex.n) && ex.n >= 1)
    assert.equal(ex.requirement.length, ex.n)
  }
})

test('every non-walkthrough scene yields narrated beats of two to four sentences', () => {
  const current = run({ n: 5, lights: [[1, 1], [4, 0]], requirement: [1, 1, 2, 0, 1] })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run({ n: 5, lights: [[1, 1], [4, 0]], requirement: [1, 1, 2, 0, 1] })
  const phases = { 'impl-setup': 'setup', 'impl-mark': 'mark', 'impl-sweep': 'sweep', 'impl-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-mark', title: 'm' }, run: current }).length, 2)
  assert.equal(getLearningSteps({ scene: { id: 'impl-sweep', title: 's' }, run: current }).length, 5)
})

test('walkthrough beats follow every trace frame in order', () => {
  const current = run({ n: 3, lights: [[1, 1]], requirement: [0, 1, 0] })
  const walk = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walk', source: 'algorithm-trace' }, run: current })
  assert.equal(walk.length, current.frames.length)
  walk.forEach((beat, i) => assert.equal(beat.step, current.frames[i]))
})

test('edge-case examples produce the answers their scenes describe', () => {
  for (const [id, { example }] of Object.entries(EDGE)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beat.result, brute(edgeExamples[example]), id)
  }
  assert.equal(brute(edgeExamples.noLamps), 3)
  assert.equal(brute(edgeExamples.wideLamp), 3)
  assert.equal(brute(edgeExamples.stacked), 2)
  assert.equal(brute(edgeExamples.unmet), 2)
  assert.equal(brute(edgeExamples.singleHouse), 1)
})

test('authored text scenes exist for every problem and intuition scene', () => {
  for (const id of [...stage('problem').scenes, ...stage('intuition').scenes, ...stage('alternatives').scenes, ...stage('selection').scenes].map(s => s.id)) {
    assert.ok(TEXT[id], id)
  }
})
