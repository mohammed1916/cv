// Guided-story scenes for Problem 203. Each picture is the normal-view RemoveLinkedListScene,
// drawn from the trace frames of the same run the walkthrough uses. No frame data is invented here.
import RemoveLinkedListScene from './RemoveLinkedListScene'

// Scene id -> the trace phases it shows, and the narration written for this repository.
const SCENES = {
  'start-dummy': {
    title: 'Start with a dummy node',
    phases: ['init'],
    text: 'A dummy node sits in front of the head, and prev begins on it. The head can now be removed with the same steps as any other node, so no special case is needed.',
  },
  'check-node': {
    title: 'Inspect the node after prev',
    phases: ['check'],
    text: 'The walk reads prev.next, which is the node to decide about now, and compares its value with val. Only that value decides whether the node stays.',
  },
  'remove-node': {
    title: 'Unlink a matching node',
    phases: ['remove'],
    text: 'When the value equals val, prev.next jumps over the node. prev does not move, so the node after the removed one is inspected next. Consecutive matches, including at the head, are handled the same way.',
  },
  'keep-node': {
    title: 'Keep a differing node',
    phases: ['keep'],
    text: 'When the value differs from val, the node belongs in the answer. prev moves onto it, so any node linked later will follow it.',
  },
  'done-result': {
    title: 'Return the list after the dummy',
    phases: ['done'],
    text: 'prev.next is empty, so every node has been inspected. The list that follows the dummy node is the answer, and the dummy itself is discarded.',
  },
}

export const SCENE_IDS = Object.keys(SCENES)

// Beats for one scene: one beat per matching trace frame, each carrying its frame for the picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = SCENES[scene?.id]
  if (!spec) return []
  return run.frames
    .filter(frame => spec.phases.includes(frame.phase))
    .map(frame => ({ title: spec.title, narration: `${spec.text} ${frame.message}`, frame }))
}

export default function LearningScenes({ stage, scene, beat, run }) {
  const spec = SCENES[scene?.id]
  if (!spec) return <p>{scene?.title ?? ''}</p>
  const frame = beat?.frame ?? run?.frames.find(item => spec.phases.includes(item.phase))
  if (!frame) return <p>{spec.text}</p>
  return <div>
    <p>{spec.text}</p>
    <RemoveLinkedListScene run={run} step={frame} />
  </div>
}
