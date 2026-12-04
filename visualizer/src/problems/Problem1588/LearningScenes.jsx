// Scenes for the guided story. Edge-case scenes use their fixed arrays; implementation scenes draw from the trace beat.
import { edgeExamples, answerFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = highlight => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: '1px solid var(--border)',
  background: highlight ? 'color-mix(in srgb, var(--success) 35%, transparent)' : 'var(--surface2)',
});

function ArrayRow({ arr, label, isHighlighted = () => false }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {arr.map((value, i) => <span key={i} style={chip(isHighlighted(i))}>{value}</span>)}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ? <p>{beat.narration}</p> : null;

  if (edgeExamples[id]) {
    const arr = edgeExamples[id].arr;
    return <>
      {narration}
      <ArrayRow arr={arr} label="Edge example array" />
      <output aria-label="Edge answer">{`Sum of odd-length subarrays: ${answerFor(arr)}`}</output>
    </>;
  }

  if (beat?.step) {
    const { step } = beat;
    return <>
      {narration}
      {run && <ArrayRow arr={run.input.arr} label="Array" isHighlighted={i => i === step.snapshot.i} />}
      <output aria-label="Running total">{`Running total: ${step.snapshot.total}`}</output>
    </>;
  }

  if (id === 'expected-answer' && run) {
    return <>
      {narration}
      <output aria-label="Answer">{`Answer for this array: ${run.result}`}</output>
    </>;
  }

  return narration;
}
