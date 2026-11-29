import GridBoard from '../../components/shared/GridBoard'

// Unique scene for Problem 63: the obstacle map beside the route-count table, so blocked cells and
// the zeros they force into the table can be compared directly.
// It reads only the frame it is given, so seeking backward needs no history.
export default function UniquePathsIIScene({ run, step }) {
  const grid = run.input.obstacleGrid
  const m = grid.length
  const n = grid[0].length
  const isEnd = (r, c) => r === m - 1 && c === n - 1
  const finalValue = step.phase === 'done' || step.phase === 'blocked-end'

  return <div className="upii-scene">
    <div className="upii-boards">
      <div>
        <h4>Obstacles (1 = blocked)</h4>
        <GridBoard
          label="Obstacle map"
          rows={m}
          cols={n}
          cellAt={(r, c) => ({
            className: grid[r][c] === 1 ? 'is-blocked' : '',
            label: grid[r][c] === 1 ? '✕' : '·',
            title: grid[r][c] === 1 ? 'Blocked' : 'Open',
          })}
        />
      </div>
      <div>
        <h4>Route counts</h4>
        <GridBoard
          label="Route count table"
          rows={m}
          cols={n}
          cellAt={(r, c) => {
            const current = r === step.r && c === step.c
            const above = step.phase === 'fill' && r === step.r - 1 && c === step.c
            const left = step.phase === 'fill' && r === step.r && c === step.c - 1
            const blocked = grid[r][c] === 1
            const classes = [
              blocked && 'is-blocked',
              current && 'is-current',
              above && 'is-above',
              left && 'is-left',
              finalValue && isEnd(r, c) && 'is-result',
            ].filter(Boolean).join(' ')
            return { className: classes, label: blocked ? '✕' : step.dp[r][c], title: blocked ? `dp[${r}][${c}] blocked` : `dp[${r}][${c}] = ${step.dp[r][c]}` }
          }}
        />
      </div>
    </div>

    {step.phase === 'fill' && <p className="upii-sum" role="status">{step.above} (above) + {step.left} (left) = {step.value}</p>}
    {step.phase === 'obstacle' && <p className="upii-sum" role="status">Blocked cell: 0 routes pass through it.</p>}
    {step.phase === 'blocked-end' && <p className="upii-sum" role="status">The start or end is blocked, so the answer is 0.</p>}
    {step.phase === 'done' && <p className="upii-sum" role="status">{run.result} routes avoid every obstacle</p>}
    <p className="upii-legend">Blocked cells are marked ✕ and hold 0 routes. Blue: the cell being filled. Amber: above. Green: left.</p>

    <style>{`
      .upii-scene{display:flex;flex-direction:column;gap:10px}
      .upii-scene h4{margin:0 0 6px;font-size:12px}
      .upii-boards{display:flex;flex-wrap:wrap;gap:16px}
      .upii-scene .grid-board__cell.is-blocked{background:#374151;color:#f9fafb}
      .upii-scene .grid-board__cell.is-current{background:#dbeafe;border:2px solid #2563eb;font-weight:700;color:#0f172a;}
      .upii-scene .grid-board__cell.is-above{background:#fde68a;color:#0f172a;}
      .upii-scene .grid-board__cell.is-left{background:#bbf7d0;color:#0f172a;}
      .upii-scene .grid-board__cell.is-result{background:#86efac;font-weight:700;color:#0f172a;}
      .upii-sum{margin:0;font-weight:700}
      .upii-legend{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
