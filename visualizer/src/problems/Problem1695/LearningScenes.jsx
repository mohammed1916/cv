// Scene pictures for the guided story. Each picture uses the same run and frames as the narration.
import { sceneRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const STAGE_NOTES = {
  problem: 'The score is the sum of one contiguous block with no repeated value.',
  requirements: 'Each rule below narrows which blocks may be counted.',
  intuition: 'A window of distinct values moves across the array.',
  alternatives: 'Several approaches reach the same answer at different costs.',
  selection: 'The set window is the approach used on the page.',
  implementation: 'Each frame of the trace is one step of the code.',
};

export default function LearningScenes({ stage, scene, run, beat }) {
  const shown = sceneRun(scene, run);
  const nums = shown?.input ?? [];
  const frame = beat?.step;
  const inWindow = i => frame && frame.l >= 0 && frame.r >= 0 && i >= frame.l && i <= frame.r;
  return <div className="guided-learning__pieces" aria-label={`${scene.title} array`}>
    <small style={{ width: '100%' }}>{STAGE_NOTES[stage?.id] ?? ''}</small>
    {nums.map((value, i) => <span key={i} className="guided-learning__piece" data-index={i}
      data-tone={frame ? (inWindow(i) ? 'window' : 'outside') : 'plain'}
      data-role={frame && frame.r === i ? 'r' : frame && frame.l === i ? 'l' : undefined}>
      {value}
    </span>)}
    {frame && <small style={{ width: '100%' }}>Window sum {frame.snapshot.sum}, best {frame.snapshot.best}</small>}
  </div>;
}
