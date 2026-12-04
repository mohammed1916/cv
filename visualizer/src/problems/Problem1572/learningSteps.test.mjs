import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, STAGE_SCENES, EDGE_INPUTS, EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(s => s.id)
const run = buildTrace([[-2, 7, 1], [3, -5, 0], [6, 4, -8]])
const evenRun = buildTrace([[2, 0], [1, 3]])

test('every scene in the guide yields at least one beat with narration', () => {
  for (const s of stages) {
    for (const scene of s.scenes ?? []) {
      for (const r of [run, evenRun]) {
        const beats = getLearningSteps({ scene, run: r })
        assert.ok(beats.length > 0, `${scene.id} has no beat`)
        for (const beat of beats) assert.ok(beat.narration.trim().length > 0, scene.id)
      }
    }
  }
})

test('narration is 2 to 4 sentences per beat', () => {
  for (const s of stages) {
    for (const scene of s.scenes ?? []) {
      for (const beat of getLearningSteps({ scene, run })) {
        const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
        assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length} sentences`)
      }
    }
  }
})

test('stage scene counts meet the brief', () => {
  assert.equal(sceneIds('requirements').length >= 8, true)
  assert.equal(sceneIds('intuition').length >= 3, true)
  assert.equal(sceneIds('alternatives').length >= 3, true)
  assert.equal(sceneIds('selection').length, 1)
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique across the guide and match STAGE_SCENES', () => {
  const all = stages.flatMap(s => (s.scenes ?? []).map(x => x.id))
  assert.equal(new Set(all).size, all.length)
  for (const s of stages) {
    if (STAGE_SCENES[s.id]) assert.deepEqual(STAGE_SCENES[s.id], (s.scenes ?? []).map(x => x.id))
  }
})

test('edge scenes exist in the requirements stage and each has an edge input', () => {
  const req = sceneIds('requirements')
  const edge = Object.keys(EDGE_INPUTS)
  assert.ok(edge.length >= 8)
  for (const id of edge) assert.ok(req.includes(id), `${id} is not a requirements scene`)
  for (const id of ['one-cell', 'even-no-centre', 'odd-centre-once', 'off-diagonal-ignored']) assert.ok(edge.includes(id))
})

test('an edge scene narrates its own grid, not the current run', () => {
  const scene = { id: 'one-cell', title: 'One cell' }
  const [beat] = getLearningSteps({ scene, run })
  assert.match(beat.narration, /answer, 4\./)
})

test('implementation beats filter the matching trace frames', () => {
  for (const id of ['start', 'primary', 'secondary', 'center', 'done']) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === id)
    if (expected.length === 0) {
      assert.equal(beats.length, 1)
      assert.equal(beats[0].step, undefined)
    } else {
      assert.equal(beats.length, expected.length, id)
      beats.forEach((beat, i) => {
        assert.equal(beat.step, expected[i])
        assert.equal(beat.step.phase, id)
      })
    }
  }
})

test('the even grid has no centre beat, and the odd grid has one', () => {
  assert.equal(getLearningSteps({ scene: { id: 'center', title: 'c' }, run: evenRun })[0].step, undefined)
  assert.ok(getLearningSteps({ scene: { id: 'center', title: 'c' }, run }).every(b => b.step?.phase === 'center'))
})

test('examples: at most six, no duplicates, all valid square grids', () => {
  assert.ok(EXAMPLES.length <= 6)
  assert.equal(new Set(EXAMPLES.map(e => e.input)).size, EXAMPLES.length)
  for (const e of EXAMPLES) {
    const mat = JSON.parse(e.input)
    assert.ok(mat.every(row => row.length === mat.length))
    assert.ok(mat.flat().every(v => Number.isInteger(v) && Math.abs(v) <= 9))
  }
})
