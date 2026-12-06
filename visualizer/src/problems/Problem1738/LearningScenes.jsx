// Scenes for the guided story. Every picture is drawn from the same input or trace the walkthrough uses.
export { getLearningSteps } from './learningSteps.js';

const cell = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', textAlign: 'center' };
const HOT = 'color-mix(in srgb, var(--primary) 28%, transparent)';
const CORNER = 'var(--primary)';

// Plain matrix table. `inRect(i, j)` marks cells of the rectangle; `corner` marks one cell strongly.
function Grid({ rows, label, inRect, corner, blank }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse' }}>
    <tbody>{rows.map((row, i) => <tr key={i}>
      {row.map((value, j) => {
        const isCorner = corner && corner[0] === i && corner[1] === j;
        const background = isCorner ? CORNER : inRect && inRect(i, j) ? HOT : cell.background;
        const shown = blank && blank(i, j) ? '·' : value;
        return <td key={j} data-cell={`${i},${j}`} style={{ ...cell, background, color: isCorner ? 'var(--on-primary, #fff)' : cell.color }}>{shown}</td>;
      })}
    </tr>)}</tbody>
  </table>;
}

// The matrix as given in the input.
function MatrixView({ matrix, corner, inRect }) {
  return <Grid label="Input matrix" rows={matrix} corner={corner} inRect={inRect} />;
}

// The prefix XOR table. Cells after the current one are blank; the rectangle from (0, 0) to the current cell is shaded.
function PrefixView({ pre, rows, cols, current, upTo }) {
  const shown = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => pre[i + 1][j + 1]));
  const later = (i, j) => upTo && (i > upTo[0] || (i === upTo[0] && j > upTo[1]));
  const inRect = current && upTo ? (i, j) => i <= upTo[0] && j <= upTo[1] : null;
  return <Grid label="Prefix XOR table" rows={shown} corner={current} inRect={inRect} blank={upTo ? later : null} />;
}

// Sorted values as chips, largest first. The kth one is highlighted.
function SortedChips({ values, kth }) {
  return <ol aria-label="Sorted values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
    {values.map((value, index) => <li key={index} style={{ ...cell, fontWeight: index === kth ? 700 : 400, background: index === kth ? CORNER : cell.background, color: index === kth ? 'var(--on-primary, #fff)' : cell.color }}>
      {value}
    </li>)}
  </ol>;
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
  if (id === 'corner-rectangle') {
    if (!run) return null;
    const last = [run.input.matrix.length - 1, run.input.matrix[0].length - 1];
    return <>
      <MatrixView matrix={run.input.matrix} corner={last} inRect={(i, j) => i <= last[0] && j <= last[1]} />
      <p>The shaded rectangle runs from (0, 0) to the highlighted corner.</p>
    </>;
  }
  if (['overlap-cancels', 'rank-after-collect'].includes(id)) {
    if (!run) return null;
    return <PrefixView pre={run.pre} rows={run.input.matrix.length} cols={run.input.matrix[0].length} current={null} />;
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
    if (step.phase === 'prefix') {
      return <>
        <PrefixView pre={step.snapshot.pre} rows={rows} cols={cols} current={step.cell} upTo={step.cell} />
        <p role="status">{step.message}</p>
      </>;
    }
    if (step.phase === 'sort') {
      return <>
        <SortedChips values={step.sorted} kth={-1} />
        <p role="status">{step.message}</p>
      </>;
    }
    return <>
      <SortedChips values={step.sorted} kth={step.kth} />
      <p role="status">{step.message}</p>
    </>;
  }
  return null;
}
