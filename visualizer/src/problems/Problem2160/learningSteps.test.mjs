import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = num => ({ input: { num }, ...buildTrace({ num }) })

const stage = id => guide.stages.find(item => item.id === id)

test('requirements stage has the rule scene and eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'digit-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run(4441)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge-case scenes each yield a beat', () => {
  const current = run(1001)
  for (const scene of stage('requirements').scenes.filter(item => item.id.startsWith('edge-'))) {
    assert.equal(getLearningSteps({ scene, run: current }).length, 1, scene.id)
  }
})

test('authored edge examples are at most six and give the expected sums', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace({ num: edgeExamples.twoZeros }).result, 2)
  assert.equal(buildTrace({ num: edgeExamples.threeZeros }).result, 1)
  assert.equal(buildTrace({ num: edgeExamples.oneZero }).result, 15)
  assert.equal(buildTrace({ num: edgeExamples.repeated }).result, 58)
  assert.equal(buildTrace({ num: edgeExamples.allEqual }).result, 44)
  assert.equal(buildTrace({ num: edgeExamples.noZero }).result, 37)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(4441)
  const sort = getLearningSteps({ scene: { id: 'sort-digits', title: 'Sort' }, run: current })
  assert.ok(sort.length >= 1 && sort.every(beat => beat.step.phase === 'sort'))
  const deal = getLearningSteps({ scene: { id: 'deal-digits', title: 'Deal' }, run: current })
  assert.equal(deal.length, 2)
  assert.ok(deal.every(beat => beat.step.phase === 'assign'))
  const done = getLearningSteps({ scene: { id: 'return-sum', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.total, 58)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'return-sum', title: 'Return' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})

test('the trace minimum matches a brute-force split for every digit arrangement', () => {
  const brute = digits => {
    let best = Infinity
    const perms = arr => arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map(p => [x, ...p]))
    for (const [a, b, c, d] of perms(digits)) best = Math.min(best, (a * 10 + c) + (b * 10 + d))
    return best
  }
  for (const num of [1000, 1001, 1009, 1234, 2160, 4441, 5555, 7306, 9753, 9999]) {
    const digits = String(num).split('').map(Number)
    assert.equal(buildTrace({ num }).result, brute(digits), String(num))
  }
})
