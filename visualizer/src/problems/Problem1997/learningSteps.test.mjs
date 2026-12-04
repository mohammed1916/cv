import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = nextVisit => ({ input: nextVisit, ...buildTrace(nextVisit) })

// Independent oracle: simulate the walk day by day (small n only).
function oracle(nextVisit) {
  const n = nextVisit.length
  const visits = new Array(n).fill(0)
  let cur = 0, day = 0, seen = 1
  visits[0] = 1
  while (seen < n) {
    const next = visits[cur] % 2 === 1 ? nextVisit[cur] : (cur + 1) % n
    day++
    cur = next
    if (visits[cur] === 0) seen++
    visits[cur]++
  }
  return day
}

test('every edge case has its own requirement scene', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  const edgeScenes = requirements.filter(id => id.startsWith('edge-'))
  const { edgeCases } = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  assert.equal(edgeScenes.length, edgeCases.length)
  assert.ok(edgeScenes.length >= 8)
  assert.equal(new Set(edgeScenes).size, edgeScenes.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run([0, 1]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene except the trace walkthrough yields a beat for the current run', () => {
  const current = run([0, 0, 1, 2, 3])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('implementation scenes draw their beats from the frames of the matching phase', () => {
  const current = run([0, 0, 0, 3])
  for (const scene of stage('implementation').scenes) {
    const expected = current.frames.filter(frame => frame.phase === scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k], scene.id))
  }
})

test('authored teaching inputs are few and valid', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const nextVisit of Object.values(edgeExamples)) assert.doesNotThrow(() => parseInput(JSON.stringify(nextVisit)))
})

test('edge examples produce the answers their scenes describe', () => {
  const answers = {
    twoRooms: 2, allReturnZero: 14, selfReturn: 8, chainBack: 20, lastRoomZero: 8, largest: 4094,
  }
  for (const [key, answer] of Object.entries(answers)) {
    assert.equal(buildTrace(edgeExamples[key]).result, answer, key)
  }
  const sceneFor = { 'edge-two-rooms': 'twoRooms', 'edge-all-return-zero': 'allReturnZero', 'edge-self-return': 'selfReturn', 'edge-chain-back': 'chainBack', 'edge-last-room-zero': 'lastRoomZero', 'edge-largest-input': 'largest' }
  for (const [id, key] of Object.entries(sceneFor)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(`is ${answers[key]}`), id)
  }
})

test('small examples agree with the day-by-day simulation', () => {
  for (const [key, nextVisit] of Object.entries(edgeExamples)) {
    if (nextVisit.length > 6) continue
    assert.equal(buildTrace(nextVisit).result, oracle(nextVisit), key)
  }
  assert.equal(oracle(edgeExamples.largest), buildTrace(edgeExamples.largest).result)
})

test('the last room return does not change the answer', () => {
  assert.equal(buildTrace(edgeExamples.lastRoomZero).result, buildTrace(edgeExamples.selfReturn).result)
})

test('rejected edge inputs have a rejection narration', () => {
  assert.throws(() => parseInput('[0]'))
  assert.throws(() => parseInput('[0,2]'))
  const [oneRoom] = getLearningSteps({ scene: { id: 'edge-one-room', title: 'One room' }, run: null })
  const [badReturn] = getLearningSteps({ scene: { id: 'edge-bad-return', title: 'Bad return' }, run: null })
  assert.match(oneRoom.narration, /rejected/)
  assert.match(badReturn.narration, /rejected/)
})
