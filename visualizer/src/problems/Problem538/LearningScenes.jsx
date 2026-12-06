import GreaterTreeScene from './GreaterTreeScene';
import { phases } from './algorithm';

// Learning beats for Problem 538. Every beat points at one real frame from buildTrace, so the
// visual always shows the state the narration describes. The narration is written here,
// not taken from the statement.

const phaseLabel = new Map(phases.map(phase => [phase.id, phase.label]));

function originalOf(frame) {
  const current = frame.nodes.find(node => node.id === frame.focus);
  return current ? current.original : null;
}

function narrationFor(frame) {
  const key = originalOf(frame);
  switch (frame.phase) {
    case 'init':
      return 'We begin with a running total of zero. The walk starts at the root, and the total will grow as we go.';
    case 'enter':
      if (key === null) return 'This branch is empty, so there is no key to change. The call returns and the walk backtracks to the parent.';
      return `We arrive at the node holding ${key}. Before touching it, we must handle the keys that are larger than it.`;
    case 'right':
      return `Keys on the right of ${key} are all larger, so we walk that subtree first. When it finishes, the total holds their sum.`;
    case 'update':
      return `Add ${key} to the total. The total now equals the sum of ${key} and every key larger than it.`;
    case 'assign':
      return `Write the total back into this node. It now stores ${frame.total}, which is its new key.`;
    case 'left':
      return `Now the smaller keys on the left of ${key} are visited. They will receive totals that include this node and everything above it.`;
    case 'done':
      return `The walk is finished. Every key now holds the sum of itself and all larger keys, and the total is ${frame.total}.`;
    default:
      return frame.message;
  }
}

export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return [];
  return run.frames.map(frame => ({
    title: phaseLabel.get(frame.phase) ?? frame.phase,
    narration: narrationFor(frame),
    frame,
  }));
}

export default function LearningScene({ run, step }) {
  const frame = step ?? run?.frames?.[0];
  if (!frame) return null;
  return <GreaterTreeScene run={run} step={frame} />;
}
