// Scenes for the guided story. Requirement and edge scenes show a fixed example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm';
import { edgeSceneInputs } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Values({ values }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Input values">
    {values.map((value, index) => <span key={index} style={chip}>{value}</span>)}
  </div>;
}

function Answer({ values }) {
  const { result } = buildTrace(values);
  return <output aria-label="Answer for this example">{`Minimum difference: ${result}`}</output>;
}

// Implementation beat: the state the phase produced for this operation.
function StepState({ step }) {
  const { left = [], right = [], total, c, best, bestPair } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Halves">
      <span style={chip}>left {JSON.stringify(left)}</span>
      <span style={chip}>right {JSON.stringify(right)}</span>
      <span style={chip}>total {total}</span>
    </div>
    {c !== undefined && c !== null && <small>{`${c} value(s) from the left and ${left.length - c} from the right`}</small>}
    <output aria-label="Best so far">{best === Infinity || best === undefined ? 'Best so far: none yet' : `Best so far: ${best}${bestPair ? ` (sums ${bestPair[0]} and ${bestPair[1]})` : ''}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an even-length array of 2 to 16 integers, given as JSON. Output: the smallest absolute difference between two equal-size group sums.</p>
    {run && <Values values={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{String(run.result)}</output>}
  </>;
  if (id === 'partition-rule') return <>
    <p>Every value joins exactly one group, and both groups hold the same number of values.</p>
    {run && <Values values={run.input} />}
  </>;
  if (edgeSceneInputs[id]) {
    const values = edgeSceneInputs[id];
    return <>
      <p>{beat?.narration}</p>
      <Values values={values} />
      <Answer values={values} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat) return <p role="status">{beat.narration}</p>;
  return null;
}
