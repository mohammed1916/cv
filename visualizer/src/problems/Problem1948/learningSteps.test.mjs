import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeDemo, remainingText, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = paths => ({ input: { paths }, ...buildTrace({ paths }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const key = list => list.map(p => p.join('/')).sort()

const EXPECTED = {
  leaves: [['x'], ['y']],
  differentSubtrees: [['a'], ['a', 'x'], ['b'], ['b', 'y']],
  identicalPair: [],
  nested: [['p'], ['p', 'q'], ['s']],
  onlyInner: [['a'], ['b'], ['b', 'w']],
  childOrder: [],
}

test('every requirement edge case has its own scene', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 8)
  for (const id of ['edge-leaves', 'edge-different-subtrees', 'edge-identical-pair', 'edge-subfolder',
    'edge-nested', 'edge-only-inner', 'edge-child-order', 'edge-empty']) assert.ok(requirements.includes(id), id)
})

test('every requirement edge scene yields a beat and names the folders that remain', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: null })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
    const demo = edgeDemo(scene.id)
    if (demo) assert.ok(beats[0].narration.includes(`Remaining folders: ${remainingText(demo.result)}`), scene.id)
  }
})

test('authored edge examples produce the answers the scenes describe', () => {
  for (const [name, paths] of Object.entries(edgeExamples)) {
    assert.deepEqual(key(buildTrace({ paths }).result), key(EXPECTED[name]), name)
  }
  assert.deepEqual(key(edgeDemo('edge-nested').result), key(EXPECTED.nested))
  assert.deepEqual(key(edgeDemo('edge-only-inner').result), key(EXPECTED.onlyInner))
  assert.equal(edgeDemo('edge-empty'), null)
})

test('edge examples stay within the parser domain and the six-input limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const paths of Object.values(edgeExamples)) assert.deepEqual(parseInput(JSON.stringify(paths)).paths, paths)
})

test('the empty path list is rejected by the parser', () => {
  assert.throws(() => parseInput('[]'), /1 to 12 folder paths/)
})

test('implementation beats come from frames of the matching phase', () => {
  const current = run(edgeExamples.identicalPair)
  for (const id of ['build', 'signature', 'mark', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    const frames = current.frames.filter(frame => frame.phase === id)
    if (frames.length) {
      assert.equal(beats.length, frames.length, id)
      beats.forEach((beat, i) => assert.equal(beat.step, frames[i], id))
    }
  }
  const marks = getLearningSteps({ scene: { id: 'mark', title: 'Mark' }, run: current })
  assert.ok(marks.some(beat => beat.step?.message.includes('is a duplicate')))
})

test('every scene narrates each beat in two to four sentences', () => {
  const current = run(edgeExamples.nested)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('remainingText lists paths or reports none', () => {
  assert.equal(remainingText([]), 'none')
  assert.equal(remainingText([['a'], ['a', 'x']]), '/a /a/x')
})
