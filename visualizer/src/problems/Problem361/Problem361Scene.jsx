import './Problem361Scene.css'

// Unique scene for Problem 361: the grid with the row and column segment being counted, the per-column counters,
// and the best bomb cell. Reads only the frame it receives.
export default function BombEnemyScene({ run, step }) {
  const grid = run.input
  const segmentKeys = new Set((step.segment?.cells ?? []).map(([y, x]) => `${y},${x}`))
  const kind = step.segment?.kind
  const cursorKey = step.cursor ? `${step.cursor[0]},${step.cursor[1]}` : null
  const candidateKey = step.candidate ? `${step.candidate.r},${step.candidate.c}` : null
  const bestKey = step.bestCell ? `${step.bestCell[0]},${step.bestCell[1]}` : null
  return <div className="be-scene">
    <section aria-label="Grid">
      <h4>Grid: 0 empty, E enemy, W wall</h4>
      <div className="be-grid" style={{ gridTemplateColumns: `repeat(${grid[0].length}, minmax(22px, 36px))` }}>
        {grid.flatMap((row, r) => row.map((cell, c) => {
          const key = `${r},${c}`
          const classes = ['be-cell', `be-cell--${cell === 'W' ? 'wall' : cell === 'E' ? 'enemy' : 'empty'}`]
          if (segmentKeys.has(key)) classes.push(kind === 'row' ? 'be-cell--row' : 'be-cell--col')
          if (key === cursorKey) classes.push('be-cell--cursor')
          if (key === candidateKey) classes.push('be-cell--candidate')
          if (key === bestKey) classes.push('be-cell--best')
          return <span key={key} className={classes.join(' ')} aria-label={`row ${r} column ${c}: ${cell}`}>
            {cell === '0' ? '·' : cell}
          </span>
        }))}
      </div>
    </section>
    <section aria-label="Counters">
      <h4>Row counter: {step.rowHits}</h4>
      <h4>Column counters</h4>
      <div className="be-cols">
        {step.colHits.map((value, index) => <span key={index} className={`be-col${step.cursor && step.cursor[1] === index ? ' be-col--current' : ''}`}>
          c{index}: {value}</span>)}
      </div>
    </section>
    <section aria-label="Best so far">
      <h4>Best so far: {step.best}{step.bestCell ? ` at (${step.bestCell[0]},${step.bestCell[1]})` : ''}</h4>
      {step.candidate && <p className="be-muted">Candidate ({step.candidate.r},{step.candidate.c}) total {step.candidate.total}</p>}
      <p className="be-muted">Cells processed: {step.processed}</p>
    </section>
  </div>
}
