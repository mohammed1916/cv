import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const indexSource = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
const stage = id => guide.stages.find(item => item.id === id)
const sceneIds = id => stage(id).scenes.map(scene => scene.id)

// A representative user run, taken from the first authored example.
const sample = buildTrace(parseInput('{"s":"planet","shift":[[0,7],[1,2]]}'))
const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(part => part.trim()).length

test('1427 stages run in the required order with the walkthrough last', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  const ids = guide.stages.flatMap(item => (item.scenes ?? []).map(scene => scene.id))
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('1427 requirements cover every edge case scene, at least eight', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8)
  for (const edge of EDGE_CASES) assert.ok(ids.includes(edge.id), `missing ${edge.id}`)
  assert.equal(ids.length, EDGE_CASES.length)
})

test('1427 edge examples give the answers their scenes state', () => {
  for (const edge of EDGE_CASES) {
    const result = buildTrace({ s: edge.s, shift: edge.shift }).result
    assert.equal(result, edge.expected, edge.id)
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: null })
    assert.ok(beat.narration.includes(`"${edge.expected}"`), `${edge.id} narration states its answer`)
  }
})

test('1427 edge examples pass the parser and stay inside its limits', () => {
  for (const edge of EDGE_CASES) parseInput(JSON.stringify({ s: edge.s, shift: edge.shift }))
})

test('1427 intuition and alternatives have at least the required scenes', () => {
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
})

test('1427 every scene yields at least one beat for the sample run', () => {
  for (const item of guide.stages) {
    if (item.source === 'algorithm-trace') continue
    for (const scene of item.scenes) {
      const beats = getLearningSteps({ scene, run: sample })
      assert.ok(beats.length >= 1, `${scene.id} has a beat`)
    }
  }
})

test('1427 text beats have two to four full sentences', () => {
  for (const item of guide.stages) {
    if (item.source === 'algorithm-trace') continue
    for (const scene of item.scenes) {
      for (const beat of getLearningSteps({ scene, run: sample })) {
        const count = sentenceCount(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences in "${beat.narration}"`)
      }
    }
  }
})

test('1427 implementation beats come from the matching trace phase', () => {
  const expected = { 'start-state': 'start', 'add-operation': 'operation', 'reduce-net': 'normalise', 'rotate-once': 'rotate', 'report-result': 'done' }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    const frames = sample.frames.filter(frame => frame.phase === expected[scene.id])
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], `${scene.id} beat ${i} uses its frame`))
  }
})

test('1427 only the solver-visible frame phases are used', () => {
  const phases = new Set(sample.frames.map(frame => frame.phase))
  assert.deepEqual([...phases].sort(), ['done', 'normalise', 'operation', 'rotate', 'start'])
})

test('1427 route uses StepModeWorkspace and not the bare workspace', () => {
  assert.match(indexSource, /StepModeWorkspace/)
  assert.doesNotMatch(indexSource, /AlgorithmWorkspace/)
  assert.match(indexSource, /renderLearningScene=/)
})

test('1427 authored examples are unique, parse, and number at most six', () => {
  const inputs = [...indexSource.matchAll(/input: '([^']*)'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) parseInput(input)
})
