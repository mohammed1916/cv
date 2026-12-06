// Guided-story scenes for Problem 94. Each beat is one trace frame of the run, so the picture always
// matches the code line that the frame highlights.
import InorderTraversalScene from './InorderTraversalScene'
import { code } from './algorithm'

// Scene id -> the trace phases whose frames it shows, in order.
const SCENE_PHASES = {
  start: ['init'],
  'go-left': ['go_left'],
  'pop-visit': ['pop_visit'],
  'go-right': ['go_right'],
  finish: ['done'],
}

// Original wording for each scene. It describes the mechanic, not any problem statement.
export const SCENE_TEXT = {
  start: 'The stack starts empty and curr points at the root. The result list starts empty too.',
  'go-left': 'Each node we reach is pushed and parked on the stack, and we keep moving to its left child until there is none.',
  'pop-visit': 'When there is no left child to follow, the top of the stack is the next node in inorder. Pop it and record its value.',
  'go-right': 'After recording a node, its right subtree comes next, so curr moves to its right child and the left dive starts again.',
  finish: 'curr is null and the stack is empty, so every node has been recorded in left, node, right order.',
}

export const SCENE_IDS = Object.keys(SCENE_PHASES)

// Beats for one scene: the frames of its phases, each with the narration written by the algorithm.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${frame.why ?? ''} ${frame.message ?? ''}`.trim(), frame }))
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  const line = frame?.activeLine ? code[frame.activeLine - 1] : null
  return <div className="guided-learning__scene-body">
    <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
    {line && <pre aria-label="Code line for this step" style={{ margin: '8px 0', padding: '6px 10px', borderRadius: 6, background: 'var(--code-bg)', overflowX: 'auto' }}>
      <code>{`${frame.activeLine}  ${line}`}</code>
    </pre>}
    {frame && run?.tree && <InorderTraversalScene run={run} step={frame} />}
    {beat?.narration && <p>{beat.narration}</p>}
  </div>
}
