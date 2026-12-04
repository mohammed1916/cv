// Scenes for the guided story. Text comes from learningSteps.js; implementation scenes draw their state from the trace beat.
import { edgeExamples, commonValues } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

function Arrays({ arrays, shared = [] }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    {arrays.map((arr, a) => <div key={a} style={row}>
      <small style={{ width: 64 }}>array {a}</small>
      {arr.map(v => <span key={v} style={{ ...chip, fontWeight: shared.includes(v) ? 700 : 400 }}>{v}</span>)}
    </div>)}
  </div>;
}

function Answer({ arrays }) {
  const answer = commonValues(arrays);
  return <output aria-label="Answer for this example">{`Values in every array: ${answer.length ? JSON.stringify(answer) : 'none'}`}</output>;
}

// Trace beat for the implementation scenes: the tallies and kept values after this phase.
function PhaseState({ step }) {
  const tallies = Object.entries(step.count ?? {});
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Tallies">
      {tallies.length ? tallies.map(([v, c]) => <span key={v} style={chip}>{v} → {c}</span>) : <em>no tallies yet</em>}
    </div>
    {step.common?.length > 0 && <output aria-label="Kept values">{`Kept: ${JSON.stringify(step.common)}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Each array is strictly increasing. The answer lists the values present in all of them.</p>
    {run && <Arrays arrays={run.input.arrays} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input:</p>
    {run && <Arrays arrays={run.input.arrays} shared={run.result} />}
    {run && <Answer arrays={run.input.arrays} />}
  </>;
  if (id === 'rule-shared-every-row') return <>
    <p>A value in only some rows is excluded. Example: 4 is in two rows but not the third, so it is not kept.</p>
    <Arrays arrays={[[2, 4], [4, 9], [1, 3]]} />
  </>;
  if (id === 'rule-row-limits') return <p>Limits: 1 to 5 arrays, 1 to 8 values per array, values from 1 to 50.</p>;
  if (id === 'edge-no-common') return <>
    <Arrays arrays={edgeExamples.noCommon} />
    <Answer arrays={edgeExamples.noCommon} />
  </>;
  if (id === 'edge-identical') return <>
    <Arrays arrays={edgeExamples.identical} shared={commonValues(edgeExamples.identical)} />
    <Answer arrays={edgeExamples.identical} />
  </>;
  if (id === 'edge-single-array') return <>
    <Arrays arrays={edgeExamples.single} shared={commonValues(edgeExamples.single)} />
    <Answer arrays={edgeExamples.single} />
  </>;
  if (beat?.step) return <PhaseState step={beat.step} />;
  return null;
}
