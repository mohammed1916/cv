// Scenes for the guided story. Each scene is one kind of frame from the same trace the walkthrough uses,
// and the tree picture is drawn from that frame's snapshot. The code line shown is the frame's activeLine.
import InvertTreeScene from './InvertTreeScene';
import { code } from './algorithm';

// Maps a trace frame to the scene that shows it.
function sceneIdFor(frame) {
  switch (frame.phase) {
    case 'init': return 'start';
    case 'visit': return frame.node === null ? 'null-check' : 'visit';
    case 'swap': return 'swap';
    case 'descend': return 'descend';
    case 'return': return 'return';
    case 'done': return 'done';
    default: return null;
  }
}

export const scenes = [
  { id: 'start', title: 'Start at the root', description: 'The method is called on the root. An empty tree has nothing to swap.' },
  { id: 'null-check', title: 'Stop at a missing child', description: 'A null node has no subtree, so the call returns at once.' },
  { id: 'visit', title: 'Visit a real node', description: 'A node that is not null has children, so the call continues to the swap.' },
  { id: 'swap', title: 'Swap the children', description: 'The left and right children of this node exchange places.' },
  { id: 'descend', title: 'Mirror each child subtree', description: 'Each child becomes the root of a subtree, and the same method runs on it.' },
  { id: 'return', title: 'Subtree finished', description: 'Both children are mirrored, so this call returns to its parent.' },
  { id: 'done', title: 'Mirrored tree', description: 'Every node has had its children swapped. The mirrored level order is shown.' },
];

// One beat per matching frame, so the walkthrough steps through each operation in order.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  return run.frames
    .filter(frame => sceneIdFor(frame) === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why ?? frame.message, frame }));
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames.find(item => sceneIdFor(item) === scene.id);
  if (!frame) return <p>{scene.description}</p>;
  const line = code[frame.activeLine - 1];
  return <div className="p226-scene" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <p style={{ margin: 0 }}><b>Code line {frame.activeLine}:</b> <code>{line}</code></p>
    <InvertTreeScene run={run} step={frame} />
    {frame.compare && <p style={{ margin: 0, fontSize: 13 }}>
      Compare <b>{String(frame.compare.left.value)}</b> {frame.compare.op} <b>{String(frame.compare.right.value)}</b>: {frame.compare.verdict}
    </p>}
    <p style={{ margin: 0, fontSize: 13 }}>{frame.why}</p>
  </div>;
}
