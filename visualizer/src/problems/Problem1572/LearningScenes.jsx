// Scenes for the guided story. Every grid is drawn from the same trace frames the walkthrough uses.
import { useState } from 'react'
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

// Steps through the rows. For row r the main cell (r, r) and mirror cell (r, n - 1 - r) are highlighted,
// the same two columns the one-pass loop reads, and the centre is marked when both columns coincide.
function PairWalk({ mat, mode }) {
  const [row, setRow] = useState(0)
  const n = mat.length
  const mirror = n - 1 - row
  const isCentre = row === mirror
  const cellStyle = (r, c) => {
    const main = r === row && c === row
    const anti = r === row && c === mirror
    return {
      width: 44, height: 40, textAlign: 'center', color: 'var(--text)',
      border: `${main || anti ? 2 : 1}px solid ${main || anti ? 'var(--text)' : 'var(--border)'}`,
      background: main || anti ? 'color-mix(in srgb, var(--primary) 35%, transparent)' : r + c === n - 1 || r === c ? 'var(--surface2)' : 'transparent',
    }
  }
  const sum = mat[row][row] + (isCentre ? 0 : mat[row][mirror])
  return <>
    <table aria-label="Matrix cells" className="guided-table" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <tbody>{mat.map((values, r) => <tr key={r}>{values.map((v, c) => <td key={c} data-row={r} data-col={c} style={cellStyle(r, c)}>{v}</td>)}</tr>)}</tbody>
    </table>
    <p role="status">
      Row {row}: add column {row}{isCentre ? ' (the centre, added once)' : ` and column ${mirror}`} = <strong>{sum}</strong>.
    </p>
    <div style={{ display: 'flex', gap: 8 }}>
      <button type="button" disabled={row === 0} onClick={() => setRow(row - 1)}>Previous row</button>
      <button type="button" disabled={row === n - 1} onClick={() => setRow(row + 1)}>Next row</button>
    </div>
    <p>{mode === 'mirror-column'
      ? 'The main-diagonal column moves right as the row goes down, while the mirror column moves left.'
      : 'Shaded cells are read by this pass. The centre is the only row where the two columns match, so it is added once.'}</p>
  </>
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

  if (scene.id === 'mirror-column' || scene.id === 'row-pair' || scene.id === 'one-pass-rows') {
    return <PairWalk mat={mat} mode={scene.id} />;
  }

  return <>
    <Grid mat={mat} shade />
    <p>Shaded cells lie on a diagonal. Answer for this grid: <strong>{view.result}</strong>.</p>
  </>;
}
