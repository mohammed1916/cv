// Unique scene for Problem 302: the pixel grid with the current binary-search probe (a column or
// row) and the rectangle edges found so far. Reads only the frame it is given.
const style = `
  .sr-scene{display:flex;flex-direction:column;gap:10px}
  .sr-grid{display:inline-grid;gap:3px;align-self:flex-start}
  .sr-px{width:32px;height:32px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;font-size:12px;font-weight:700;color:var(--text-muted,#6b7280);background:var(--surface,#fff)}
  .sr-px--black{background:#e5e7eb;color:#111827}
  .sr-px--inside{outline:2px solid #22c55e;outline-offset:-2px}
  .sr-px--probe{background:#fde68a; color:#0f172a; }
  .sr-px--origin{box-shadow:inset 0 0 0 3px #2563eb}
  .sr-legend{font-size:12px;color:var(--text-muted,#6b7280)}
  .sr-bounds{display:flex;gap:8px;flex-wrap:wrap;font-size:12px}
  .sr-bounds span{padding:3px 8px;border:1px solid var(--border);border-radius:4px}
  .sr-bounds .sr-known{border-color:#22c55e;color:#15803d;font-weight:700}
`

const EDGE_LABELS = { left: 'left', right: 'right', top: 'top', bottom: 'bottom' }

export default function SmallestRectangleScene({ run, step }) {
  const { image } = run.input
  const { bounds } = step
  const rows = image.length
  const cols = image[0].length
  const known = Object.entries(bounds).filter(([, value]) => value !== null)

  const insideBox = (r, c) => {
    const complete = bounds.top !== null && bounds.bottom !== null && bounds.left !== null && bounds.right !== null
    return complete && r >= bounds.top && r < bounds.bottom && c >= bounds.left && c < bounds.right
  }
  const probeColumn = step.phase === 'probe' && (step.search === 'left' || step.search === 'right') ? step.mid : null
  const probeRow = step.phase === 'probe' && (step.search === 'top' || step.search === 'bottom') ? step.mid : null

  return (
    <div className="sr-scene">
      <style>{style}</style>
      <div className="sr-grid" style={{ gridTemplateColumns: `repeat(${cols}, 32px)` }} role="grid" aria-label="Image pixels">
        {image.flatMap((row, r) => [...row].map((value, c) => {
          const classes = ['sr-px']
          if (value === '1') classes.push('sr-px--black')
          if (insideBox(r, c)) classes.push('sr-px--inside')
          if (r === run.input.x && c === run.input.y) classes.push('sr-px--origin')
          if (r === probeRow || c === probeColumn) classes.push('sr-px--probe')
          return <span key={`${r}-${c}`} className={classes.join(' ')} role="gridcell" aria-label={`row ${r} column ${c} ${value === '1' ? 'black' : 'white'}`}>{value}</span>
        }))}
      </div>
      <div className="sr-legend">
        Blue outline: known black pixel ({run.input.x}, {run.input.y}). Yellow: current probe {step.phase === 'probe'
          ? `${step.search === 'left' || step.search === 'right' ? 'column' : 'row'} ${step.mid}`
          : 'none'}. Green outline: rectangle once all four edges are known.
      </div>
      <div className="sr-bounds" aria-label="Edges found so far">
        {Object.keys(EDGE_LABELS).map(key => {
          const value = bounds[key]
          const isKnown = value !== null
          return <span key={key} className={isKnown ? 'sr-known' : ''}>{EDGE_LABELS[key]}: {isKnown ? value : 'not yet'}</span>
        })}
      </div>
      {known.length === 4 && <div className="sr-legend">Area = ({bounds.right} - {bounds.left}) × ({bounds.bottom} - {bounds.top}) = {step.result}</div>}
      <div className="sr-legend" aria-live="polite">{step.message}</div>
    </div>
  )
}
