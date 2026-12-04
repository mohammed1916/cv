// Scenes for the guided story. Every grid is drawn from the same trace frames the walkthrough uses.
import { getLearningSteps, runFor } from './learningSteps.js'

export { getLearningSteps }

const isDiagonal = (n, r, c) => r === c || r + c === n - 1

function Grid({ mat, shade, counted = [], active }) {
  const n = mat.length
  const isCounted = (r, c) => counted.some(([cr, cc]) => cr === r && cc === c)
  return <table aria-label="Matrix cells" className="guided-table" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
    <tbody>{mat.map((values, r) => <tr key={r}>{values.map((v, c) => {
      const on = active && active[0] === r && active[1] === c
      return <td key={c} data-row={r} data-col={c} style={{
        width: 44, height: 40, textAlign: 'center', color: 'var(--text)',
        border: `${on ? 2 : 1}px solid ${on ? 'var(--text)' : 'var(--border)'}`,
        background: isCounted(r, c) ? 'color-mix(in srgb, var(--primary) 35%, transparent)' : shade && isDiagonal(n, r, c) ? 'var(--surface2)' : 'transparent',
      }}>{v}</td>
    })}</tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, run, beat }) {
  const view = runFor(scene.id, run);
  if (!view) return null;
  const mat = view.input;
  const n = mat.length;

  // Walkthrough scenes show the frame's running state: the cells already counted and the cell being read.
  if (['start', 'primary', 'secondary', 'center', 'done'].includes(scene.id)) {
    const snap = beat?.step?.snapshot;
    if (!snap) return <p role="status">This grid has no centre cell, so this step is skipped.</p>;
    return <>
      <Grid mat={mat} shade counted={snap.counted} active={snap.row !== undefined ? [snap.row, snap.col] : null} />
      <p role="status">Diagonal total so far: <strong>{snap.total}</strong></p>
    </>;
  }

  if (scene.id === 'mirror-column') {
    return <>
      <Grid mat={mat} shade />
      <ul>{mat.map((_, r) => <li key={r}>Row {r}: column {r} pairs with column {n - 1 - r}{r === n - 1 - r ? ' (the centre)' : ''}.</li>)}</ul>
    </>;
  }

  if (scene.id === 'row-pair' || scene.id === 'one-pass-rows') {
    return <>
      <Grid mat={mat} shade />
      <p>Each row is read once. Shaded cells are the cells the method adds; the centre is shaded once.</p>
    </>;
  }

  return <>
    <Grid mat={mat} shade />
    <p>Shaded cells lie on a diagonal. Answer for this grid: <strong>{view.result}</strong>.</p>
  </>;
}
