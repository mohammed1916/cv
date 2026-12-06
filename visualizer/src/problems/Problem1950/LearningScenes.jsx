// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeInputs, windowAnswers } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Input values as chips, with the answer for each window size beneath them.
function Example({ nums }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example input">{nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <output aria-label="Answer for this example">{`Answers by window size: [${windowAnswers(nums).join(', ')}]`}</output>
  </div>;
}

// Implementation beat: the values, the current frame's span and the best table so far.
function StepState({ run, step }) {
  const { i, span, best, len } = step;
  const nums = run.input.nums;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Values">{nums.map((v, k) => {
      const inSpan = span && k >= span[0] && k <= span[1];
      return <span key={k} style={{ ...chip, border: k === i ? '2px solid var(--text)' : chip.border, background: inSpan ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : chip.background }}>{v}</span>;
    })}</div>
    {(step.left || step.right) && <table aria-label="Stack bounds" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th>Index</th>{nums.map((_, k) => <th key={k}>{k}</th>)}</tr></thead>
      <tbody>
        {step.left && <tr><th>Left</th>{nums.map((_, k) => <td key={k} style={{ ...chip, border: k === i ? '2px solid var(--text)' : chip.border }}>{step.left[k] === undefined ? '·' : step.left[k]}</td>)}</tr>}
        {step.right && <tr><th>Right</th>{nums.map((_, k) => <td key={k} style={{ ...chip, border: k === i ? '2px solid var(--text)' : chip.border }}>{step.right[k] === undefined ? '·' : step.right[k]}</td>)}</tr>}
      </tbody>
    </table>}
    {best && <table aria-label="Best minimum per window size" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th>Size</th>{nums.map((_, k) => <th key={k}>{k + 1}</th>)}</tr></thead>
      <tbody><tr><th>Best</th>{nums.map((_, k) => <td key={k} style={{ ...chip, background: best[k + 1] ? chip.background : 'transparent' }}>{best[k + 1] ? best[k + 1] : '·'}</td>)}</tr></tbody>
    </table>}
    {len !== undefined && len !== null && <small>window length {len}</small>}
    <p><strong>{step.message}</strong></p>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'problem-input-output') return <>
    <p>Input: a list of integers. Output: one answer for each window size, from 1 up to the list length.</p>
    {run && <Example nums={run.input.nums} />}
  </>;
  if (id === 'problem-expected-answer') return <>
    <p>The answer for each size is the largest of the window minimums at that size.</p>
    {run && <output aria-label="Expected answer">{`[${run.result.join(', ')}]`}</output>}
  </>;
  if (id === 'requirement-window-size-rule') return <>
    <p>Windows of one size are compared only with each other. A window of size 2 never competes with a window of size 3.</p>
    <Example nums={edgeExamples.increasing} />
  </>;
  if (edgeInputs[id]) return <>
    <p>{beat?.narration ?? ''}</p>
    <Example nums={edgeExamples[edgeInputs[id]]} />
  </>;
  if (beat?.step) return <StepState run={run} step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
