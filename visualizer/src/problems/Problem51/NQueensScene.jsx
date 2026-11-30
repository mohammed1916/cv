import GridRayOverlay from '../../components/shared/GridRayOverlay';
import { useGridRayOverlay } from '../../hooks/useGridRayOverlay';

// Unique scene for Problem 51: the board with queens, the candidate square, the queens that attack it,
// and the sets of used columns and diagonals. It reads only the frame it is given.
const ATTACK_COLOR = { column: '#fb923c', diagonal: '#f43f5e' }

export default function NQueensScene({ run, step }) {
  const n = run.input
  const attackers = new Set(step.attackers.map(item => `${item.row}-${item.col}`))
  const attackerKind = new Map(step.attackers.map(item => [`${item.row}-${item.col}`, item.kind]))
  const { gridRef, gridSize, getCellCenter } = useGridRayOverlay()
  const candidate = step.row !== null && step.col !== null && step.phase !== 'backtrack' && step.phase !== 'descend' && step.phase !== 'place'
    ? `${step.row}-${step.col}` : null
  // Laser rays: each queen that attacks the candidate square points at it, coloured by the attack kind.
  const target = candidate ? getCellCenter(step.row, step.col) : null
  const rays = target ? step.attackers.map(item => ({ key: `${item.row}-${item.col}`, from: getCellCenter(item.row, item.col), to: target, color: ATTACK_COLOR[item.kind] })).filter(ray => ray.from) : []

  return <div className="nq-scene">
    <section aria-label="Board">
      <h4>Board {n}×{n} · solutions so far: {step.solutionCount}</h4>
      <div className="nq-board" ref={gridRef}>
      <div className="nq-grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {step.board.map((line, row) => [...line].map((cell, col) => {
          const key = `${row}-${col}`
          const isCandidate = key === candidate
          const kind = attackerKind.get(key)
          const dark = (row + col) % 2 === 1
          const style = kind ? { boxShadow: `inset 0 0 0 3px ${ATTACK_COLOR[kind]}` } : undefined
          const label = cell === 'Q' ? 'queen' : isCandidate ? 'candidate square' : kind ? `attacks candidate (${kind})` : 'empty'
          return <div key={key} data-cell={key} role="gridcell" aria-label={`row ${row}, column ${col}: ${label}`}
            className={`nq-cell${dark ? ' nq-cell--dark' : ''}${isCandidate ? ' nq-cell--candidate' : ''}${cell === 'Q' ? ' nq-cell--queen' : ''}${attackers.has(key) && cell !== 'Q' ? ' nq-cell--attacker' : ''}`}
            style={style}>
            {cell === 'Q' ? '♛' : isCandidate ? '?' : ''}
          </div>
        }))}
      </div>
      <GridRayOverlay gridSize={gridSize} rays={rays} />
      </div>
      <p className="nq-legend">
        <span className="nq-key nq-key--candidate">candidate</span>
        <span className="nq-key" style={{ boxShadow: `inset 0 0 0 2px ${ATTACK_COLOR.column}` }}>same column</span>
        <span className="nq-key" style={{ boxShadow: `inset 0 0 0 2px ${ATTACK_COLOR.diagonal}` }}>same diagonal</span>
      </p>
    </section>

    <section aria-label="Used columns and diagonals">
      <h4>Used columns and diagonals</h4>
      <dl className="nq-sets">
        <div><dt>columns</dt><dd>{step.cols.length ? step.cols.join(', ') : 'none'}</dd></div>
        <div><dt>row − col</dt><dd>{step.diag1.length ? step.diag1.join(', ') : 'none'}</dd></div>
        <div><dt>row + col</dt><dd>{step.diag2.length ? step.diag2.join(', ') : 'none'}</dd></div>
      </dl>
    </section>

    <style>{`
      .nq-scene{display:flex;flex-direction:column;gap:12px}
      .nq-scene h4{margin:0 0 6px;font-size:12px}
      .nq-board{position:relative;width:100%;max-width:340px}
      .nq-grid{display:grid;gap:2px;width:100%;aspect-ratio:1/1}
      .nq-cell{display:flex;align-items:center;justify-content:center;background:#f8fafc;border:1px solid var(--border);border-radius:3px;font-size:clamp(12px,3vw,20px);color:#111827}
      .nq-cell--dark{background:#e2e8f0;color:#0f172a;}
      .nq-cell--queen{font-weight:700;color:#1e3a8a;background:#dbeafe}
      .nq-cell--candidate{background:#fef08a;font-weight:700;color:#0f172a;}
      .nq-cell--attacker{background:#fee2e2;color:#0f172a;}
      .nq-legend{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 0;font-size:11px}
      .nq-key{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
      .nq-key--candidate{background:#fef08a;color:#0f172a;}
      .nq-sets{display:flex;gap:8px;flex-wrap:wrap;margin:0;font-size:12px}
      .nq-sets div{padding:6px 8px;border:1px solid var(--border);border-radius:6px;min-width:110px}
      .nq-sets dt{color:var(--text-muted);font-size:11px}
      .nq-sets dd{margin:0;font-weight:600}
    `}</style>
  </div>
}
