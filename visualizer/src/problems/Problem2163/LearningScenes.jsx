// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes show the trace beat.
import { edgeExamples, answerFor, getLearningSteps } from './learningSteps.js';
export { getLearningSteps };

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Values({ label, values }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
  </div>;
}

function Example({ values }) {
  return <>
    <Values label="Example values" values={values} />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(values)}`}</output>
  </>;
}

// Implementation beat: the state after this trace step.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.k !== null && step.k !== undefined && <small>split after position {step.k}</small>}
    <div aria-label="Heap contents" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {step.heap?.length ? step.heap.map((value, index) => <span key={index} style={chip}>{value}</span>) : <em>no heap for this step</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 3n integers. Output: one integer, the smallest possible score.</p>
    {run && <Values label="Input values" values={run.input.nums} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'rule-remove-third') return <>
    <p>Remove exactly one third of the values. The two remaining halves are compared by their sums.</p>
    <Example values={edgeExamples.single} />
  </>;
  if (id === 'edge-single-group') return <><p>With three values, each side keeps one value.</p><Example values={edgeExamples.single} /></>;
  if (id === 'edge-equal-values') return <><p>Every value is equal, so every split scores the same.</p><Example values={edgeExamples.equal} /></>;
  if (id === 'edge-ascending') return <><p>Values rise from left to right.</p><Example values={edgeExamples.ascending} /></>;
  if (id === 'edge-descending') return <><p>Values fall from left to right.</p><Example values={edgeExamples.descending} /></>;
  if (id === 'edge-negative-and-zero') return <><p>Negative values and zero are ordinary numbers in the sums.</p><Example values={edgeExamples.negativeAndZero} /></>;
  if (id === 'edge-wide-range') return <><p>Values can sit at the edges of the allowed range.</p><Example values={edgeExamples.wideRange} /></>;
  if (id === 'edge-tied-split') return <><p>A value on the boundary can be removed from either side with the same sums.</p><Example values={edgeExamples.equal} /></>;
  if (id === 'edge-bad-length') return <p role="note">A length that is not a multiple of three is rejected before any step runs.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
