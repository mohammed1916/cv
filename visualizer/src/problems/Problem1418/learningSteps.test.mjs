import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeRun, getLearningSteps, normalised } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = guide.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes ?? []
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const run = orders => ({ input: orders, ...buildTrace(orders) })
const EDGE_IDS = [
  'edge-single-order', 'edge-one-food', 'edge-repeated-food', 'edge-same-customer',
  'edge-numeric-table-order', 'edge-leading-zeros', 'edge-missing-cell', 'edge-order-limits',
]
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('the guided stages appear in the required order', () => {
  assert.deepEqual(stages.map(stage => stage.id), [
    'problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough',
  ])
})

test('the requirements stage has at least eight scenes and every edge case has its own scene', () => {
  const ids = scenesOf('requirements').map(scene => scene.id)
  assert.ok(ids.length >= 8)
  for (const id of EDGE_IDS) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('stage minimums: intuition 3, alternatives 3, selection 1, implementation 5', () => {
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 5)
})

test('every scene has a short id and title, and every id is unique', () => {
  for (const scene of allScenes) {
    assert.match(scene.id, /^[a-z][a-z0-9-]*$/, scene.id)
    assert.ok(scene.title, scene.id)
  }
  assert.equal(new Set(allScenes.map(scene => scene.id)).size, allScenes.length)
})

test('every text scene yields at least one beat with 2 to 4 sentences of narration', () => {
  for (const scene of allScenes) {
    if (scene.source === 'algorithm-trace') continue
    if (scenesOf('implementation').includes(scene)) continue
    const beats = getLearningSteps({ scene, run: run(edgeExamples.repeatedFood) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('every scene in the guide yields beats when given a run', () => {
  const current = run(edgeExamples.numericOrder)
  for (const scene of allScenes) {
    assert.ok(getLearningSteps({ scene, run: current }).length >= 1, scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run(normalised(edgeExamples.numericOrder))
  const count = getLearningSteps({ scene: { id: 'count-orders', title: 'Count' }, run: current })
  assert.equal(count.length, current.input.length + 1)
  assert.ok(count.every(beat => beat.step.phase === 'read'))
  const foods = getLearningSteps({ scene: { id: 'sort-foods', title: 'Foods' }, run: current })
  assert.ok(foods.length === 1 && foods.every(beat => beat.step.phase === 'foods'))
  const tables = getLearningSteps({ scene: { id: 'sort-tables', title: 'Tables' }, run: current })
  assert.ok(tables.length === 1 && tables.every(beat => beat.step.phase === 'tables'))
  const fill = getLearningSteps({ scene: { id: 'fill-rows', title: 'Fill' }, run: current })
  assert.ok(fill.length >= 2 && fill.every(beat => beat.step.phase === 'fill'))
  const done = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'result')
})

test('edge-case examples give the answers their scenes state', () => {
  assert.deepEqual(edgeRun('single').result, [['Table', 'Soup'], ['1', '1']])
  assert.deepEqual(edgeRun('oneFood').result, [['Table', 'Tea'], ['4', '2'], ['9', '1']])
  assert.deepEqual(edgeRun('repeatedFood').result, [['Table', 'Soup'], ['2', '3']])
  assert.deepEqual(edgeRun('sameCustomer').result, [['Table', 'Pie', 'Tea'], ['3', '2', '1']])
  assert.deepEqual(edgeRun('numericOrder').result.slice(1).map(row => row[0]), ['2', '9', '10'])
  assert.deepEqual(edgeRun('leadingZeros').result, [['Table', 'Bread', 'Soup'], ['7', '1', '1']])
  assert.deepEqual(edgeRun('missingCell').result, [['Table', 'Bread', 'Soup'], ['1', '0', '1'], ['2', '1', '0']])
})

test('the order-count limits match the parser', () => {
  const order = ['Ana', '1', 'Soup']
  assert.equal(parseInput(JSON.stringify([order])).length, 1)
  assert.equal(parseInput(JSON.stringify(Array.from({ length: 500 }, () => order))).length, 500)
  assert.throws(() => parseInput('[]'))
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 501 }, () => order))))
})
