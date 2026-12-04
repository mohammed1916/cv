// Scenes for the guided story. Edge-case scenes draw their authored example; implementation scenes draw the trace frame.
import { edgeExamples, answerFor } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { textAlign: 'center', padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace' };

function Grid({ points, label }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <tbody>{points.map((row, r) => <tr key={r}>{row.map((v, c) => <td key={c} style={cell}>{v}</td>)}</tr>)}</tbody>
  </table>;
}

const EXAMPLE_FOR = {
  'edge-one-row': 'oneRow', 'edge-one-column': 'oneColumn', 'edge-single-cell': 'singleCell', 'edge-zero-rewards': 'zeros',
  'edge-penalty-cost': 'penalty', 'edge-stay-in-column': 'oneColumn', 'edge-large-totals': 'large',
};

// Trace beat: the row-by-row carries after this step.
function StepState({ step }) {
  const { dp = [], left, right } = step;
  const cells = (values, shade) => values.map((v, c) => <td key={c} style={{ ...cell, background: shade }}>{v === undefined || v === null ? '' : v}</td>);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <table aria-label="Carries for this step" style={{ borderCollapse: 'collapse' }}>
      <tbody>
        <tr><th>from left</th>{cells(dp.map((_, c) => (left && left[c] !== undefined ? left[c] : '')), 'color-mix(in srgb, var(--primary) 12%, transparent)')}</tr>
        <tr><th>from right</th>{cells(dp.map((_, c) => (right && right[c] !== undefined ? right[c] : '')), 'color-mix(in srgb, var(--success) 14%, transparent)')}</tr>
        <tr><th>best total</th>{cells(dp, 'transparent')}</tr>
      </tbody>
    </table>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a rectangular matrix of points, up to 5 rows and 6 columns. Output: the best total.</p>
    <Grid points={edgeExamples.penalty} label="Example matrix" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the best total is:</p>
    <output aria-label="Expected answer">{run ? run.result : answerFor(edgeExamples.penalty)}</output>
  </>;
  if (EXAMPLE_FOR[id]) {
    const points = edgeExamples[EXAMPLE_FOR[id]];
    return <>
      <Grid points={points} label="Edge-case example" />
      <output aria-label="Answer for this example">Answer: {answerFor(points)}</output>
    </>;
  }
  if (id === 'edge-invalid-input') return <p role="note">A ragged matrix is rejected before the trace starts.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
