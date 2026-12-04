// Scenes for the guided story. The normal CycleView is reused: each scene shows an authored graph or the current run.
import CycleView from './CycleView';
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

// Which authored graph each text or edge-case scene draws. The last frame shows the finished distances.
const SCENE_EXAMPLE = {
  'one-cycle-rule': 'minimumTriangle',
  'leaves-never-cycle': 'longBranch',
  'peel-to-cycle': 'forkedTail',
  'spread-from-cycle': 'twoTails',
  'each-node-search': 'longBranch',
  'edge-removal-test': 'longBranch',
  'peel-and-spread': 'longBranch',
  'chosen-approach': 'longBranch',
  'edge-all-on-cycle': 'ring',
  'edge-long-branch': 'longBranch',
  'edge-simultaneous-leaves': 'simultaneousLeaves',
  'edge-minimum-triangle': 'minimumTriangle',
  'edge-two-tails': 'twoTails',
  'edge-forked-tail': 'forkedTail',
};

const REJECTED = {
  'edge-wrong-edge-count': 'Rejected: n nodes with a different number of edges.',
  'edge-disconnected': 'Rejected: the graph is not connected.',
};

function exampleView(key) {
  const run = buildTrace(edgeExamples[key]);
  return <CycleView run={run} step={run.frames[run.frames.length - 1]} />;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output' || id === 'expected-answer') {
    if (!run) return null;
    const step = id === 'input-output' ? run.frames[0] : run.frames[run.frames.length - 1];
    return <CycleView run={run} step={step} />;
  }
  if (beat?.step) return <CycleView run={run} step={beat.step} />;
  if (REJECTED[id]) return <p role="note">{REJECTED[id]}</p>;
  if (SCENE_EXAMPLE[id]) return exampleView(SCENE_EXAMPLE[id]);
  return null;
}
