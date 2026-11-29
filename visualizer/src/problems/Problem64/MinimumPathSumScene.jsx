import GridBoard from '../../components/shared/GridBoard'

// Unique scene for Problem 64: the cost grid beside the cheapest-total table, with the two predecessor
// cells compared and the winner marked, so the min choice is visible rather than implied.
// It reads only the frame it is given, so seeking backward needs no history.
export default function MinimumPathSumScene({ run, step }) {
  const { grid } = run.input
  const m = grid.length
  const n = grid[0].length
  const fromAbove = step.phase === 'fill' && step.above != null
  const winner = step.phase === 'fill' ? (step.above <= step.left ? 'above' : 'left') : null

  return <div className="mps-scene">
    <div className="mps-boards">
      <div>
        <h4>Costs</h4>
        <GridBoard
          label="Cost grid"
          rows={m}
          cols={n}
          cellAt={(r, c) => ({
            className: step.r === r && step.c === c ? 'is-current' : '',
            label: grid[r][c],
            title: `cost ${grid[r][c]}`,
          })}
        />
      </div>
      <div>
        <h4>Cheapest total so far</h4>
        <GridBoard
          label="Cheapest total table"
          rows={m}
          cols={n}
          cellAt={(r, c) => {
            const current = step.r === r && step.c === c
            const above = fromAbove && r === step.r - 1 && c === step.c
            const left = step.phase === 'fill' && r === step.r && c === step.c - 1
            const classes = [
              current && 'is-current',
              above && (winner === 'above' ? 'is-winner' : 'is-loser'),
              left && (winner === 'left' ? 'is-winner' : 'is-loser'),
              step.phase === 'done' && r === m - 1 && c === n - 1 && 'is-result',
            ].filter(Boolean).join(' ')
            return { className: classes, label: step.dp[r][c], title: `cheapest total ${step.dp[r][c]}` }
          }}
        />
      </div>
    </div>

    {step.phase === 'fill' && <p className="mps-sum" role="status">
      {grid[step.r][step.c]} (cost) + min({step.above} above, {step.left} left) = {step.value}. The {winner} cell is cheaper.
    </p>}
    {step.phase === 'fill-row' && <p className="mps-sum" role="status">{grid[step.r][step.c]} (cost) + {step.left} (left) = {step.value}</p>}
    {step.phase === 'fill-col' && <p className="mps-sum" role="status">{grid[step.r][step.c]} (cost) + {step.above} (above) = {step.value}</p>}
    {step.phase === 'done' && <p className="mps-sum" role="status">Cheapest route costs {run.result}</p>}
    <p className="mps-legend">Blue: the cell being filled. Green: the cheaper predecessor. Grey: the other predecessor.</p>

    <style>{`
      .mps-scene{display:flex;flex-direction:column;gap:10px}
      .mps-scene h4{margin:0 0 6px;font-size:12px}
      .mps-boards{display:flex;flex-wrap:wrap;gap:16px}
      .mps-scene .grid-board__cell.is-current{background:#dbeafe;border:2px solid #2563eb;font-weight:700;color:#0f172a;}
      .mps-scene .grid-board__cell.is-winner{background:#bbf7d0;font-weight:700;color:#0f172a;}
      .mps-scene .grid-board__cell.is-loser{background:#e5e7eb;color:#6b7280}
      .mps-scene .grid-board__cell.is-result{background:#86efac;font-weight:700;color:#0f172a;}
      .mps-sum{margin:0;font-weight:700}
      .mps-legend{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
