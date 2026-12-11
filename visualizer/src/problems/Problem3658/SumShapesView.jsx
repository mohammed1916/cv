import './SumShapesView.css'

// Odd sum as an n x n square of L-shaped layers; even sum as an n x (n + 1) rectangle.
function Grid({ rows, cols, filled, layerOf, label, total }) {
  const cells = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const layer = layerOf(r, c)
    cells.push(<span key={`${r}-${c}`} className={`sumshapes__cell${layer <= filled ? ' is-on' : ''}${layer === filled ? ' is-new' : ''}`}
      style={layer <= filled ? { '--hue': (layer * 47) % 360 } : undefined} />)
  }
  return <figure className="sumshapes__fig">
    <div className="sumshapes__grid" style={{ gridTemplateColumns: `repeat(${cols}, var(--cell))` }}>{cells}</div>
    <figcaption>{label} <strong>{total}</strong></figcaption>
  </figure>
}

export default function SumShapesView({ run, step }) {
  if (!run || !step) return null
  const { n } = run.input
  const i = step.i
  const cell = n <= 8 ? 22 : n <= 16 ? 12 : n <= 26 ? 7 : 5
  return <div className="sumshapes" style={{ '--cell': `${cell}px` }}>
    <div className="sumshapes__pair">
      <Grid rows={n} cols={n} filled={i} layerOf={(r, c) => Math.max(r, c) + 1}
        label={`Odd sum = ${i} x ${i} =`} total={step.oddSum} />
      <Grid rows={n} cols={n + 1} filled={i} layerOf={(r, c) => Math.max(r + 1, c)}
        label={`Even sum = ${i} x ${i + 1} =`} total={step.evenSum} />
    </div>
    {step.calls.length > 0 && <ol className="sumshapes__calls" aria-label="Euclid steps">
      {step.calls.map((call, k) => <li key={k} className={k === step.calls.length - 1 ? 'is-current' : ''}>
        {call.note && <span className="sumshapes__note">{call.note}</span>}
        <span>gcd({call.first}, {call.second})</span>
      </li>)}
      {step.phase === 'done' && <li className="sumshapes__answer">= {run.result} = n</li>}
    </ol>}
    {step.phase !== 'sum' && step.phase !== 'start' && <p className="sumshapes__identity">
      gcd(n², n(n+1)) = n · gcd(n, n+1) = n · 1 = <strong>{n}</strong>
    </p>}
  </div>
}
