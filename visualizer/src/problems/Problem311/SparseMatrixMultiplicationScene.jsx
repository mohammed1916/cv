// Unique scene for Problem 311: both inputs beside the result, with the row and entries used by the current product marked.
// It reads only the frame and the parsed input, so seeking backward needs no history.
function Grid({ title, values, isRow, isCell, isZero }) {
  return <figure className="smm-figure">
    <figcaption>{title}</figcaption>
    <table className="smm-grid"><tbody>
      {values.map((row, r) => <tr key={r} className={isRow?.(r) ? 'smm-row--active' : undefined}>
        {row.map((value, c) => <td key={c} className={[isCell?.(r, c) ? 'smm-cell--active' : '', isZero && value === 0 ? 'smm-cell--zero' : ''].join(' ').trim()}>{value}</td>)}
      </tr>)}
    </tbody></table>
  </figure>
}

export default function SparseMatrixMultiplicationScene({ run, step }) {
  const { mat1, mat2 } = run.input
  const { r, k, c, phase } = step
  const multiplying = phase === 'multiply'
  return <div className="smm-scene">
    <div className="smm-row">
      <Grid title="mat1" values={mat1} isZero
        isRow={row => row === r}
        isCell={(row, col) => (multiplying || phase === 'skip') && row === r && col === k} />
      <span className="smm-op" aria-hidden="true">×</span>
      <Grid title="mat2" values={mat2} isZero
        isRow={row => row === k}
        isCell={(row, col) => multiplying && row === k && col === c} />
      <span className="smm-op" aria-hidden="true">=</span>
      <Grid title="result" values={step.result}
        isCell={(row, col) => multiplying && row === r && col === c} />
    </div>
    <p className="smm-key">Dimmed cells are zero, so they are skipped. Outlined cells are the ones in the current product.</p>
    <style>{`
      .smm-scene{display:flex;flex-direction:column;gap:8px}
      .smm-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}
      .smm-figure{margin:0}
      .smm-figure figcaption{font-size:12px;font-weight:600;margin-bottom:4px;text-align:center}
      .smm-grid{border-collapse:separate;border-spacing:3px}
      .smm-grid td{min-width:30px;padding:5px 6px;text-align:center;border:1px solid var(--border);border-radius:4px;font-variant-numeric:tabular-nums}
      .smm-grid td.smm-cell--zero{color:#9ca3af;background:#f9fafb}
      .smm-grid tr.smm-row--active td{background:#e0f2fe;color:#0f172a;}
      .smm-grid td.smm-cell--active{outline:2px solid #f59e0b;background:#fef3c7;font-weight:700;color:#0f172a;}
      .smm-op{font-size:20px;color:var(--text-muted)}
      .smm-key{margin:0;font-size:11px;color:var(--text-muted);text-align:center}
    `}</style>
  </div>
}
