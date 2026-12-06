// Scenes for the guided story. Every picture is drawn from frames of a real run (or a scripted run for scenes the input never reaches).
import RandomNodeScene from './RandomNodeScene'
import { buildTrace, parseInput, sampleWithDraws } from './algorithm'

// Scene IDs in story order. The shared storyGuide wiring can reference these IDs.
export const SCENES = [
  { id: 'problem', title: 'Understand the problem' },
  { id: 'req-one-pass', title: 'One pass, unknown length' },
  { id: 'req-equal-chance', title: 'Equal chance for every node' },
  { id: 'impl-start', title: 'Start the walk' },
  { id: 'impl-visit', title: 'Count the node' },
  { id: 'impl-draw', title: 'Draw and compare' },
  { id: 'impl-replace', title: 'Keep this node' },
  { id: 'impl-advance', title: 'Move on' },
  { id: 'impl-done', title: 'Return the kept value' },
  { id: 'intuition-odds', title: 'Why 1 / count works' },
  { id: 'edge-single-node', title: 'One node' },
  { id: 'edge-duplicates', title: 'Repeated values' },
  { id: 'edge-long-list', title: 'Long list' },
  { id: 'alt-store-all', title: 'Store every node' },
  { id: 'chosen-strategy', title: 'Chosen strategy' },
]

const EDGE_INPUTS = {
  'edge-single-node': '{"values":[7]}',
  'edge-duplicates': '{"values":[4,4,4,9]}',
  'edge-long-list': '{"values":[3,1,4,1,5,9,2,6,5,3,5,8,9,7,9,3]}',
}

// Scripted draws give a run in which nodes 0, 1 and 3 each replace the result. Used when the input never reaches a case.
function withInput(values, frames, result, resultIndex) {
  return { input: { values }, frames, result, resultIndex }
}
const SCRIPTED_VALUES = [10, 20, 30, 40]
const SCRIPTED = (() => {
  const script = [1, 1, 2, 1]
  const run = sampleWithDraws(SCRIPTED_VALUES, count => script[count - 1])
  return withInput(SCRIPTED_VALUES, run.frames, run.result, run.resultIndex)
})()

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the result empty and the walk at the head, because no node has been seen yet.',
  'impl-visit': 'Each visit adds one to count, so count is the position of this node in the list.',
  'impl-draw': 'Draw a number from 1 to count and compare it with 1. Only a draw of 1 keeps this node.',
  'impl-replace': 'The draw was 1, so this node replaces the kept value and the old value is dropped.',
  'impl-advance': 'The decision for this node is final, so the walk moves to the next node.',
  'impl-done': 'The list has no nodes left, so the value kept after the last draw is returned.',
}

// Picks the frames of one phase from the user's run, or from the scripted run when the input has none.
function framesFor(run, phase) {
  const own = run.frames.filter(frame => frame.phase === phase)
  if (own.length) return { sampleRun: run, frames: own }
  return { sampleRun: SCRIPTED, frames: SCRIPTED.frames.filter(frame => frame.phase === phase) }
}

const finalFrame = sampleRun => sampleRun.frames.at(-1)

// Narration for every scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'problem': 'You are given a singly linked list, and getRandom must return one node value at random. Every node must have the same chance of being returned. The list length is not known in advance, so the answer must be found in one pass.',
  'req-one-pass': 'The list can only be read from the head, so its length is unknown until the end. Storing the length first would need a second walk. The method must decide the answer while it walks.',
  'req-equal-chance': 'For a list of n nodes, each node must be returned with probability 1 / n. A rule that always keeps the first or last node would break this. The rule must treat every node the same.',
  'intuition-odds': 'When node i is visited, it is kept with probability 1 / i. Each later node takes over with its own chance, so an earlier node survives only if no later node replaces it. Multiplying these survival chances gives 1 / n for every node.',
  'edge-single-node': 'With one node, the only draw is from 1 to 1, which is always 1. The node is kept at once and returned. This checks that the code never needs a second node.',
  'edge-duplicates': 'Repeated values are different nodes, so each position has its own chance. Here the value 4 appears three times and can be returned three different ways. The returned value is the same, but the chance is shared by the positions.',
  'edge-long-list': 'A longer list shows the count growing one step at a time. Each node is checked once, and the kept value can change many times along the way. The final result is still one value chosen with equal chance.',
  'alt-store-all': 'One alternative stores every value in an array and then picks a random index. This is simple and fair, but it uses O(n) extra space. The reservoir method avoids that storage.',
  'chosen-strategy': 'The chosen method is reservoir sampling. It walks the list once, uses one counter and one kept value, and so takes O(n) time with O(1) extra space. Each node is decided with the chance 1 / count.',
}

// Helper that builds one beat for a scene. The sampleRun field tells the visual which run the frame belongs to.
function beat(scene, narration, sampleRun, frame) {
  return { title: scene.title, narration, frame, sampleRun }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phaseFor = {
    'impl-start': 'start', 'impl-visit': 'visit', 'impl-draw': 'draw',
    'impl-replace': 'replace', 'impl-advance': 'advance', 'impl-done': 'done',
  }
  if (phaseFor[scene.id]) {
    const { sampleRun, frames } = framesFor(run, phaseFor[scene.id])
    return frames.map(frame => beat(scene, `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, sampleRun, frame))
  }
  if (EDGE_INPUTS[scene.id]) {
    const sample = buildTrace(parseInput(EDGE_INPUTS[scene.id]))
    return [beat(scene, SCENE_TEXT[scene.id], sample, finalFrame(sample))]
  }
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const sampleRun = run.frames.length ? run : SCRIPTED
  return [beat(scene, text, sampleRun, finalFrame(sampleRun))]
}

export default function RandomNodeLearningScene({ beat: current, run }) {
  const sampleRun = current?.sampleRun ?? run
  const step = current?.frame ?? finalFrame(sampleRun)
  if (!sampleRun || !step) return null
  return <div className="rn-learning">
    <RandomNodeScene run={sampleRun} step={step} />
  </div>
}
