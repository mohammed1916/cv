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
    const { i, left, right, odd, total } = step.snapshot;
    const arr = run ? run.input.arr : [];
    const counted = step.phase === 'count' || step.phase === 'add';
    // Starts may lie anywhere from 0 to i, ends from i to the last index.
    const isStart = k => i >= 0 && k <= i;
    const isEnd = k => i >= 0 && k >= i;
    return <>
      {narration}
      {run && <figure aria-label="Coverage of the current position" style={{ margin: '8px 0' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {arr.map((value, k) => <span key={k} aria-label={`Position ${k}`} style={{
            ...chip(k === i),
            display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
            outline: k === i ? '2px solid var(--primary)' : 'none',
            opacity: i >= 0 && !isStart(k) && !isEnd(k) ? 0.45 : 1,
          }}>
            <span>{value}</span>
            <small style={{ fontSize: 11, color: 'var(--text-muted, inherit)' }}>
              {i < 0 ? '' : isStart(k) && isEnd(k) ? 'start/end' : isStart(k) ? 'start' : 'end'}
            </small>
          </span>)}
        </div>
        {i >= 0 && <p style={{ margin: '6px 0' }}>
          {`Starts 0 to ${i} give ${left} choices. Ends ${i} to ${arr.length - 1} give ${right} choices.`}
        </p>}
        {i >= 0 && <div aria-label="Start and end grid" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${right}, 14px)`, gap: 2 }}>
          {Array.from({ length: left * right }, (_, idx) => {
            const a = Math.floor(idx / right), b = idx % right;
            // Length is a + b + 1 counting outward from position i, so it is odd when a + b is even.
            const isOdd = (a + b) % 2 === 0;
            return <span key={idx} title={`Length ${a + b + 1}`} style={{
              width: 14, height: 14, borderRadius: 3, border: '1px solid var(--border)',
              background: counted && isOdd ? 'color-mix(in srgb, var(--success) 60%, transparent)' : 'var(--surface2)',
            }} />;
          })}
        </div>}
        {i >= 0 && counted && <p style={{ margin: '6px 0' }}>
          {`${odd} of the ${left * right} pairs are green: they have odd length.`}
        </p>}
        {step.phase === 'add' && i >= 0 && <p style={{ margin: '6px 0' }}>
          {`Weight: ${arr[i]} x ${odd} = ${arr[i] * odd}`}
        </p>}
      </figure>}
      <output aria-label="Running total">{`Running total: ${total}`}</output>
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
