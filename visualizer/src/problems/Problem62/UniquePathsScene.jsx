import GridBoard from '../../components/shared/GridBoard'

// Unique scene for Problem 62: the route-count table, the current cell, and the two cells it adds.
// It reads only the frame it is given, so seeking backward needs no history.
export default function UniquePathsScene({ run, step }) {
  const { m, n } = run.input
  const sumText = step.phase === 'fill' ? `${step.above} (above) + ${step.left} (left) = ${step.value}` : null

  return <div className="up62-scene">
    <GridBoard
      label={`Route counts for a ${m} by ${n} grid`}
      rows={m}
      cols={n}
      cellAt={(r, c) => {
        const current = r === step.r && c === step.c
        const fromAbove = step.phase === 'fill' && r === step.r - 1 && c === step.c
        const fromLeft = step.phase === 'fill' && r === step.r && c === step.c - 1
        const end = r === m - 1 && c === n - 1
        const classes = [current && 'is-current', fromAbove && 'is-above', fromLeft && 'is-left', end && step.phase === 'done' && 'is-result'].filter(Boolean).join(' ')
        const corner = r === 0 && c === 0 ? 'S' : end ? 'E' : ''
        return { className: classes, label: corner ? `${step.dp[r][c]} ${corner}` : step.dp[r][c], title: `dp[${r}][${c}] = ${step.dp[r][c]}` }
      }}
    />
    {sumText && <p className="up62-sum" role="status">{sumText}</p>}
    {step.phase === 'done' && <p className="up62-sum" role="status">{run.result} routes from S to E</p>}
    <p className="up62-legend">Moves allowed: right or down. Blue: cell being filled. Amber: the cell above. Green: the cell to the left.</p>

    <style>{`
      .up62-scene{display:flex;flex-direction:column;gap:10px}
      .up62-scene .grid-board__cell.is-current{background:#dbeafe;border:2px solid #2563eb;font-weight:700;color:#0f172a;}
      .up62-scene .grid-board__cell.is-above{background:#fde68a;color:#0f172a;}
      .up62-scene .grid-board__cell.is-left{background:#bbf7d0;color:#0f172a;}
      .up62-scene .grid-board__cell.is-result{background:#86efac;font-weight:700;color:#0f172a;}
      .up62-sum{margin:0;font-weight:700}
      .up62-legend{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
