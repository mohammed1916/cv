// Guided-learning scenes for Problem 156. Each implementation scene shows one kind of pointer
// update from the trace frames, drawn by the registered BinaryTreeUpsideDownScene, plus the
// pseudocode line that produced it. Every picture comes from the same run as the walkthrough.
import BinaryTreeUpsideDownScene from './BinaryTreeUpsideDownScene'
import { code } from './algorithm'

// One scene per kind of pointer update. Each id matches a trace phase.
export const SCENE_PHASES = {
  'impl-start': 'start',
  'impl-save-next': 'save_next',
  'impl-relink-left': 'relink_left',
  'impl-save-right': 'save_right',
  'impl-relink-right': 'relink_right',
  'impl-advance': 'advance',
  'impl-done': 'done',
}

const SCENE_TEXT = {
  'intro-spine': 'The left spine of the tree becomes the new right-hand chain. Each node on the spine is turned once, so the whole tree takes one walk down the left side.',
  'req-root': 'The original left child becomes the new root, and the original root becomes its right child. The answer is the node that ends up at the top of the flipped tree.',
  'edge-single-node': 'A single node has no left child, so the loop never runs. The root is returned as it is, which is the correct new root for this case.',
  'chosen-strategy': 'Walk down the left spine once, keeping three pointers: the current node, the previous node, and the saved right child. Each node is rewired in constant work, so the whole flip is O(n) time and O(1) extra space.',
}

// Scene text plus frame-driven beats. Frame beats use the trace's own why and message fields.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = SCENE_PHASES[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({
        title: scene.title,
        narration: `${frame.why} ${frame.message}`,
        frame,
      }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  const line = frame ? code[frame.activeLine - 1] : null
  if (!frame) {
    return <p>{beat?.narration || SCENE_TEXT[scene?.id] || ''}</p>
  }
  return <div className="guided-learning__pieces">
    {line && <pre aria-label="Current line" style={{ margin: '0 0 8px', fontFamily: 'monospace' }}><code>{line}</code></pre>}
    <BinaryTreeUpsideDownScene run={run} step={frame} />
  </div>
}
