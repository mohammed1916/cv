// Scenes for the guided story. Implementation scenes draw the tallies and the row being counted from the same run the walkthrough uses.
import { edgeExamples, commonValues } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const hotChip = { ...chip, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Each array is a row of values. `shared` bolds values kept in the answer; `active` highlights the row being counted.
function Arrays({ arrays, shared = [], active = -1 }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    {arrays.map((arr, a) => <div key={a} style={{ ...row, opacity: active < 0 || active === a ? 1 : 0.5 }}>
      <small style={{ width: 64 }}>array {a}{a === active ? ' (counting)' : ''}</small>
      {arr.map(v => <span key={v} style={{ ...(a === active ? hotChip : chip), fontWeight: shared.includes(v) || a === active ? 700 : 400 }}>{v}</span>)}
    </div>)}
  </div>;
}

function Answer({ arrays }) {
  const answer = commonValues(arrays);
  return <output aria-label="Answer for this example">{`Values in every array: ${answer.length ? JSON.stringify(answer) : 'none'}`}</output>;
}

// One bar per value: its tally out of the number of rows. A full bar means every row holds the value.
function TallyBars({ count, rows }) {
  const values = Object.keys(count).map(Number).sort((a, b) => a - b);
  if (!values.length) return <em>no tallies yet</em>;
  return <div aria-label="Tallies" style={{ display: 'grid', gap: 4, width: '100%', maxWidth: 360 }}>
    {values.map(v => {
      const c = count[v];
      const full = c === rows;
      return <div key={v} style={{ display: 'grid', gridTemplateColumns: '36px 1fr 44px', alignItems: 'center', gap: 6, fontFamily: 'monospace' }}>
        <span>{v}</span>
        <span style={{ height: 10, borderRadius: 5, border: '1px solid var(--border)', background: 'var(--surface)', overflow: 'hidden' }}>
          <span style={{ display: 'block', height: '100%', width: `${(c / rows) * 100}%`, background: full ? 'var(--primary)' : 'var(--surface2)' }} />
        </span>
        <span>{c}/{rows}</span>
      </div>;
    })}
  </div>;
}

// Trace beat for the implementation scenes: the row being counted, the tallies, and the kept values after this phase.
function PhaseState({ step, run }) {
  const rows = run?.input.arrays.length ?? 0;
  const arrays = run?.input.arrays ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {run && step.phase === 'count' && <Arrays arrays={arrays} active={step.arrayIndex} />}
    <TallyBars count={step.count ?? {}} rows={rows} />
    {step.common?.length > 0 && <output aria-label="Kept values">{`Kept (tally equals ${rows}): ${JSON.stringify(step.common)}`}</output>}
    {step.phase === 'pick' && !step.common?.length && <output aria-label="Kept values">Kept: none</output>}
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
  if (id === 'intuition-tally' && run) return <>
    <Arrays arrays={run.input.arrays} active={0} />
    <TallyBars count={run.frames[0]?.count ?? {}} rows={run.input.arrays.length} />
  </>;
  if (beat?.step) return <PhaseState step={beat.step} run={run} />;
  return null;
}
