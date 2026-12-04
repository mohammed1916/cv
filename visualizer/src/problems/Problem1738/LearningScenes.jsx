// Scenes for the guided story. Every picture is drawn from the same input or trace the walkthrough uses.
export { getLearningSteps } from './learningSteps.js';

const cell = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', textAlign: 'center' };

function Grid({ rows, current, label }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse' }}>
    <tbody>{rows.map((row, i) => <tr key={i}>
      {row.map((value, j) => {
        const active = current && current[0] === i && current[1] === j;
        return <td key={j} data-cell={`${i},${j}`} style={{ ...cell, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : cell.background }}>{value}</td>;
      })}
    </tr>)}</tbody>
  </table>;
}

// The matrix as given in the input.
function MatrixView({ matrix }) {
  return <Grid label="Input matrix" rows={matrix} />;
}

// The prefix XOR table; cells beyond the current step are left blank.
function PrefixView({ pre, rows, cols, current, upTo }) {
  const shown = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => {
    if (upTo && (i > upTo[0] || (i === upTo[0] && j > upTo[1]))) return '·';
    return pre[i + 1][j + 1];
  }));
  return <Grid label="Prefix XOR table" rows={shown} current={current} />;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output' || id === 'expected-answer') {
    if (!run) return null;
    return <>
      <MatrixView matrix={run.input.matrix} />
      <p>k = {run.input.k}</p>
      {id === 'expected-answer' && <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>}
    </>;
  }
  if (['corner-rectangle', 'overlap-cancels', 'rank-after-collect'].includes(id)) {
    if (!run) return null;
    return <PrefixView pre={run.pre} rows={run.input.matrix.length} cols={run.input.matrix[0].length} current={id === 'corner-rectangle' ? [0, 0] : null} />;
  }
  if (beat?.input) {
    const { matrix, k } = beat.input;
    return <>
      <MatrixView matrix={matrix} />
      <p>k = {k}</p>
      <output aria-label="Answer for this example">{`Answer: ${beat.result}`}</output>
    </>;
  }
  if (beat?.step) {
    const { step } = beat;
    const rows = run ? run.input.matrix.length : step.snapshot.pre.length - 1;
    const cols = run ? run.input.matrix[0].length : step.snapshot.pre[0].length - 1;
    return <>
      <PrefixView pre={step.snapshot.pre} rows={rows} cols={cols} current={step.cell} upTo={step.cell} />
      <p role="status">{step.message}</p>
    </>;
  }
  return null;
}
