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

// Trace beat: the points of the current row, the carries so far, and the cell being decided.
function StepState({ step, points }) {
  const { dp = [], left, right, row, col } = step;
  const n = dp.length;
  const shown = v => (v === undefined || v === null ? '' : v);
  const cells = (values, shadeFor) => values.map((v, c) => <td key={c} style={{ ...cell, background: shadeFor(c), fontWeight: c === col ? 700 : 400 }}>{shown(v)}</td>);
  const current = step.phase === 'left' || step.phase === 'right';
  const carry = current && col !== undefined
    ? (step.phase === 'left' ? `left[${col}] = max(left[${col - 1}] - 1, dp[${col}]) = max(${left[col - 1] - 1}, ${dp[col]}) = ${left[col]}`
      : `right[${col}] = max(right[${col + 1}] - 1, dp[${col}]) = max(${right[col + 1] - 1}, ${dp[col]}) = ${right[col]}`)
    : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {points && <table aria-label="Points for each row" style={{ borderCollapse: 'collapse' }}>
      <tbody>{points.map((pr, r) => <tr key={r}>
        <th>row {r}</th>
        {pr.map((v, c) => <td key={c} style={{ ...cell, background: r === row ? 'color-mix(in srgb, var(--primary) 14%, transparent)' : 'transparent', fontWeight: r === row && c === col ? 700 : 400 }}>{v}</td>)}
      </tr>)}</tbody>
    </table>}
    <table aria-label="Carries for this step" style={{ borderCollapse: 'collapse' }}>
      <tbody>
        <tr><th>from left</th>{cells(dp.map((_, c) => (left && left[c] !== undefined ? left[c] : undefined)), () => 'color-mix(in srgb, var(--primary) 12%, transparent)')}</tr>
        <tr><th>from right</th>{cells(dp.map((_, c) => (right && right[c] !== undefined ? right[c] : undefined)), () => 'color-mix(in srgb, var(--success) 14%, transparent)')}</tr>
        <tr><th>previous row</th>{cells(dp, () => 'transparent')}</tr>
      </tbody>
    </table>
    {carry && <code aria-label="Carry for this cell">{carry}</code>}
    {n === 0 && <small>no columns</small>}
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
  if (beat?.step) return <StepState step={beat.step} points={run?.input?.points} />;
  return null;
}
