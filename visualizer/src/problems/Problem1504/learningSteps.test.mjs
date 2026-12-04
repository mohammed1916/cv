import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, phases } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)
const bruteForce = mat => {
  const rows = mat.length, cols = mat[0].length
  let count = 0
  for (let r1 = 0; r1 < rows; r1++) for (let r2 = r1; r2 < rows; r2++)
    for (let c1 = 0; c1 < cols; c1++) for (let c2 = c1; c2 < cols; c2++) {
      let ok = true
      for (let r = r1; r <= r2 && ok; r++) for (let c = c1; c <= c2; c++) if (mat[r][c] !== 1) { ok = false; break }
      if (ok) count++
    }
  return count
}

test('the guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('stage and scene counts meet the requirements', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, phases.length)
  for (const s of guide.stages) for (const scene of s.scenes ?? []) assert.ok(scene.id && scene.title, s.id)
  assert.equal(new Set(scenes.map(s => s.id)).size, scenes.length, 'scene ids are unique')
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  for (const id of Object.keys(edgeExamples)) assert.ok(requirements.includes(id), id)
  assert.equal(Object.keys(edgeExamples).length, 9)
})

test('every scene yields at least one beat, and text beats have 2 to 4 sentences', () => {
  const run = buildTrace([[1, 1, 0], [1, 1, 1]])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
    if (!beats[0].step) {
      for (const beat of beats) {
        const n = sentences(beat.narration).length
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const run = buildTrace([[1, 1, 0], [1, 1, 1]])
  const expected = { 'impl-setup': 'setup', 'impl-heights': 'heights', 'impl-extend': 'extend', 'impl-count': 'count', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
    assert.equal(beats.length, run.frames.filter(f => f.phase === phase).length, id)
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, grid] of Object.entries(edgeExamples)) {
    const answer = buildTrace(grid).result
    assert.equal(answer, bruteForce(grid), id)
    const text = getLearningSteps({ scene: { id, title: id }, run: null })[0].narration
    assert.ok(text.includes(`The answer is ${answer}.`), `${id}: ${text}`)
  }
})

test('the page examples are parseable, unique, and at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.deepEqual(parseInput(input), JSON.parse(input))
})
