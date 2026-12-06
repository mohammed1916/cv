// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput } from './algorithm'

// Authored inputs for the edge scenes. They are our own examples, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-empty', label: 'Empty list', input: '[]' },
  { sceneId: 'edge-single', label: 'One node', input: '[7]' },
  { sceneId: 'edge-equal', label: 'Equal values', input: '[4,4,1,4]' },
]

const TEXT = {
  'input-output': 'The input is a linked list of integers. The output is the same list with its values in ascending order, so the nodes are rearranged rather than replaced.',
  'expected-answer': 'Every value stays in the list, and the final list is sorted from head to tail. Duplicates are kept, so each repeated value appears as many times as it did at the start.',
  'split-idea': 'Merge sort splits the list at its middle, sorts each half the same way, and merges the two sorted halves. A list with one node is already sorted, so the splitting stops there.',
  'split-middle': 'Slow moves one node at a time and fast moves two. When fast reaches the end, slow sits at the middle, and the link after slow is cut so the list becomes two separate lists.',
  'merge-compare': 'Two sorted runs are merged by looking only at their front nodes. The smaller front value is attached to the merged list, and that run moves on to its next node.',
  'merge-rest': 'When one run runs out, the other run is already sorted, so its remaining nodes are attached as one piece without more comparisons.',
  'done-result': 'Every merge kept its values in order, so the whole list is sorted once the final merge finishes.',
  'chosen-strategy': 'Splitting takes O(log n) levels, and each level merges every node once, so the total time is O(n log n). The merge only relinks nodes, so no extra list of values is needed.',
}

const sceneTitles = {
  'input-output': 'Input and output',
  'expected-answer': 'Expected answer',
  'split-idea': 'Split and merge',
  'split-middle': 'Find the middle and cut',
  'merge-compare': 'Merge by front nodes',
  'merge-rest': 'Attach the leftover run',
  'done-result': 'Sorted result',
  'chosen-strategy': 'Why this is O(n log n)',
  'edge-empty': 'Edge: empty list',
  'edge-single': 'Edge: one node',
  'edge-equal': 'Edge: equal values',
}

const traceFor = text => buildTrace(parseInput(text))

// Returns the beats for one scene. A beat is { title, narration, frame? }. Frame beats reuse the real trace.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const title = sceneTitles[id] || scene.title
  const frames = run.frames
  const pick = (test, from = frames) => from.filter(test).map(frame => ({ title, narration: frame.message, frame }))

  if (TEXT[id]) {
    if (id === 'split-middle') return pick(f => f.phase === 'split').map(b => ({ ...b, narration: `${TEXT[id]} ${b.narration}` }))
    if (id === 'merge-compare') return pick(f => f.phase === 'merge' && f.compare)
    if (id === 'merge-rest') return pick(f => f.phase === 'merge' && !f.compare)
    if (id === 'done-result') return pick(f => f.phase === 'done').map(b => ({ ...b, narration: `${TEXT[id]} ${b.narration}` }))
    return [{ title, narration: TEXT[id] }]
  }
  const edge = edgeExamples.find(item => item.sceneId === id)
  if (edge) {
    const sample = traceFor(edge.input)
    return [{ title, narration: `${edge.label}: ${sample.frames.at(-1).message} Sorting this case shows the base case or a trivial merge.`, frame: sample.frames.at(-1) }]
  }
  return []
}

// Draws the list nodes for the frame in this beat, or the whole run for text scenes.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  const values = run?.input || []
  if (!frame) {
    const shown = scene.id === 'expected-answer' || scene.id === 'done-result' || scene.id === 'chosen-strategy' ? run.result : values
    return <StackLane title={scene.id === 'input-output' ? 'Input list' : 'List values'} items={shown.map(String)} />
  }
  if (frame.phase === 'split') {
    return <StackLane title="Current list" items={(frame.scene.segment || []).map(String)}
      note={`slow at ${frame.scene.slow}, fast at ${frame.scene.fast}`} />
  }
  if (frame.phase === 'merge') {
    return <>
      <StackLane title="Left run" items={(frame.scene.left || []).map(String)} />
      <StackLane title="Right run" items={(frame.scene.right || []).map(String)} />
      <StackLane title="Merged so far" items={(frame.scene.merged || []).map(String)} />
    </>
  }
  return <StackLane title={frame.phase === 'done' ? 'Sorted list' : 'Current list'} items={(frame.scene.segment || run.result || []).map(String)} />
}
