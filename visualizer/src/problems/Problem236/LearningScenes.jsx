// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene is one operation of the recursive search, so the tree state matches the code line being read.
import LCABinaryTreeScene from './LCABinaryTreeScene'

// Narration written for each phase of the search. The frame's own `why` text is appended to it.
const PHASE_TEXT = {
  start: 'Call the recursive search on the root. Every call follows the same steps, so the root is handled first.',
  empty: 'The current position holds no node, so this call returns null. Nothing is searched below an empty position.',
  'found-target': 'This node is p or q, so the call returns it immediately. The targets below it are not searched from here.',
  'recurse-left': 'The node is not a target, so the search asks its left subtree for an answer before deciding anything.',
  'recurse-right': 'The left answer is now known. The same question is asked of the right subtree.',
  'lca-found': 'Both children returned a node, so this node is where the two targets meet. It is the lowest common ancestor.',
  'pass-up': 'Only one side returned a node, so that node is passed up unchanged. The answer is still somewhere above or below it.',
  done: 'The root has returned, so the search is finished. The returned node is the answer.',
}

// One scene per search operation. Scene ids equal the phase ids, so each frame maps to exactly one scene.
export const SCENE_PHASES = Object.keys(PHASE_TEXT)

export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_PHASES.includes(scene.id)) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${frame.why}`, frame }))
}

function ComparePanel({ compare }) {
  if (!compare) return null
  return <div aria-label="Comparison" style={{ fontFamily: 'monospace', fontSize: 13, margin: '6px 0' }}>
    {compare.left.label}: <strong>{String(compare.left.value)}</strong> {compare.op} {compare.right.label}: <strong>{String(compare.right.value)}</strong>
    <div style={{ fontFamily: 'inherit', fontSize: 12, opacity: 0.85 }}>{compare.verdict}</div>
  </div>
}

// The `beat` is the step produced by getLearningSteps, so its frame drives the picture.
export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame
  if (!SCENE_PHASES.includes(scene.id)) return <p>{scene.description || 'This operation is not needed for the current input.'}</p>
  if (!frame) return <p>This step does not run for the current input.</p>
  return <div>
    <LCABinaryTreeScene run={run} step={frame} />
    <ComparePanel compare={frame.compare} />
    <p>{frame.message}</p>
  </div>
}
