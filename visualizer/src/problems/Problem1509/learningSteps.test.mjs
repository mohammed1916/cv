import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const tutorial = guide.guidedTutorial
const scenesOf = id => tutorial.stages.find(stage => stage.id === id).scenes
const allScenes = tutorial.stages.flatMap(stage => stage.scenes ?? [])
const DEFAULT_RUN = buildTrace([12, -4, 30, 7, 19, -8, 3])

// Brute force over every set of three changes: the rest of the values set the range.
function oracle(nums) {
  const n = nums.length
  if (n <= 4) return 0
  let best = Infinity
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) {
    let lo = Infinity, hi = -Infinity
    nums.forEach((v, i) => { if (i !== a && i !== b && i !== c) { lo = Math.min(lo, v); hi = Math.max(hi, v) } })
    best = Math.min(best, hi - lo)
  }
  return best
}

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0)

test('stages run in the required order', () => {
  assert.deepEqual(tutorial.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(tutorial.stages.at(-1).source, 'algorithm-trace')
})

test('scene ids are unique and every scene has a title', () => {
  const ids = allScenes.filter(scene => scene.id).map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const scene of allScenes.filter(s => s.id)) assert.ok(scene.title, scene.id)
})

test('requirements include at least eight edge scenes, each with its own example', () => {
  const edgeScenes = scenesOf('requirements')
  assert.ok(edgeScenes.length >= 8)
  const inputs = new Set()
  for (const scene of edgeScenes) {
    assert.ok(EDGE_CASES[scene.id], `missing edge example for ${scene.id}`)
    inputs.add(JSON.stringify(EDGE_CASES[scene.id].input))
  }
  assert.equal(inputs.size, edgeScenes.length)
})

test('every scene yields at least one beat', () => {
  for (const scene of allScenes.filter(s => s.id && s.id !== 'walkthrough')) {
    const beats = getLearningSteps({ scene, run: DEFAULT_RUN })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
  }
})

test('text scenes narrate two to four full sentences', () => {
  for (const scene of allScenes.filter(s => s.id && !s.id.startsWith('impl-'))) {
    for (const beat of getLearningSteps({ scene, run: DEFAULT_RUN })) {
      const count = sentences(beat.narration).length
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const phaseOf = { 'impl-setup': 'setup', 'impl-sort': 'sort', 'impl-window': 'window', 'impl-best': 'best', 'impl-done': 'done' }
  for (const scene of scenesOf('implementation').filter(s => phaseOf[s.id])) {
    const beats = getLearningSteps({ scene, run: DEFAULT_RUN })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phaseOf[scene.id], scene.id)
    }
    const expected = DEFAULT_RUN.frames.filter(frame => frame.phase === phaseOf[scene.id]).length
    if (expected) assert.equal(beats.length, expected, scene.id)
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    assert.equal(buildTrace(edge.input).result, edge.answer, id)
    assert.equal(oracle(edge.input), edge.answer, `${id} oracle`)
    const beat = getLearningSteps({ scene: { id, title: id }, run: DEFAULT_RUN })[0]
    assert.ok(beat.narration.includes(`the answer is ${edge.answer}.`), id)
  }
})

test('definition examples parse, are unique, and number at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
})

test('the greedy alternative is wrong on the input its scene names', () => {
  const nums = [-16, -3, -17, 12, 11, 9, -12]
  const peel = values => {
    const a = [...values].sort((x, y) => x - y)
    for (let t = 0; t < 3 && a.length > 1; t++) {
      const low = a[1] - a[0], high = a[a.length - 1] - a[a.length - 2]
      if (low >= high) a.shift(); else a.pop()
    }
    return a.length ? a[a.length - 1] - a[0] : 0
  }
  assert.ok(peel(nums) > buildTrace(nums).result)
})
