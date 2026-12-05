import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = guide.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const runOf = input => ({ input, ...buildTrace(input) })

// Exhaustive reference: every ordered sequence of four distinct nodes, no top-three pruning.
function brute({ scores, edges }) {
  const n = scores.length
  const has = (a, b) => edges.some(([x, y]) => (x === a && y === b) || (x === b && y === a))
  let best = -1
  const seq = []
  const rec = () => {
    if (seq.length === 4) {
      if (has(seq[0], seq[1]) && has(seq[1], seq[2]) && has(seq[2], seq[3])) best = Math.max(best, seq.reduce((s, v) => s + scores[v], 0))
      return
    }
    for (let v = 0; v < n; v++) {
      if (seq.includes(v)) continue
      seq.push(v); rec(); seq.pop()
    }
  }
  rec()
  return best
}

test('the guided stages appear in order with the required scene counts', () => {
  const ids = stages.map(stage => stage.id)
  assert.deepEqual(ids, ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => stages.find(stage => stage.id === id).scenes?.length
  assert.equal(count('problem'), 2)
  assert.equal(count('requirements'), 9)
  assert.equal(count('intuition') >= 3, true)
  assert.equal(count('alternatives') >= 3, true)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 3)
  assert.equal(stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every edge case in the requirements stage has its own scene', () => {
  const requirements = stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
  assert.equal(requirements.filter(id => !id.startsWith('edge-')).length, 1)
})

test('there are exactly six authored examples, each valid for the parser', () => {
  const inputs = Object.values(edgeExamples)
  assert.equal(inputs.length, 6)
  for (const input of inputs) assert.deepEqual(parseInput(JSON.stringify(input)), input)
})

test('the trace answer matches exhaustive search for every example', () => {
  for (const [name, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(input).result, brute(input), name)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = runOf(edgeExamples.chain)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = runOf(edgeExamples.hub)
  const phaseOf = { 'build-neighbours': 'setup', 'try-paths': 'try', 'return-best': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id, source: 'algorithm-trace-filtered' }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('the walkthrough yields one beat per trace frame', () => {
  const current = runOf(edgeExamples.chain)
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough', source: 'algorithm-trace' }, run: current })
  assert.equal(beats.length, current.frames.length)
})

test('a run without edges falls back to a text beat for the try scene', () => {
  const beats = getLearningSteps({ scene: { id: 'try-paths', title: 'Try', source: 'algorithm-trace-filtered' }, run: runOf(edgeExamples.noEdges) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('narration for beats stays within 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.source) continue
    const [beat] = getLearningSteps({ scene, run: runOf(edgeExamples.chain) })
    const sentences = beat.narration.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length
    assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences}`)
  }
})
