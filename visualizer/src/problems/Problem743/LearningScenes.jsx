// Guided story scenes for Network Delay Time. Every picture and sentence is drawn from one real
// trace frame of the run (see algorithm.js buildTrace; the operation values live in frame.focus).
import NetworkDelayTimeScene from './NetworkDelayTimeScene';

const KINDS = ['seed', 'pop', 'stale', 'settle', 'keep', 'relax', 'push', 'answer', 'done'];
const TITLES = {
  seed: 'Start at the source',
  pop: 'Take the earliest waiting entry',
  stale: 'Skip an outdated entry',
  settle: 'Fix a node\'s arrival time',
  keep: 'A slower route changes nothing',
  relax: 'A faster route improves a time',
  push: 'Queue the new time',
  answer: 'The slowest arrival is the answer',
  done: 'Return the result',
};

const shown = value => (value === null || value === undefined ? 'no time yet' : `time ${value}`);
const timeAt = (frame, node) => frame.dist[node - 1];

// Narration written for this project from the frame's own numbers.
function narrate(frame, run) {
  const { d, u, v, w, old } = frame.focus ?? {};
  const waiting = frame.heap.length;
  switch (frame.kind) {
    case 'seed':
      return `The signal leaves node ${run.input.k} at time 0. That is the only arrival time we know, so it is the single entry in the waiting heap; every other node is still unreached.`;
    case 'pop':
      return `Node ${u} at time ${d} is the smallest entry waiting, so it comes out first. Delays are never negative, so nothing else in the heap could reach node ${u} sooner. ${waiting} ${waiting === 1 ? 'entry remains' : 'entries remain'}.`;
    case 'stale':
      return `This entry says node ${u} arrives at ${d}, but node ${u} was already fixed at ${shown(timeAt(frame, u))}. The entry belongs to a slower route found earlier, so we throw it away without looking at any edges.`;
    case 'settle':
      return `The entry for node ${u} matches its best time, ${d}, so node ${u} is now final. ${frame.settled.length} of ${run.input.n} nodes are fixed; next we try each edge leaving node ${u}.`;
    case 'keep':
      return `Edge ${u} to ${v} takes ${w}, so this route would reach node ${v} at ${d} + ${w} = ${d + w}. Node ${v} already has ${shown(timeAt(frame, v))}, which is no worse, so it stays as it is.`;
    case 'relax':
      return `Edge ${u} to ${v} takes ${w}, so node ${v} can be reached at ${d} + ${w} = ${d + w}. That beats ${shown(old)}, so node ${v}'s best time becomes ${timeAt(frame, v)}.`;
    case 'push':
      return `Node ${v} goes into the heap with time ${timeAt(frame, v)} so it can compete with the other waiting entries. Any older, slower entry for node ${v} is left in place and skipped later.`;
    case 'answer': {
      if (run.result < 0) {
        const missing = frame.dist.map((t, i) => (t === null ? i + 1 : null)).filter(x => x !== null);
        return `The heap is empty, but node${missing.length > 1 ? 's' : ''} ${missing.join(', ')} never received a time. The signal cannot reach every node, so the answer is -1.`;
      }
      return `Every node now has its fastest arrival time: ${frame.dist.map((t, i) => `${i + 1}:${t}`).join(', ')}. The whole network has heard the signal once the slowest node does, at time ${run.result}.`;
    }
    case 'done':
      return `All arrival times are final, so the function returns ${run.result}.`;
    default:
      return frame.message ?? '';
  }
}

// One beat per trace frame belonging to the scene. Unknown scene ids show every frame.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return [];
  const frames = KINDS.includes(scene?.id) ? run.frames.filter(frame => frame.kind === scene.id) : run.frames;
  return frames.map(frame => ({ title: scene?.title ?? TITLES[frame.kind] ?? frame.kind, narration: narrate(frame, run), frame }));
}

// The shared scene reads node, edge and old; fill them from the frame's focus fields.
function sceneStep(frame) {
  const { u, v, w, old } = frame.focus ?? {};
  return {
    ...frame,
    node: u ?? frame.node,
    edge: v !== null && v !== undefined ? [u, v, w] : frame.edge,
    old: frame.kind === 'relax' ? old : undefined,
  };
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.find(item => item.kind === scene?.id);
  if (!run || !frame) return <p>This step does not happen for the current input.</p>;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration ?? narrate(frame, run)}</p>
    <NetworkDelayTimeScene run={run} step={sceneStep(frame)} />
  </div>;
}
