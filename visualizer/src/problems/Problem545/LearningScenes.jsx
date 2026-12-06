// Guided story for Problem 545. Every beat is one real trace frame from algorithm.js, so the picture and the
// narration always describe the same state. The tree picture is the existing normal-view scene, reused as is.
import BoundaryOfBinaryTreeScene from './BoundaryOfBinaryTreeScene'
import { phases } from './algorithm'

const PHASE_TITLE = Object.fromEntries(phases.map(phase => [phase.id, phase.label]))

// Narration is written from the frame's state (marks, cursor, lists), not from the solver's internal text.
function narrate(frame, run) {
  const { phase, cursor, marks = {}, boundary = [], rightList, reversedList } = frame
  const mark = cursor === null || cursor === undefined ? undefined : marks[cursor]
  switch (phase) {
    case 'init':
      return 'Before any walking, plan three passes: the left edge from the top, every leaf from left to right, and the right edge read from the bottom up.'
    case 'root':
      return `The root goes into the answer first, as the boundary's opening value. The leaf pass will skip it later so it is not listed twice. The boundary now holds ${boundary.length} value.`
    case 'left_boundary':
      if (cursor === null || cursor === undefined) return 'The root has no left child, so the left edge adds nothing.'
      if (mark === 'left') return 'This node has at least one child, so it is an internal node on the left edge. Record it, then step to its left child, or to its right child when the left one is missing.'
      return 'This node has no children, so it is a leaf. The left walk stops here, and the leaf pass will record it in its proper place.'
    case 'leaves':
      if (mark === 'leaf') return `This leaf is reached first in the left-to-right order of the whole tree, so it is appended now. The boundary has ${boundary.length} values so far.`
      return 'Scan the whole tree left to right. Internal nodes are passed over, because the edge passes already handled them, and every leaf except the root is appended as it is reached.'
    case 'right_boundary':
      if (cursor === null || cursor === undefined) return 'The root has no right child, so the right edge is empty and nothing is collected from it.'
      if (mark === 'right') return 'This internal node sits on the right edge. It is stored top-down for now, and it will be reversed before it joins the answer.'
      return 'This node is a leaf, so the right walk stops. It was already collected by the leaf pass, so it is not added again.'
    case 'reverse':
      return rightList?.length
        ? `The right edge was collected top-down: [${rightList.join(', ')}]. Reversing it gives the bottom-up order [${reversedList.join(', ')}] that the answer needs.`
        : 'The right edge is empty, so reversing it changes nothing.'
    case 'done':
      return `Join the boundary with the reversed right edge. The final answer is [${frame.result.join(', ')}], which is ${frame.result.length} values from a tree of ${run?.input?.length ?? 0} entries.`
    default:
      return 'Nothing to show for this step.'
  }
}

// One beat per trace frame, in trace order. The scene receives the frame directly, so no state is recomputed here.
export function getLearningSteps({ scene, run } = {}) {
  if (!run?.frames?.length) return []
  return run.frames.map(frame => ({
    title: PHASE_TITLE[frame.phase] ?? frame.phase,
    narration: narrate(frame, run),
    frame,
    scene,
  }))
}

export default function LearningScenes({ beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame
  if (!run || !frame) return <p role="status">Enter valid input to see this scene.</p>
  return <>
    <BoundaryOfBinaryTreeScene run={run} step={frame} />
    <p role="status">{beat.narration ?? narrate(frame, run)}</p>
  </>
}
