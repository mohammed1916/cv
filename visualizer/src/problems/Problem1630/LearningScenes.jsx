import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>;

// Scenes show the same run the walkthrough uses. Edge scenes show their own fixed edge run.
export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (!run) return null;
  const frames = run.frames.filter(frame => frame.phase === id);

  if (id === 'input-output') return <>
    <p>nums has {run.input.nums.length} values and there are {run.input.l.length} queries.</p>
    <div className="guided-learning__pieces">{run.input.l.map((a, q) => <Chip key={q} label={`query ${q + 1}: ${a} to ${run.input.r[q]}`} />)}</div>
    <p>The answer is {run.result.length ? run.result.map(String).join(', ') : 'not ready yet'}.</p>
  </>;
  if (id === 'question') return <p>Can the values from l to r be put in an order with equal gaps?</p>;
  if (id === 'constant-subarray' || id === 'two-positions' || id === 'inconsistent-gap') return <p role="status">Edge input for this scene is fixed; see the narration.</p>;
  if (['query', 'sort', 'check', 'done'].includes(id)) return <>
    {frames.length === 0 && <p>No frame of this phase in the current run.</p>}
    {frames.map((frame, k) => <p key={k} role="status">{frame.message}</p>)}
  </>;
  return <p>{scene.title}</p>;
}
