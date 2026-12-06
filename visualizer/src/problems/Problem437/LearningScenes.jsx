// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one phase of buildTrace, so the picture matches the highlighted code line.
import PathSumScene from './PathSumScene';

// Scene id -> the trace phases it narrates, in the order they run.
export const SCENE_PHASES = {
  init: ['init'],
  visit: ['visit'],
  count: ['count'],
  add: ['add'],
  descend: ['descend'],
  empty: ['empty'],
  undo: ['undo'],
  complete: ['complete'],
};

// Reason-first narration: the causal explanation comes first, then the operation's own message.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const phases = SCENE_PHASES[scene.id];
  if (!phases) return [];
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${frame.why} ${frame.message}`, frame }));
}

// One frame at a time: the same tree and prefix-count picture as the normal view, plus the explanation for this frame.
export default function LearningScenes({ scene, run }) {
  const phases = SCENE_PHASES[scene.id];
  if (!phases) return <p>{scene.description || scene.title}</p>;
  const frames = run.frames.filter(frame => phases.includes(frame.phase));
  if (!frames.length) return <p>This step does not run for the current input.</p>;
  return <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
    {frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      {frame.compare && <p><strong>{frame.compare.left.label}:</strong> {frame.compare.left.value}. {frame.compare.verdict}</p>}
      <PathSumScene run={run} step={frame} />
      <p><small>{frame.message}</small></p>
    </li>)}
  </ol>;
}
